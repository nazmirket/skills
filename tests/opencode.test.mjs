import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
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
  assert.deepEqual([...shipped].filter(path => /^skills\/[^/]+\/SKILL\.md$/.test(path)).map(path => path.split('/')[1]).sort(), catalog);
  assert.deepEqual([...shipped].filter(path => path.startsWith('hooks/')), ['hooks/opencode.js']);
  for (const path of [
    'instructions/AGENTS.md',
    'skills/design/references/formats/WebDesign.md', 'skills/design/references/formats/WebPatterns.md',
    'skills/design/references/formats/WebLayout.md',
    'skills/design/references/flows/ChooseReference.md', 'skills/design/references/concepts/InterfaceStates.md',
    'skills/design/references/concepts/Content.md', 'skills/execute/references/VerifyDelivery.md',
    'skills/design/assets/content-stress.json', 'skills/design/scripts/full-page.mjs',
  ]) {
    assert.ok(shipped.has(path), `Missing runtime file: ${path}`);
  }
  for (const path of shipped) {
    assert.doesNotMatch(path, /^(?:plugins|website|tests|\.work|references)\//);
  }
  const readme = readFileSync(new URL('README.md', root), 'utf8');
  for (const [, url] of readme.matchAll(/(?:\]\(|\bsrc=")([^\s)"]+)/g)) {
    if (url.startsWith('https://') || url.startsWith('#')) continue;
    assert.ok(shipped.has(url.split('#')[0]), `Missing README target: ${url}`);
  }
});

async function host(entries = [], options) {
  const skills = new Map(entries.map(entry => [entry.id, entry]));
  const contextHooks = [];
  const transcripts = new Map();
  const lookups = [];
  const sessions = new Map([['root', { id: 'root' }], ['child', { id: 'child', parentID: 'root' }]]);
  let permissionHook;
  await plugin.setup({
    options,
    location: { directory: '/project/nested', project: { directory: '/project' } },
    skill: { transform: register => register({
      get: id => skills.get(id),
      add: entry => { assert.ok(!skills.has(entry.id)); skills.set(entry.id, entry); },
    }) },
    permission: { hook: (name, fn) => { assert.equal(name, 'evaluate'); permissionHook = fn; } },
    session: {
      get: async ({ sessionID }) => { lookups.push(sessionID); return sessions.get(sessionID); },
      context: async ({ sessionID }) => {
        lookups.push(sessionID);
        if (!transcripts.has(sessionID)) throw new Error('No transcript');
        return transcripts.get(sessionID);
      },
      hook: (name, fn) => { assert.equal(name, 'context'); contextHooks.push(fn); },
    },
  });
  async function system(sessionID = 'root') {
    const ambient = { type: 'text', text: 'Existing project instructions' };
    const event = { sessionID, system: [ambient] };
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

test('Mirket uses stable namespaced IDs without replacing a project skill', async () => {
  const projectDesign = { id: 'design', path: '/project/.opencode/skills/design/SKILL.md' };
  const { skills, system, lookups } = await host([projectDesign]);
  assert.deepEqual([...skills.keys()].sort(), [projectDesign.id, ...catalog.map(id => `mirket-${id}`)]);
  assert.equal(skills.get('design'), projectDesign);
  assert.equal(skills.get('mirket-design').path, `${designDirectory}/SKILL.md`);
  assert.equal(skills.get('mirket-design').name, 'Mirket Design');
  assert.equal(skills.get('mirket-design').autoinvoke, true);
  for (const id of ['root', 'child']) {
    const [guidance] = await system(id);
    assert.match(guidance, /The root agent owns the task and verifies the final result/);
    assert.match(guidance, /Apply requested and required skills, and combine other guidance/);
    assert.match(guidance, /`mirket-execute`/);
    assert.match(guidance, /Before implementing[^\n]+load `mirket-design` and read the guide/);
  }
  assert.deepEqual(lookups, []);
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

test('only the root can delegate, without changing its existing permission decision', async () => {
  const { system, decision } = await host();
  assert.match((await system('root')).join(' '), /Only the root can delegate/);
  for (const effect of ['allow', 'ask']) assert.equal((await decision('root', 'subagent', effect)).effect, effect);
  for (const id of ['child', 'missing']) {
    assert.equal((await decision(id, 'subagent', 'allow')).effect, 'deny');
    assert.equal((await decision(id, 'read', 'ask')).effect, 'ask');
  }
  const noGuidance = await host([], { instructions: false });
  assert.equal((await noGuidance.decision('child', 'subagent', 'allow')).effect, 'deny');
  const native = await host([], { rootDelegation: false });
  assert.equal((await native.decision('child', 'subagent', 'allow')).effect, 'allow');
  assert.doesNotMatch((await native.system('child')).join(' '), /Only the root can delegate/);
});

test('configured design paths require a completed native load of packaged Design in the writing session', async () => {
  const { decision, transcripts, lookups } = await host([], {
    skillPrefix: 'team', rootDelegation: false, designPaths: ['src/components/', 'nested/styles.css'],
  });
  for (const [action, resource] of [['edit', '/project/src/components-old/service.ts'], ['read', 'styles.css'], ['edit', 'api.ts']]) {
    assert.equal((await decision('root', action, 'allow', [resource])).effect, 'allow');
  }
  assert.deepEqual(lookups, []);
  const resources = ['api.ts', 'styles.css', '../src/components/Panel.tsx'];
  const blocked = await decision('root', 'edit', 'allow', resources);
  assert.equal(blocked.effect, 'deny');
  assert.match(blocked.message, /`team-design`/);

  const setLoad = ({ id = 'team-design', directory = designDirectory, status = 'completed' }) => {
    transcripts.set('root', [{
      type: 'assistant', content: [{ type: 'tool', name: 'skill', state: { status, input: { id }, metadata: { directory } } }],
    }]);
  };
  for (const load of [{ id: 'design' }, { directory: '/project/skills/design' }, { status: 'error' }]) {
    setLoad(load);
    assert.equal((await decision('root', 'edit', 'ask', resources)).effect, 'deny');
  }
  setLoad({});
  assert.equal((await decision('root', 'edit', 'ask', resources)).effect, 'ask');
  assert.equal((await decision('root', 'edit', 'allow', ['/project/src/components/Panel.tsx'])).effect, 'allow');
  assert.equal((await decision('child', 'edit', 'allow', resources)).effect, 'deny');
  for (const path of ['', '.', '/project', '../src']) {
    await assert.rejects(host([], { designPaths: [path] }), /designPaths/);
  }
});
