import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { on, EventEmitter } from 'node:events';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';
import plugin from '../hooks/opencode.js';

const catalog = readdirSync(new URL('../skills/', import.meta.url), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const instructions = readFileSync(new URL('../instructions/AGENTS.md', import.meta.url), 'utf8').trim()
  .replace('`skills/execute/SKILL.md`', 'Execute skill');

test('README links and images resolve from the OpenCode package', () => {
  const root = new URL('../', import.meta.url);
  const [pack] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--offline', '--ignore-scripts'], { cwd: root }));
  const shipped = new Set(pack.files.map(file => file.path));
  const readme = readFileSync(new URL('README.md', root), 'utf8');
  for (const [, url] of readme.matchAll(/(?:\]\(|\bsrc=")([^\s)"]+)/g)) {
    if (url.startsWith('https://') || url.startsWith('#')) continue;
    assert.ok(shipped.has(url.split('#')[0]), `Missing README target: ${url}`);
  }
});

async function host(t, entries = [], options) {
  const skills = new Map();
  const native = new Map();
  const events = new EventEmitter();
  const calls = [];
  const shell = { execute: async (input, context) => {
    calls.push([input, context]);
    return { content: 'result' };
  } };
  const contextHooks = [];
  const sessions = new Map([['root', { id: 'root' }], ['child', { id: 'child', parentID: 'root' }]]);
  let permissionHook, transform;
  function reload() {
    skills.clear();
    for (const entry of entries) skills.set(entry.id, entry);
    transform({ get: id => skills.get(id), add: entry => {
      assert.ok(!skills.has(entry.id));
      skills.set(entry.id, entry);
    } });
    for (const entry of native.values()) skills.set(entry.id, entry);
  }
  const registry = {
    list: async () => ({ data: [...skills.values()] }),
    transform: register => { transform = register; reload(); },
    reload,
  };
  const dispose = await plugin.setup({
    options,
    event: { subscribe: ({ types, signal }) => on(events, types[0], { signal }) },
    skill: registry,
    permission: { hook: (name, fn) => { assert.equal(name, 'evaluate'); permissionHook = fn; } },
    session: {
      get: async ({ sessionID }) => sessions.get(sessionID),
      hook: (name, fn) => { assert.equal(name, 'context'); contextHooks.push(fn); },
    },
    tool: { transform: register => register({ update: (id, wrap) => { assert.equal(id, 'shell'); wrap(shell); } }) },
  });
  t.after(dispose);
  async function notifySkills() {
    events.emit('skill.updated');
    await setImmediate();
  }
  async function updateNative(entries) {
    native.clear();
    for (const entry of entries) native.set(entry.id, entry);
    reload();
    await notifySkills();
  }
  async function system(sessionID = 'root', tools = { subagent: {} }) {
    const ambient = { type: 'text', text: 'Existing project instructions' };
    const event = { sessionID, tools, system: [ambient] };
    for (const hook of contextHooks) await hook(event);
    assert.equal(event.system[0], ambient);
    return event.system.slice(1).map(part => part.text);
  }
  async function decision(sessionID, action, effect) {
    const check = { sessionID, action, effect };
    await permissionHook?.(check);
    return check.effect;
  }
  return { skills, system, shell, calls, updateNative, notifySkills, registry, decision };
}

test('the complete catalog and shared guidance survive native skill discovery and reloads', async t => {
  const normal = await host(t);
  assert.deepEqual([...normal.skills.keys()].sort(), catalog);
  assert.match((await normal.system())[0], /ID `execute`/);
  const prior = ['execute', 'mirket-execute'].map(id => ({ id, path: `/other/${id}/SKILL.md` }));
  const { skills, system, updateNative } = await host(t);
  await updateNative(prior);
  for (const entry of prior) assert.equal(skills.get(entry.id), entry);
  const id = 'mirket-mirket-execute';
  assert.equal(skills.get(id).path, normal.skills.get('execute').path);
  const [startup] = await system();
  assert.ok(startup.startsWith(instructions));
  assert.match(startup, /ID `mirket-mirket-execute`/);
  await updateNative([]);
  assert.match((await system())[0], /ID `execute`/);
  assert.ok(!skills.has(id));
  skills.delete('execute');
  assert.match((await system())[0], /unavailable in OpenCode's skill registry/);
});

for (const operation of ['list', 'reload']) {
  test(`skill collisions recover after a failed ${operation}`, async t => {
    const { skills, updateNative, notifySkills, registry, system } = await host(t);
    const prior = [{ id: 'execute', path: '/project/skills/execute/SKILL.md' }];
    const report = t.mock.method(console, 'error', () => {});
    t.mock.method(registry, operation, async () => { throw new Error('registry unavailable'); }, { times: 1 });
    await updateNative(prior);
    assert.equal(report.mock.callCount(), 1);
    await notifySkills();
    assert.equal(skills.get('execute'), prior[0]);
    assert.match((await system())[0], /ID `mirket-execute`/);
    await updateNative([]);
    assert.match((await system())[0], /ID `execute`/);
    assert.ok(!skills.has('mirket-execute'));
  });
}

test('plugin options namespace IDs and independently disable lifecycle behavior', async t => {
  const withoutInstructions = await host(t, [], { skillPrefix: 'team-mirket', instructions: false });
  assert.deepEqual([...withoutInstructions.skills.keys()].sort(), catalog.map(id => `team-mirket-${id}`));
  assert.deepEqual(await withoutInstructions.system(), []);
  await assert.rejects(withoutInstructions.shell.execute({ command: 'git commit -m example' }, {}), /Before committing/);

  const withoutGuard = await host(t, [], { skillPrefix: 'team', commitGuard: false });
  assert.match((await withoutGuard.system())[0], /ID `team-execute`/);
  await withoutGuard.shell.execute({ command: 'git commit -m example' }, {});
  assert.equal(withoutGuard.calls.length, 1);
  await assert.rejects(host(t, [], { skillPrefix: 'Not a prefix' }), /skillPrefix/);
  await assert.rejects(host(t, [], { commitGuard: 'false' }), /booleans/);
  await assert.rejects(host(t, [], { rootDelegation: 'true' }), /booleans/);
});

test('only the root can delegate, without changing its existing tool or permission decision', async t => {
  const { system, decision } = await host(t);
  const tools = { subagent: {}, read: {} };
  assert.match((await system('root', tools)).join(' '), /You own the user's task/);
  assert.deepEqual(Object.keys(tools), ['subagent', 'read']);
  for (const effect of ['allow', 'ask', 'deny']) assert.equal(await decision('root', 'subagent', effect), effect);
  assert.match((await system('child', tools)).join(' '), /working for the parent session/);
  assert.deepEqual(Object.keys(tools), ['read']);
  for (const id of ['child', 'missing']) {
    assert.equal(await decision(id, 'subagent', 'allow'), 'deny');
    assert.equal(await decision(id, 'read', 'ask'), 'ask');
  }
  assert.match((await system('missing')).join(' '), /ancestry could not be verified/);
  const noGuidance = await host(t, [], { instructions: false });
  assert.equal(await noGuidance.decision('child', 'subagent', 'allow'), 'deny');
  const native = await host(t, [], { rootDelegation: false });
  assert.equal(await native.decision('child', 'subagent', 'allow'), 'allow');
  assert.doesNotMatch((await native.system('child')).join(' '), /working for the parent session/);
});

test('denied commit does not reach the shell; warnings preserve the shell response', async t => {
  const { shell, calls } = await host(t);
  await assert.rejects(shell.execute({ command: 'git commit -m example' }, {}), /Before committing/);
  assert.equal(calls.length, 0);
  const result = await shell.execute({ command: "echo 'unfinished" }, {});
  assert.equal(result.content[0].text, 'result');
  assert.match(result.content[1].text, /could not parse/);
});

test('ordinary reads still work without Python; ambiguous commands and guarded commits stop', async t => {
  const path = process.env.PATH;
  t.after(() => { process.env.PATH = path; });
  process.env.PATH = '/missing-mirket-test-interpreter';
  const { shell, calls } = await host(t);
  const input = { command: 'pwd' };
  const ctx = { marker: 1 };
  assert.deepEqual(await shell.execute(input, ctx), { content: 'result' });
  for (const command of ['git commit -m example', 'pwd && git status', 'git status\nls']) {
    await assert.rejects(shell.execute({ command }, ctx), /could not run cleanup.py/);
  }
  assert.deepEqual(calls, [[input, ctx]]);
});
