# Contributing to Mirket

Edit the shared catalog in `skills/` and the host manifests and hooks at the repository root. Codex and Claude Code install the generated `plugins/mirket/` directory. OpenCode uses the [npm package allowlist](package.json) and its [server entry point](hooks/opencode.js). The [marketplace decision](docs/decisions/0006-MarketplacePackage.md) explains why local installs also need a separate package directory.

After changing runtime sources, run `python3 scripts/sync_marketplace.py` and include the updated package in the change. `--check` verifies the inventory and file contents without writing. If a resource moves or is retired, review and remove its obsolete generated copy before syncing. Edit the shared startup instructions in [AGENTS.md](instructions/AGENTS.md); the same command generates the optional [CLAUDE.md](instructions/CLAUDE.md) template. Keep local work records in the ignored `.work/` directory; publish architecture decisions under `docs/decisions/`.

## Skills

Extend the guidance that answers the question. Use the lowercase directory name for the skill ID, heading, display name and routing label. Each skill has a clear trigger in `skills/<name>/SKILL.md`, and Codex display metadata in `agents/openai.yaml`. If applicability changes, update the [routing guide](skills/execute/references/Routing.md) and related references. Start each routing row's guidance column with a link to a relevant skill.

The [other-agent guide](docs/OtherAgents.md) uses `npx skills add`, which copies individual skill directories. Keep skill links within the catalog and shared skill references in [execute](skills/execute/references/Routing.md). Root reference redirects preserve old repository links and are omitted from install packages. Keep the [catalog license](skills/execute/LICENSE) and [standalone design license](skills/design/LICENSE) identical to the [root license](LICENSE).

Write original guidance from project requirements, research and observed behavior. Package procedures that say when a pattern fits, what fails, and how to verify the result. Link core procedures directly from their skill entry points and use indexes for formats or tools chosen as needed. All links in skill guidance must resolve inside the catalog. Markdown under a skill's `references/` is packaged recursively; keep drafts and raw evidence in `.work/`. The design skill can also install on its own, so keep its references, fixtures and capture helper inside its folder. Record upstream research and what it informed in [Design Sources](docs/DesignSources.md) or [Engineering Sources](docs/EngineeringSources.md). Check version-sensitive advice against the installed stack or primary sources during authoring. Preserve applicable license notices. The root license is included in the plugin package.

### Review a skill

Try a request that needs the skill and a similar one that should go elsewhere or be answered directly. Can the description distinguish them? Follow the shortest route from the skill to the decision. Keep each guide within two links of its own entry point, including shared methods in `execute`. Preserve direct links from `execute` for installations using the earlier, narrower OpenCode list.

Check a difficult case against the actual instructions. Identify the observation that changes the decision, a plausible mistake and a way to verify the result. Add a worked example when it teaches that distinction. Keep specialist detail in the guide. If a behavioral case requires a judgment the instructions never explain, reconcile the expectation and the procedure before treating it as a regression.

## Markdown filenames

Use PascalCase for ordinary Markdown files, such as `ReviewLoop.md`. Keep the numeric prefix on numbered records, such as `0006-MarketplacePackage.md`. Preserve conventional names such as `README.md`, `CONTRIBUTING.md`, `SKILL.md`, `AGENTS.md`, and `CLAUDE.md`. Skill directory names and site routes stay lowercase.

## Checks

```sh
python3 -B -m unittest discover -s tests
```

These tests cover hook logic and package wiring. Run `node --test tests/opencode.test.mjs` for the OpenCode adapter contract. With OpenCode 2.7 installed, run `python3 -B tests/opencode_smoke.py` for [scripted host checks](tests/HostSmoke.md#scripted-opencode-check). Use the [host smoke guide](tests/HostSmoke.md) for installed skill discovery, hook activation, and representative routing. Report host checks separately from the local test results.

For changes to design’s capture helper, run `node --test tests/design_capture.cjs` with an available Playwright and its Chromium browser. It checks full document coverage, horizontal overflow, quirks-mode viewport sizing and rejection of cropped or low-density evidence.

For changes to the design polish evals, run `node --test tests/design_polish.cjs` with the same browser setup. It checks that the [polish fixtures](tests/HostSmoke.md#evaluate-interface-polish) reproduce their starting conditions; assess agent runs using the rubric separately.

Package checks include exact-case paths and heading anchors, reachability of reference guides and design’s capture helper and data fixture from skill entry points, routing labels, catalog/display metadata, host manifest identity, the packaged license and identical optional global instructions. Use the behavioral fixtures to record which guidance the agent applied, permitted writes, stopping behavior and reused evidence. A fixture prepared with unverified results is not a passing evaluation. For blind routing, use unpublished evaluator-owned cases, keep results in an evaluator-only directory and report explicit invocation separately.

In `website/`, run `npm run docs:diagrams` when the diagram data or generator changes. Run `npm run build` and `npm run seo:check` when an export input changes, including site code, public docs rendered on the site, skill entry points or display metadata. Inspect changed pages at desktop and narrow mobile widths using the [capture standard](skills/design/references/tools/Screenshot.md). A reference guide linked to GitHub is not a website build input. Update source Markdown rather than copying skill prose into the website.

## Release and installation checks

Use the Codex compatibility manifest without a root `plugin.json`. A controlled comparison in Codex CLI 0.167.0 found that the portable root manifest suppressed hook discovery, even with a compatibility manifest alongside it. See the [packaging decision](docs/decisions/0003-CodexHookCompatibility.md). Verify discovery and execution for the current package separately.

Keep all three plugin versions and descriptions aligned. Verify the exact candidate package, all referenced files and supported installation/upgrade behavior. Compare the active package with the candidate. Check any manual startup fallback separately; avoid duplicating an active hook or replacing unrelated user guidance. Use the host's supported reload/install command; never patch a version cache in place or bypass hook trust. Open a fresh session and record the host version, source revision, installed version and results using the smoke guide.

Use the [versioned distribution guide](skills/execute/references/VersionedDistribution.md) to prepare release notes, artifact identity, compatibility and recovery instructions. Public distribution and website activation require their authorized scope; [deploy](skills/deploy/SKILL.md) verifies the served version separately. Keep candidate checks distinct from publication and installation results.

## Lifecycle hooks

Codex and Claude Code use a `SessionStart` hook to inject the [shared working instructions](instructions/AGENTS.md) with installed paths for [execute](skills/execute/SKILL.md) and [design](skills/design/SKILL.md). The hook runs with Python 3.8 or later on the host's `PATH`.

OpenCode adds the [packaged working instructions](instructions/AGENTS.md) with configured execute and design IDs to root and child sessions, including on resume. See the [OpenCode plugin options](docs/README.md#configure-mirket-in-opencode).

Review hook trust through the host when requested. A hook appearing in the list does not prove that it ran; verify the startup guidance in a fresh session. See the [Codex hook documentation](https://learn.chatgpt.com/docs/hooks) and [Claude Code hook reference](https://code.claude.com/docs/en/hooks).
