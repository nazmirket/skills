"""Exercise the local OpenCode CLI with fixed tool calls and no model inference."""

import argparse
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from threading import Thread


ROOT = Path(__file__).resolve().parents[1]


class Provider(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        request = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        self.server.requests.append(request)
        index = len(self.server.requests)
        if index > len(self.server.calls):
            # Stop after the host has returned the final tool result.
            self.send_error(400, 'End of script')
            return
        name, args = self.server.calls[index - 1]
        call = dict(type='function_call', name=name, id=f'fc_{index}', call_id=f'call_{index}',
                    arguments=json.dumps(args), status='completed')
        response = dict(id=f'resp_{index}', object='response', status='completed', output=[call],
                        usage=dict(input_tokens=0, output_tokens=0, total_tokens=0))
        events = [
            ('response.created', dict(response=dict(response, status='in_progress', output=[]))),
            ('response.output_item.added', dict(output_index=0, item=dict(call, arguments='', status='in_progress'))),
            ('response.function_call_arguments.delta', dict(output_index=0, item_id=call['id'], delta=call['arguments'])),
            ('response.function_call_arguments.done', dict(output_index=0, item_id=call['id'], arguments=call['arguments'])),
            ('response.output_item.done', dict(output_index=0, item=call)),
            ('response.completed', dict(response=response)),
        ]
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.end_headers()
        for number, (kind, fields) in enumerate(events):
            data = json.dumps(dict(type=kind, sequence_number=number, **fields))
            self.wfile.write(f'event: {kind}\ndata: {data}\n\n'.encode())


def run(plugins, calls, permissions=()):
    with tempfile.TemporaryDirectory() as directory, HTTPServer(('127.0.0.1', 0), Provider) as server:
        home = Path(directory)
        config = home / 'config/opencode'
        config.mkdir(parents=True)
        provider = {
            'package': '@opencode/ai/providers/openai-compatible/responses',
            'settings': {'baseURL': f'http://127.0.0.1:{server.server_port}/v1', 'apiKey': 'fixture'},
            'models': {'fixture': {'capabilities': {'tools': True}, 'limit': {'context': 128000}}},
        }
        profile = dict(plugins=plugins, model='local/fixture', providers={'local': provider}, permissions=permissions,
                       policies=[dict(action='provider.use', resource='*', effect='deny'),
                                 dict(action='provider.use', resource='local', effect='allow')])
        (config / 'opencode.json').write_text(json.dumps(profile), encoding='utf-8')
        (home / 'AGENTS.md').write_text('Synthetic project instructions.', encoding='utf-8')
        env = {'HOME': directory, 'PATH': os.defpath, 'TMPDIR': directory}
        for key in ('CONFIG', 'CACHE', 'STATE', 'DATA'):
            env[f'XDG_{key}_HOME'] = str(home / key.lower())
        server.requests = []
        server.calls = calls
        thread = Thread(target=server.serve_forever, args=(.05,), daemon=True)
        thread.start()
        try:
            proc = subprocess.run([shutil.which('opencode'), '--standalone', 'run', '--archived', '--format', 'json',
                                   '--model', 'local/fixture', '--title', 'Fixture', '--', 'Check the packaged skills'],
                                  cwd=home, env=env, stdin=subprocess.DEVNULL, capture_output=True, timeout=60)
        finally:
            server.shutdown()
            thread.join()
        if len(server.requests) != len(calls) + 1:
            raise RuntimeError(f'Host stopped after {len(server.requests)} requests (exit {proc.returncode})')
        return server.requests, (home / 'ui/fixture.txt').read_text() if (home / 'ui/fixture.txt').exists() else None


def system_text(request):
    parts = [request.get('instructions') or '']
    for item in request['input']:
        if item.get('role') in ('system', 'developer'):
            content = item['content']
            parts.append(content if isinstance(content, str) else ''.join(c['text'] for c in content))
    return '\n'.join(parts)


def outputs(requests):
    results = []
    for index, request in enumerate(requests[1:], 1):
        item = request['input'][-1]
        if item.get('type') != 'function_call_output' or item.get('call_id') != f'call_{index}':
            raise RuntimeError(f'Missing tool response {index}')
        results.append(item['output'])
    return results


def check(root):
    skills = sorted(path.parent.name for path in (root / 'skills').glob('*/SKILL.md'))
    assert len(skills) == 20
    requests, _ = run([root.as_uri()], [('skill', {'id': name}) for name in skills])
    text = system_text(requests[0])
    inventory = text.split('<available_skills>', 1)[1].split('</available_skills>', 1)[0]
    assert 'Synthetic project instructions.' in text and 'load `design`' in text
    for name, result in zip(skills, outputs(requests)):
        assert inventory.count(f'\n{name}: ') == 1, name
        assert f'<skill_content name="{name}">' in result, name
        assert f'Base directory for this skill: {root / "skills" / name}\n' in result, name
        assert './agents/openai.yaml' in result, name
    print(f'{len(skills)} direct loads; inventory including host skills: {len(inventory)} characters')

    plugin = {'package': root.as_uri(), 'options': {'skillPrefix': 'team', 'designPaths': ['ui']}}
    guide = str(root / 'skills/design/references/formats/WebDesign.md')
    calls = [
        ('skill', {'id': 'team-execute'}), ('skill', {'id': 'team-author'}),
        ('write', {'path': 'ui/fixture.txt', 'content': 'premature'}),
        ('skill', {'id': 'team-design'}), ('read', {'path': guide, 'limit': 1}),
        ('write', {'path': 'ui/fixture.txt', 'content': 'heading only'}),
        ('read', {'path': guide, 'offset': 3, 'limit': 2}), ('write', {'path': 'ui/fixture.txt', 'content': 'ok'}),
    ]
    requests, result = run([plugin], calls, [dict(action='skill', resource='team-author', effect='deny')])
    replies = outputs(requests)
    assert 'team-author' not in system_text(requests[0]) + replies[0] and '`team-code`' in replies[0]
    for index in (1, 2, 5):
        assert json.loads(replies[index])['error']['type'] == 'permission.rejected', index
    assert 'team-design' in replies[2] and 'design guide' in replies[5]
    assert result == 'ok' and 'Created file successfully' in replies[7]
    print('Prefixed routing, skill denial, design gate and final file readback passed.')


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Run with assertions enabled.')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--package', type=Path, default=ROOT, help='Trusted unpacked candidate')
    check(parser.parse_args().package.resolve(strict=True))
