import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import plugin from '../hooks/opencode.js';

const catalog = readdirSync(new URL('../skills/', import.meta.url), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const designDirectory = fileURLToPath(new URL('../skills/design', import.meta.url));

test('the OpenCode package contains the catalog, adapter and runtime files only', () => {
  const root = new URL('../', import.meta.url);
  const [pack] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--offline', '--ignore-scripts'], { cwd: root }));
  const shipped = new Set(pack.files.map(file => file.path));
  const marketplace = fileURLToPath(new URL('plugins/mirket/', root));
  const shared = readdirSync(join(marketplace, 'skills'), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(marketplace, join(entry.parentPath, entry.name)).split(sep).join('/'));
  assert.deepEqual([...shipped].filter(path => path.startsWith('skills/')).sort(), shared.sort());
  assert.deepEqual([...shipped].filter(path => /^skills\/[^/]+\/SKILL\.md$/.test(path)).map(path => path.split('/')[1]).sort(), catalog);
  assert.deepEqual([...shipped].filter(path => path.startsWith('hooks/')), ['hooks/opencode.js']);
  assert.ok(shipped.has('instructions/AGENTS.md'));
  for (const path of shipped) {
    assert.doesNotMatch(path, /^(?:plugins|website|tests|\.work|references)\//);
  }
  const readme = readFileSync(new URL('README.md', root), 'utf8');
  for (const [, url] of readme.matchAll(/(?:\]\(|\bsrc=")([^\s)"]+)/g)) {
    if (url.startsWith('https://') || url.startsWith('#')) continue;
    assert.ok(shipped.has(url.split('#')[0]), `Missing README target: ${url}`);
  }
});

async function host(entries = [], options, location = { directory: '/project/nested', project: { directory: '/project' } }) {
  const skills = new Map(entries.map(entry => [entry.id, entry]));
  const contextHooks = [];
  const transcripts = new Map();
  const lookups = [];
  const sessions = new Map([['root', { id: 'root' }], ['child', { id: 'child', parentID: 'root' }]]);
  let permissionHook;
  await plugin.setup({
    options,
    location,
    skill: {
      list: async () => ({ data: [...skills.values()] }),
      transform: register => register({
        get: id => skills.get(id),
        add: entry => { assert.ok(!skills.has(entry.id)); skills.set(entry.id, entry); },
      }),
    },
    permission: { hook: (name, fn) => { assert.equal(name, 'evaluate'); permissionHook = fn; } },
    session: {
      get: async ({ sessionID }) => { lookups.push(sessionID); return sessions.get(sessionID); },
      context: async ({ sessionID }) => {
        lookups.push(sessionID);
        if (!sessions.has(sessionID)) throw new Error('Unknown session');
        return transcripts.get(sessionID) ?? [];
      },
      hook: (name, fn) => { assert.equal(name, 'context'); contextHooks.push(fn); },
    },
  });
  async function system(sessionID = 'root', previous = []) {
    const ambient = { type: 'text', text: 'Existing project instructions' };
    const event = { sessionID, system: [ambient, ...previous.map(text => ({ type: 'text', text }))] };
    for (const hook of contextHooks) await hook(event);
    assert.equal(event.system[0], ambient);
    return event.system.slice(1).map(part => part.text);
  }
  async function decision(sessionID, action, effect, resources = []) {
    const check = { sessionID, action, effect, resources };
    await permissionHook?.(check);
    return check;
  }
  return { skills, system, decision, transcripts, lookups };
}

test('default IDs and display names match the plain catalog', async () => {
  const { skills, system, lookups } = await host();
  assert.deepEqual([...skills.keys()].sort(), catalog);
  for (const [id, skill] of skills) {
    assert.equal(skill.name, id);
    assert.ok(skill.content.startsWith(`# ${skill.name}\n`));
  }
  assert.equal(skills.get('design').path, `${designDirectory}/SKILL.md`);
  for (const id of ['root', 'child']) {
    const [guidance] = await system(id);
    assert.match(guidance, /`execute`/);
    assert.match(guidance, /`design`/);
    assert.doesNotMatch(guidance, /every native edit/);
    assert.deepEqual(await system(id, [guidance]), [guidance]);
  }
  assert.deepEqual(lookups, []);
});

test('default startup leads through execute to every unadvertised specialist', async () => {
  for (const skillPrefix of ['', 'team']) {
    const { skills, system } = await host([], { skillPrefix });
    const execute = skills.get(skillPrefix ? 'team-execute' : 'execute');
    const [startup] = await system();
    assert.ok(startup.includes('`' + execute.id + '`'));
    const routes = new Set([...execute.content.matchAll(/\]\(\.\.\/([a-z-]+)\/SKILL\.md(?:#[^)]+)?\)/g)]
      .map(match => match[1]));
    for (const skill of skills.values()) {
      if (!skill.autoinvoke) assert.ok(routes.has(skill.name), `Missing route to ${skill.id}`);
    }
  }
});

test('discovery changes visibility without removing callable skills', async () => {
  const visible = skills => [...skills.values()].filter(skill => skill.autoinvoke).map(skill => skill.id).sort();
  const defaults = await host();
  assert.deepEqual(visible(defaults.skills), [
    'architect', 'audit', 'debug', 'deploy', 'design', 'execute', 'market', 'migrate', 'search', 'ship', 'test',
  ]);
  assert.deepEqual(visible((await host([], { advertise: 'all' })).skills), catalog);
  const custom = await host([], { skillPrefix: 'team', advertise: ['plan', 'code'] });
  assert.equal(custom.skills.get('team-plan').name, 'plan');
  assert.deepEqual(visible(custom.skills), ['team-code', 'team-plan']);
  const manual = await host([], { advertise: [], instructions: false, designPaths: ['src'] });
  assert.deepEqual(visible(manual.skills), []);
  assert.equal(manual.skills.size, catalog.length);
  assert.match((await manual.decision('root', 'edit', 'allow', ['../src/a'])).message, /`design`/);
  for (const advertise of [false, 'plan', ['typo'], ['team-plan']]) {
    await assert.rejects(host([], { advertise }), /advertise/);
  }
});

test('plugin options namespace IDs and toggle session instructions', async () => {
  const withoutInstructions = await host([], { skillPrefix: 'team-mirket', instructions: false });
  assert.deepEqual([...withoutInstructions.skills.keys()].sort(), catalog.map(id => `team-mirket-${id}`));
  assert.deepEqual(await withoutInstructions.system(), []);

  const withPrefix = await host([], { skillPrefix: 'team' });
  const [guidance] = await withPrefix.system();
  assert.match(guidance, /`team-execute`/);
  assert.match(guidance, /`team-design`/);
  await assert.rejects(host([], { skillPrefix: 'Not a prefix' }), /skillPrefix/);
  await assert.rejects(host([], { instructions: 'false' }), /booleans/);
  await assert.rejects(host([], { rootDelegation: 'true' }), /booleans/);
  const bare = await host([], { skillPrefix: '' });
  assert.deepEqual([...bare.skills.keys()].sort(), catalog);
});

test('ordinary installs leave delegation to the host without ancestry lookups', async () => {
  const { decision, lookups } = await host();
  for (const id of ['child', 'missing']) {
    for (const effect of ['ask', 'allow', 'deny']) assert.equal((await decision(id, 'subagent', effect)).effect, effect);
  }
  assert.deepEqual(lookups, []);
});

test('configured paths remain literal when startup skill IDs are resolved', async () => {
  const designPaths = ['src/`skills/design/SKILL.md`'];
  const { system } = await host([], { skillPrefix: 'team', designPaths, rootDelegation: true });
  const [text] = await system();
  assert.ok(text.includes(JSON.stringify(designPaths)));
  assert.match(text, /`team-design`/);
  assert.match(text, /Only the root can delegate/);
  assert.deepEqual(await system('root', [text]), [text]);
});

test('neither startup nor an edit denial routes to a shadowing project skill', async () => {
  const occupied = ['design', 'execute'].map(id => ({ id, path: `/project/${id}/SKILL.md` }));
  const { system, skills, decision } = await host(occupied, { designPaths: ['src'] });
  const [instructions] = await system();
  assert.doesNotMatch(instructions, /`(?:execute|design)`/);
  assert.match(instructions, /skillPrefix/);
  assert.equal(skills.get('execute'), occupied[1]);
  assert.match((await decision('root', 'edit', 'ask', ['../src/a'])).message, /skillPrefix/);
});

test('pre-existing denials need no context inspection', async () => {
  const { decision, lookups } = await host([], { rootDelegation: true, designPaths: ['src'] });
  await decision('child', 'subagent', 'deny');
  await decision('root', 'edit', 'deny', ['../src/Panel.tsx']);
  assert.deepEqual(lookups, []);
});

test('routing follows the effective registry after later transforms and reloads', async () => {
  const { system, skills, decision } = await host([], { designPaths: ['src'] });
  const packaged = skills.get('design');
  assert.match((await system())[0], /`design`/);
  skills.set(packaged.id, { id: packaged.id, path: '/project/.opencode/skills/design/SKILL.md' });
  const [conflict] = await system();
  assert.doesNotMatch(conflict, /`design`/);
  assert.match(conflict, /`execute`/);
  assert.match((await decision('root', 'edit', 'allow', ['../src/file'])).message, /skillPrefix/);
  skills.delete(packaged.id);
  assert.doesNotMatch((await system())[0], /`design`/);
  skills.set(packaged.id, packaged);
  assert.match((await system())[0], /`design`/);
});

test('opt-in root delegation preserves existing root permission decisions', async () => {
  const { system, decision } = await host([], { rootDelegation: true });
  assert.match((await system('root')).join(' '), /Only the root can delegate/);
  for (const effect of ['allow', 'ask']) assert.equal((await decision('root', 'subagent', effect)).effect, effect);
  for (const id of ['child', 'missing']) {
    assert.equal((await decision(id, 'subagent', 'allow')).effect, 'deny');
    assert.equal((await decision(id, 'read', 'ask')).effect, 'ask');
  }
  const noGuidance = await host([], { instructions: false, rootDelegation: true });
  assert.equal((await noGuidance.decision('child', 'subagent', 'allow')).effect, 'deny');
  const native = await host([], { rootDelegation: false });
  assert.equal((await native.decision('child', 'subagent', 'allow')).effect, 'allow');
  assert.doesNotMatch((await native.system('child')).join(' '), /Only the root can delegate/);
});

test('configured design paths require packaged design and a guide read in the writing session', async () => {
  const { decision, transcripts, lookups, system } = await host([], {
    skillPrefix: 'team', rootDelegation: false, designPaths: ['src/components/', 'nested/styles.css'],
  });
  const [guidance] = await system('child');
  assert.match(guidance, /`team-design`/);
  assert.match(guidance, /every native edit.*src\/components\/.*nested\/styles.css.*even literal edits/);
  for (const [action, resource] of [['edit', '/project/src/components-old/service.ts'], ['read', 'styles.css'], ['edit', 'api.ts']]) {
    assert.equal((await decision('root', action, 'allow', [resource])).effect, 'allow');
  }
  assert.deepEqual(lookups, []);
  const resources = ['api.ts', 'styles.css', '../src/components/Panel.tsx'];
  const blocked = await decision('root', 'edit', 'allow', resources);
  assert.equal(blocked.effect, 'deny');
  assert.match(blocked.message, /`team-design`/);

  const skillLoad = ({ id = 'team-design', directory = designDirectory, status = 'completed' } = {}) =>
    ({ type: 'tool', name: 'skill', state: { status, input: { id }, metadata: { directory } } });
  const guide = `${designDirectory}/references/formats/WebDesign.md`;
  const read = (path, status = 'completed') => ({ type: 'tool', name: 'read', state: { status, input: { path } } });
  const setTranscript = (...content) => transcripts.set('root', [{ type: 'assistant', content }]);
  for (const load of [{ id: 'design' }, { directory: '/project/skills/design' }, { status: 'error' }]) {
    setTranscript(skillLoad(load), read(guide));
    assert.equal((await decision('root', 'edit', 'ask', resources)).effect, 'deny');
  }
  for (const unsuccessfulRead of [read(guide, 'error'), read(`${designDirectory}/references/formats/README.md`),
    read(`${designDirectory}/references/`), read(`${designDirectory}/references/missing.md`),
    read('/project/skills/design/references/formats/WebDesign.md')]) {
    setTranscript(skillLoad(), unsuccessfulRead);
    const blocked = await decision('root', 'edit', 'ask', resources);
    assert.equal(blocked.effect, 'deny');
    assert.match(blocked.message, /read.*design guide/);
  }
  transcripts.set('root', [
    { type: 'assistant', content: [skillLoad()] },
    { type: 'user', content: [] },
    { type: 'assistant', content: [read(guide)] },
  ]);
  assert.equal((await decision('root', 'edit', 'ask', resources)).effect, 'ask');
  assert.equal((await decision('root', 'edit', 'allow', ['/project/src/components/Panel.tsx'])).effect, 'allow');
  // A compacted context can lose the original calls even under the same session ID.
  transcripts.set('root', [{ type: 'assistant', content: [{ type: 'text', text: 'The design skill was loaded.' }] }]);
  assert.equal((await decision('root', 'edit', 'allow', resources)).effect, 'deny');
  assert.equal((await decision('child', 'edit', 'allow', resources)).effect, 'deny');
  assert.equal((await decision('missing', 'edit', 'allow', resources)).effect, 'deny');
  for (const path of ['', '.', '/project', '../src']) {
    await assert.rejects(host([], { designPaths: [path] }), /designPaths/);
  }
});

test('design path enforcement diagnoses an occupied skill ID without replacing the project skill', async () => {
  const projectSkill = { id: 'team-design', path: '/project/.opencode/skills/team-design/SKILL.md' };
  const { decision, skills } = await host([projectSkill], { skillPrefix: 'team', designPaths: ['src'] });
  assert.equal(skills.get('team-design'), projectSkill);
  const blocked = await decision('root', 'edit', 'allow', ['../src/Panel.tsx']);
  assert.equal(blocked.effect, 'deny');
  assert.match(blocked.message, /team-design.*skillPrefix/);
});

test('design path enforcement follows a directory alias even for a new file', async (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'mirket-test-'));
  t.after(() => rmSync(directory, { recursive: true }));
  mkdirSync(join(directory, 'protected'));
  symlinkSync(join(directory, 'protected'), join(directory, 'alias'), 'junction');
  const { decision } = await host([], { designPaths: ['protected'] }, { directory, project: { directory } });
  assert.equal((await decision('root', 'edit', 'allow', ['alias/new.txt'])).effect, 'deny');
  rmSync(join(directory, 'alias'));
  mkdirSync(join(directory, 'alias'));
  assert.equal((await decision('root', 'edit', 'allow', ['alias/new.txt'])).effect, 'allow');
  assert.equal((await decision('root', 'edit', 'allow', ['protected-old/new.txt'])).effect, 'allow');
});
