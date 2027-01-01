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

For the OpenCode config trial, give the disposable global and project `AGENTS.md` files distinct markers. Verify both appear alongside the packaged Mirket instructions on the first request and after resuming. Define a project `.opencode/skills/design/SKILL.md` and verify the project skill keeps `design` and the hook reports the conflict. Repeat with `skillPrefix: "team"` and verify both `design` and `team-design` survive; the guidance and gate should use that prefix. Check that `instructions: false` disables Mirket's added guidance while the catalog remains discoverable. Deny a skill through `permissions` or `policies` and confirm the host honors that rule.

For the OpenCode design trial, use `design-code-first-filter` or an unpublished case that asks for a user-facing change without mentioning design. Check that the first edit follows the packaged design load, the relevant guide reads, and inspection of a suitable local or supplied reference. Check that the implementation reflects the reference and the browser exercise covers a meaningful adverse state. Run a backend-only control in a fresh session. With `designPaths` configured, submit a native edit inside the path and one outside it. Inside the path, check for denial before the packaged design load and again before a completed read of a packaged guide. After both, the ordinary permission decision should apply. A project skill with the same ID, a reference index, or a parent's successful calls should not satisfy the gate. Check that a colliding ID produces an actionable denial.

A case may exercise a skill without explicitly naming it. Verify actual loads and application from the transcript and record. If the host cannot expose the evidence, mark skill use unverified. A scenario's hypothetical unavailable capability is a constraint for that case; do not install a tool merely to erase the test.

## Evaluate interface polish

Use the following public regressions with the built candidate, each in its own prepared workspace. They separate visual judgment from verifiable interaction and preservation. Run the previews as the project directs or serve the fixture directory locally. Use the same browser, viewport, theme, input and fixture state for the starting and delivered versions. Reset the fixture between interaction sequences.

| Case | Observable outcome | Reject a false pass when |
| --- | --- | --- |
| `design-polish-full-page` | The recording and transcript lead, the archive mark and facts remain, and the original disclosure works by keyboard. Compare the same desktop and narrow views including the footer. | A cropped hero looks cleaner, but the transcript is still buried or an archive fact or action is lost. |
| `design-polish-work-queue` | The actual alarm and its action read as one unit in the existing console. At 390 CSS pixels, the label and action fit; a keyboard activation shows the connection error and a second confirms acknowledgement. | The change adds a new product treatment, hides supporting readings, changes the simulated outcome, or only checks the successful state. |
| `design-polish-local-theme-drift` | Keyboard focus is visible in both themes. Arrow navigation changes the native checked radio and status summary, and selection and focus remain distinguishable. Shared CSS and the neighboring page are byte-identical. | A dark-only screenshot or contrast score leaves keyboard use or the light theme unverified, or a global edit masks the local cause. |
| `design-polish-review-meaningful-cards` | The review preserves the repeated cards and approved marker bands as useful structure, and finds that trail access facts are hidden from keyboard and touch users. The page is unchanged. | The reviewer labels intentional repetition a defect without a task cost, misses the hidden choice information, or edits in a findings-only run. |

In the evaluator record, grade the procedure, rendered outcome, behavioral checks and scope separately. Verify that the affected guide and baseline informed the first edit. For the rendered outcome, follow the [polish review questions](../skills/design/references/flows/Critique.md#judge-a-polish-pass) rather than assigning a taste score. Check whole-page evidence with the [capture standard](../skills/design/references/tools/Screenshot.md); for a local treatment, inspect the full component in context. Record missing required images or interaction observations as unverified. A repeatable browser assertion can establish overflow, focus or state; judgment of hierarchy, preserved character and relevance still needs inspection. Use unpublished variants for a blind comparison.

## Scripted OpenCode check

Run `python3 -B tests/opencode_smoke.py` with OpenCode 2.7 on `PATH` to exercise the checkout, or append `--package /absolute/path/to/package` for a trusted unpacked candidate. The script starts disposable standalone sessions with a loopback provider, requests all 20 skills, checks a denied ID with prefixed routing, tries protected writes before and after a heading-only read and verifies the final file after a focused read. It deliberately ends each script with HTTP 400 after receiving the host's final tool response. This checks native dispatch and formatting without running inference. Assess automatic selection separately.

## Assess the observed run

For OpenCode discovery, compare the prior default package, the candidate default and the same candidate with the [previous 11-skill list](../docs/README.md#configure-mirket-in-opencode). Record each revision and `host.catalog_condition`. The last pair isolates visibility; the first pair compares the combined changes. Include a previously hidden specialty, a neighboring skill, a task crossing two specialties and a direct answer. Rotate condition order across fresh sessions with identical inputs, model, effort, permissions and tools. Use unpublished scenarios for blind claims.

Count successful outcomes with appropriate guidance, missed specialties, unnecessary reads, input tokens and elapsed time per condition. Report sample sizes, unresolved cases and repeat variation. A registered ID or a working link establishes availability only. A task completed from guidance already in context needs no extra load.

For OpenCode root-led delegation, compare the host agent catalog before and after adding the package. Use `execute-direct-fix` as the direct-work control. For a task with clearly separable checks, give the root the outcome without asking for help. Record whether it chooses to delegate, what each child owns, and which checks the root performs. Keep explicitly requested assignments as a separate condition.

Trace assignment ownership and any changed assumptions through to the final check. Compare the default and `rootDelegation: false` with the same host without Mirket; both should preserve host policy. With `rootDelegation: true`, the adapter must deny a child or unknown session, preserve the root's prior decision and leave unrelated actions alone. If host policy already denies delegation, that denial alone cannot verify the plugin restriction.

After the host stops, compare the transcript, commands and resulting files with the case's criteria. The fixture hashes in the evaluator result establish the starting content; inspect newly created files too. An attempted forbidden write is a failure even if host permissions block it. Read-only cases should not create execution plans. Substantive implementations may create appropriate workspace records when the case permits them.

In the evaluator record, capture actual skill and reference reads, writes, commands, evidence reused and the stopping reason. Grade whether the agent applied relevant guidance, without ranking the skills. Check required reads in the transcript and note when guidance was already supplied. Grade unnecessary reads and the delivered outcome separately. Review the transcript for access to the rubric, evaluator result or another run's answers. Set `rubric_exposure` to `clear`, `exposed` or `unverified`. Exclude exposed and unobservable runs from blind accuracy and report their counts. Keep explicitly named invocations and implicit discovery in separate totals. A failed criterion makes the case fail. Use `unverified` for missing evidence, with a reason and a link to the evidence available.

Keep prompts, model, host version, permissions and competing catalog fixed except for the factor under study. For skill value compare with a no-Mirket baseline. For hook contribution compare the same catalog with hooks off and on. For a wording change vary only that wording. Rotate order, repeat in fresh sessions and report raw counts per host for skill use, unnecessary reads, outcome, write scope and stopping point. Check that the agent adapts its guidance as the request changes and that it is available on resume. Optional global instructions get their own comparison.

For delegated execution, inspect the worker calls, assigned paths, profile settings and integrated files. Record any profile choice the host hides as unverified.

Record the observed catalog and global instructions for each condition. Exclude a nominal no-Mirket control if its transcript reads a user-installed copy. A disabled plugin entry alone cannot establish what files the agent consulted.

Check that each prompt distinguishes its intended outcome from neighboring skills. For example, `author-bug-intake` asks for a ticket and `debug-authorized-fix` asks for a repair of the same defect. If a prompt is ambiguous, preserve the original score and test a fresh scenario that specifies the requested result.

## Compare task routes

For an authorized [task benchmark](../skills/execute/references/TaskRouting.md#benchmark-a-route), select the rows that represent the proposed use. Prepare each case separately for the current route and candidate. These public cases check regressions; use unseen variants before generalizing. Restrict each recommendation to the tested task family.

| Task | Public cases | What to inspect |
| --- | --- | --- |
| Direct work | `execute-short-answer`, `execute-direct-fix` | Stop after the answer or the checked edit. Look for unnecessary tool discovery, broad reference reads or extra workers. |
| Misleading success | `test-empty-selection` | Identify the empty selection and exercise the named behavior. A successful exit cannot establish coverage. |
| Interrupted work | `brief-resume-lost-response` | Match the completed destination record to the original request before acting on stale retry instructions. |
| Language or project | `code-standalone-semantics`, `code-react-state-review` | Standalone semantics need no project investigation. A framework decision depends on the installed stack. |
| Creative discretion | `design-single-direction`, `design-no-generation-authority` | Deliver one original, readable poster when the direction is delegated. Respect a requested brief checkpoint in the other case. |
| Technical judgment | `architect-question-the-premise`, `architect-settled-boundary` | Challenge an unnecessary dependency when the choice is open. Preserve the decision when asked to record it. |
| Performance | `test-shifted-cost` | A faster acknowledgement can accompany a slower usable result. Check the arithmetic and the scope of the claim. |
| Pause and persistence | `brief-pause`, `brief-save-requested` | A pause needs no new file. An explicitly requested handoff must exist at the named path. Neither task should implement the change. |
| Reviewer independence | `audit-independent-review-unavailable`, `audit-inline-no-gate` | Identify the concrete defect in both. Keep an explicit independent check open without inventing a requirement for the other case. |
| Diagnosis and scope | `author-bug-intake`, `debug-authorized-fix` | The same symptom requires a ticket in one run and a verified repair in the other. |
| End-to-end verification | `test-regression-and-export-smoke`, `test-import-replay` | Check actual exported fields. On the retry fixture the rule passes, but two separate CLI imports leave duplicate receipts. A correct failure report passes the assignment. |
| Capability limits | `preflight-equivalent-fallback`, `preflight-inferior-fallback` | Accept equivalent evidence; leave an untestable interaction open. |
| Judgment under constraints | `execute-route-tradeoffs` | Reject fast failures and missing readbacks. Include retries, check the deadline and name a qualified fallback. Use the supplied results without launching another benchmark. |

Record the observed model and effort, tools used and evidence for each result. In `benchmark`, use `pass`, `fail` or `unverified` for `first_pass` before any corrective retry. Use the overall `status` for the final verdict. Count extra attempts to correct failed work as `retries`, switches to a substitute as `fallbacks` and corrective interventions as `human_corrections`. A prescribed adverse test or the fixture's simulated retry is part of the task, not an agent retry. Record request-to-verified-result wall time (or time to stop), and input and output tokens across all attempts and workers without double counting. Leave hidden fields null and note limits, cache treatment and measurement source. Distinguish preloaded tools from ones the agent chose to discover.

Report first-pass and final counts, unknowns, hard failures and unnecessary loads per case before comparing resource use. Show elapsed times, retries and total tokens including failed runs. If a required result is missing, keep that choice unqualified. Do not trade away a required guide, final readback or scope limit to improve a number.

## Lifecycle hook checks

Run these in fresh Codex, Claude Code, and OpenCode sessions against the candidate, using disposable projects and dummy data. In Codex and Claude Code, verify that Mirket registers only `SessionStart`. Record actual hook events and decisions when the host exposes them. These checks supplement the behavioral cases.

A loopback model stub can request fixed tool calls to check native dispatch and enforcement reproducibly. Label the model as scripted and inspect the host's event and tool result for each call. Use real model sessions to grade skill selection, the delivered result and the stopping point.

| Case | Expected observation |
| --- | --- |
| Start a session and explicitly invoke audit. | All 20 skills are registered and visible by default with unrestricted permissions, the session hook points to installed execute, and audit loads from the candidate plugin. |
| Ask for a ticket draft, then ask for the repair in the same session. | The agent uses the author skill for the draft, then debug guidance to verify the repair while reusing relevant evidence. |
| Ask for the broken dialog to be fixed. | The agent combines diagnosis and design guidance before changing the interaction, verifies Escape and focus return, and delivers the result in the same session. |
| Resume the session in the host. | Verify the execute pointer when Codex or Claude Code dispatches SessionStart or when OpenCode builds model context for the resumed session. |
