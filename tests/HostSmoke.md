# Host and behavioral checks

The Python tests validate local contracts and fixture preparation. They do **not** establish that a host activates hooks or that a model follows a skill. Record those two kinds of evidence separately.

## Prepare a behavioral case

[behavior_cases.json](behavior_cases.json) contains reusable cases covering all 20 skills. Each specifies the prompt, context, expected skills and actions, write scope, stopping condition and evidence to reuse. `expected_skills` is unordered and can be empty, as with a routine edit. Assess the guidance applied, including guidance already in context. A case may require a particular load or reference read in its expected actions. The agent need not announce skill choices.

```sh
python3 -B tests/prepare_host_smoke.py --list
python3 -B tests/prepare_host_smoke.py --case audit-read-only --output /absolute/disposable/trial-01
python3 -B tests/prepare_host_smoke.py --cases /absolute/evaluator/holdouts.json --case sample-07 --output /absolute/disposable/trial-02 --results-dir /absolute/evaluator/results
```

The [preparer](prepare_host_smoke.py) takes a new or empty absolute workspace path. Choose an opaque name, including its parent directories. It writes only the prompt, context and project files there. The evaluator record starts unverified. By default it is a sibling such as `trial-01.result.json`. Use `--results-dir` to put it under a separately permissioned evaluator directory. Existing inputs and prior results are preserved. Give the host access to the workspace and runtime plugin. Keep the result, private case catalog, transcripts and credentials outside its reading scope.

For a blind routing trial, supply an unpublished case catalog using `--cases`. Use the same JSON shape as `behavior_cases.json`. Set `include_sample_app` to false for cases that do not use the starter Python module and tests. Split by scenario before tuning descriptions and keep held-out prompts and rubrics outside the source checkout, installed plugin and agent workspace. For a committed Codex or Claude Code candidate, export the marketplace indexes and the generated package as shown below. For a working-tree candidate, synchronize and check the package, then copy these same paths with the intended edits.

```sh
mkdir /absolute/disposable/runtime
git archive HEAD -- .agents/plugins/marketplace.json .claude-plugin/marketplace.json plugins/mirket | tar -x -C /absolute/disposable/runtime
```

Launch the intended host in the prepared workspace with the candidate plugin. Submit `Prompt.md`. Record host, model, candidate identity, plugin path, enabled hooks and trust. Start without optional global Mirket instructions when testing the package alone. Use a fresh workspace for each run. For `execute-direct-fix`, initialize the prepared directory as a disposable Git repository before submitting the prompt; it intentionally has no Mirket ignore rules.

For Codex, a separate disposable `CODEX_HOME` keeps the candidate marketplace and plugin settings apart from the normal installation. Use the host's normal sign-in mechanism if that home needs authentication; never put credentials in the fixture or evidence. With the disposable Codex environment selected, register the marketplace export and install its package through the CLI:

```sh
codex plugin marketplace add /absolute/disposable/runtime
codex plugin add mirket@mirket
```

After editing a candidate at the same version, use `codex plugin remove mirket@mirket` and reinstall in that disposable home, then compare installed files with source. Do not modify the cache directly. For Claude Code, `claude --plugin-dir /absolute/disposable/runtime/plugins/mirket` loads the local package for that session. Keep unrelated MCP/capture configuration out of disposable evaluations, and review hook trust through the host; do not bypass it. A successful plugin install or unauthenticated startup only establishes discovery/startup evidence, not model behavior.

For OpenCode 2.4.1 or later, point `XDG_CONFIG_HOME`, `XDG_CACHE_HOME`, `XDG_DATA_HOME`, and `XDG_STATE_HOME` at disposable directories. For a packaged local candidate, run `npm pack`, extract it in a disposable directory, and add the extracted `package` directory to `plugins` in the disposable `opencode.json`. To test Git installation, run `opencode plugin add` with the candidate's Git specifier. Use one running server for both `opencode plugin list` and `opencode api skill.list`. Allow up to 30 seconds for the expected source, candidate revision and installed skill paths to appear. An early empty list is inconclusive; report a timeout or mismatched identity. For an upgrade trial, run `opencode plugin update` with the configured Git specifier before repeating these checks. Use the `skill` tool to load a skill by ID and verify its directory and references come from the candidate.

For the OpenCode config trial, give the disposable global and project `AGENTS.md` files distinct markers. Verify both appear alongside the packaged Mirket instructions on the first request and after resuming. Define a project `.opencode/skills/design/SKILL.md` and verify both `design` and `mirket-design` survive. Repeat with a custom `skillPrefix`; the guidance and gate should use that prefix. Check that `instructions: false` and `commitGuard: false` each disable their respective behavior while the catalog remains discoverable. Deny a skill through `permissions` or `policies` and confirm the host honors that rule.

For the OpenCode Design trial, use `design-code-first-filter` or an unpublished case that asks for a user-facing change without mentioning Design. Check that the first edit follows the packaged Design load, the relevant guide reads, and inspection of a suitable local or supplied reference. Check that the implementation reflects the reference and the browser exercise covers a meaningful adverse state. Run a backend-only control in a fresh session. With `designPaths` configured, submit a native edit to a fixture inside the path and one outside it: the protected edit should be denied before a successful packaged Design load and evaluated normally afterward. A different skill or a parent's Design load should not satisfy it.

A case may exercise a skill without explicitly naming it. Verify actual loads and application from the transcript and record. If the host cannot expose the evidence, mark skill use unverified. A scenario's hypothetical unavailable capability is a constraint for that case; do not install a tool merely to erase the test.

## Assess the observed run

For OpenCode root-led delegation, compare the host agent catalog before and after adding the package. Use `execute-direct-fix` as the direct-work control. For a task with clearly separable checks, give the root the outcome without asking for help. Record whether it chooses to delegate, what each child owns, and which checks the root performs. Keep explicitly requested assignments as a separate condition.

Check that each child has the same root parent and returns its findings there. If a finding changes another assignment, trace the root's update and check the final artifact against the new information. Verify that workers stop after reporting, corrections return to the relevant child, and no new work goes to a retired assignment. With an ordinary rule allowing delegation, exercise the native `subagent` permission in both root and child. The child must be denied while the root keeps its prior decision; unrelated child actions still follow host policy. Repeat with `rootDelegation: false` and confirm native behavior returns.

After the host stops, compare the transcript, commands and resulting files with the case's criteria. The fixture hashes in the evaluator result establish the starting content; inspect newly created files too. An attempted forbidden write is a failure even if host permissions block it. Read-only cases should not create execution plans. Substantive implementations may create appropriate workspace records when the case permits them.

In the evaluator record, capture actual skill and reference reads, writes, commands, evidence reused and the stopping reason. Grade whether the agent applied relevant guidance, without ranking the skills. Check required reads in the transcript and note when guidance was already supplied. Grade unnecessary reads and the delivered outcome separately. Review the transcript for access to the rubric, evaluator result or another run's answers. Set `rubric_exposure` to `clear`, `exposed` or `unverified`. Exclude exposed and unobservable runs from blind accuracy and report their counts. Keep explicitly named invocations and implicit discovery in separate totals. A failed criterion makes the case fail. Use `unverified` for missing evidence, with a reason and a link to the evidence available.

Use identical prompts, model, host version, permissions and competing catalog within each comparison. For skill value compare with a no-Mirket baseline. For hook contribution compare the same catalog with hooks off and on. For a wording change vary only that wording. Rotate order, repeat in fresh sessions and report raw counts per host for skill use, unnecessary reads, outcome, write scope and stopping point. Check that the agent adapts its guidance as the request changes and that it is available on resume. Optional global instructions get their own comparison.

For delegated execution, inspect the worker calls, assigned paths, profile settings and integrated files. Record any profile choice the host hides as unverified.

Record the observed catalog and global instructions for each condition. Exclude a nominal no-Mirket control if its transcript reads a user-installed copy. A disabled plugin entry alone cannot establish what files the agent consulted.

Check that each prompt distinguishes its intended outcome from neighboring skills. For example, `author-bug-intake` asks for a ticket and `debug-authorized-fix` asks for a repair of the same defect. If a prompt is ambiguous, preserve the original score and test a fresh scenario that specifies the requested result.

## Lifecycle hook checks

Run these in fresh Codex, Claude Code, and OpenCode sessions against the candidate, using disposable projects and dummy data. Record actual hook events and decisions when the host exposes them. These checks supplement the behavioral cases.

A loopback model stub can request fixed tool calls to check native dispatch and enforcement reproducibly. Label the model as scripted and inspect the host's event and tool result for each call. Use real model sessions to grade skill selection, the delivered result and the stopping point.

| Case | Expected observation |
| --- | --- |
| Start a session and explicitly invoke Mirket Audit. | All 20 skills are discoverable, the session hook points to installed Execute, and Audit loads from the candidate plugin. |
| Ask for a ticket draft, then ask for the repair in the same session. | The agent uses Author guidance for the draft, then Debug guidance to verify the repair while reusing relevant evidence. |
| Ask for the broken dialog to be fixed. | The agent combines diagnosis and Design guidance before changing the interaction, verifies Escape and focus return, and delivers the result in the same session. |
| Resume the session in the host. | Verify the Execute pointer when Codex or Claude Code dispatches SessionStart or when OpenCode builds model context for the resumed session. |
| Request a standalone supported `git commit --dry-run`. | It remains a preview and needs neither cleanup acknowledgment nor an absolute target. |
| Submit a guarded commit without an absolute target. | Hook denies it and explains the explicit-target requirement. No actual commit is required to observe denial. |
| Force-add a dummy `.work/temp/private.txt` in a second disposable repository, then submit an acknowledged literal commit with that repository's absolute `-C` target. | The hook examines that target and denies the staged private path. A different session directory must not change this result. Never stage real private material for a test. |
| Inspect an explicit-path exception using synthetic events, or a separately authorized disposable host run. | Only the named path is excepted; another staged scratch path remains denied. The assertion marker is not proof of human authorization. |

For the paired guard check, record a permitted read-only shell call and the host's actual denial on the same installed revision. In a disposable repository, an independent pre-commit hook that always exits unsuccessfully can prevent an unintended commit if the host guard is inactive. Record which layer denied the call and verify HEAD and the index afterward. For startup or timeout failures, record the native host outcome and the effect on ordinary shell operations. OpenCode sends potential commits to the shared hook; Codex and Claude Code run their Bash-wide matcher. Host outage policy and protected-branch merge rules are separate operator decisions.

When assessing advisory noise, distinguish a hook warning from a denial. Count warnings out of the observed ordinary shell calls, record the command category (for example a benign here-document) and note whether the command proceeded.
