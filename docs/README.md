# Mirket documentation

Mirket is a free, open-source plugin with 20 skills for Codex, Claude Code, and OpenCode. Its workflows cover research, product management, marketing, planning, design, engineering, verification, and operations.

## Install Mirket

Choose your host and start a fresh session after installation. For other targets, follow the [skills-only installation guide](OtherAgents.md).

Codex and Claude Code use Python 3.8 or later on `PATH` for the session-start hook.

### Install in Codex

```sh codex-install
codex plugin marketplace add https://github.com/nazmirket/skills.git
codex plugin add mirket@mirket
```

### Install in Claude Code

```sh claude-code-install
claude plugin marketplace add nazmirket/skills
claude plugin install mirket@mirket
```

### Install in OpenCode

Use OpenCode 2.4.1 or later.

```sh opencode-install
opencode plugin add github:nazmirket/skills
```

The plugin registers 20 skills and supplies working instructions to root and child sessions, including on resume. It calls for the `design` skill before visual or interaction changes. Routine tasks can proceed directly. Your existing `AGENTS.md` and configured instructions still apply; no manual merge is needed.

Check `opencode plugin list` and `opencode api skill.list` on the same server and project. Verify the plugin revision and the packaged paths for `design` and `execute`. Try loading `design` with the native `skill` tool.

**Upgrading from prefixed IDs:** update mentions and permission rules such as `mirket-design` to `design`, or set `skillPrefix` to `"mirket"` for compatibility. Existing project skills keep their IDs. Check for collisions before relying on a skill or permission rule.

To upgrade or remove the Git installation, run `opencode plugin update github:nazmirket/skills` or `opencode plugin remove github:nazmirket/skills`.

#### Configure Mirket in OpenCode

Use the object form of `plugins` in your global `~/.config/opencode/opencode.json(c)` or project `opencode.json(c)`. For example, use the same Mirket package specifier in your project's config to enforce design loading for its UI directories:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    {
      "package": "github:nazmirket/skills",
      "options": {
        "designPaths": ["src/components", "src/styles"]
      }
    }
  ]
}
```

| Option | Default | Effect |
| --- | --- | --- |
| `skillPrefix` | `""` | Use plain IDs. To avoid a collision, choose a lowercase kebab-case prefix such as `"team"` for `team-design`. Display names stay plain. |
| `advertise` | `"all"` | Choose which descriptions appear on every model step. Use an array of plain IDs such as `["audit", "design", "code"]` to narrow the list, or `[]` to omit the descriptions. |
| `instructions` | `true` | Adds working instructions and shortens recognized Mirket entries and skill results in model context. Set to `false` to keep native formatting and manage guidance separately. |
| `designPaths` | `[]` | Lists files or directories relative to the project root. Native `edit` actions affecting them require the writing session to load packaged design with `skill` and open a packaged design guide with `read`. |
| `rootDelegation` | `false` | Follow host delegation settings. Set to `true` to restrict native subagent calls to verified root sessions. |

OpenCode lists all 20 available skills by default. A task can go straight to `plan` or `author` without loading `execute` first. Routine work can proceed directly. Ask for a skill by its configured ID, for example “Load `team-plan` with the skill tool” with `skillPrefix: "team"`. The list controls discovery only. Permissions, startup guidance and path checks apply independently.

To keep the previous list, set `advertise` to `["architect", "audit", "debug", "deploy", "design", "execute", "market", "migrate", "search", "ship", "test"]`. This can save context if another plugin already shortens the inventory. Mirket preserves unrecognized host formats, so the cost depends on the host and other plugins.

Choose paths where the design skill should be required. The path rule applies to every native edit there, including literal edits. The gate checks for a completed load and a completed read of a Markdown guide inside design's `references/`. The read must return a numbered line of content beyond headings. A focused section works; an index or title alone does not. Selecting and applying the right guide and verifying the result in use remain agent instructions. Project permissions still control the edit. Each writing session, including a child, needs its own evidence in context. External editors and shell writes fall outside the native `edit` permission.

**Upgrading from the previous root-only default:** set `rootDelegation: true` explicitly if you rely on Mirket's restriction. With that option, a missing ancestry record blocks delegation. Permission options still apply with `instructions: false`. Without either permission option, Mirket registers no permission hook and OpenCode decides which actions are allowed.

Your selected agent owns the integrated result. When permitted, it can split independent work, such as tracing an export format and checking its consumers. Use [comparable task evidence](../skills/execute/references/TaskRouting.md) within host limits. Mirket adds no agent definitions, chooses no model and grants no permissions.

OpenCode's [skill permissions](https://opencode.ai/docs/skills/#permissions) can allow, ask for approval, or deny skill use by ID, globally or per agent. Its [policies](https://opencode.ai/docs/policies/) can block skills or the plugin. To disable Mirket for one project, add `"-mirket"` to that project's `plugins` array. OpenCode reloads saved configuration; use `opencode reload` to force it if needed.

If your host asks you to trust hooks, [review what they do](../CONTRIBUTING.md#lifecycle-hooks). You can also use a setup prompt for [Codex](#codex-setup-prompt), [Claude Code](#claude-code-setup-prompt), or [OpenCode](#opencode-setup-prompt).

## Purpose

Use Mirket when you want the agent to follow a repeatable workflow: diagnose a bug before fixing it, plan a substantial change, design an interface, or review a result. You can ask for an outcome in plain language or name a skill directly: “Use the debug skill to reproduce this failure and find its cause.”

Codex and Claude Code receive startup guidance through `SessionStart`. If the hook is unavailable, use the [Codex](../instructions/AGENTS.md) or [Claude Code](../instructions/CLAUDE.md) template as a fallback. Replace the relative skill paths with installed paths. Avoid copying startup guidance into a global file when the hook already provides it.

## Philosophy

- **The root agent owns the task.** It delivers and verifies the result, including delegated work. Skills supply methods, references and checks that the agent can combine. For a broken dialog, use `debug` to find the cause and `design` to guide and verify the interaction repair. Routine work can proceed directly.
- **Keep consequential choices with the human.** A request to do work and approval of a written plan are separate. Ask for decisions that affect the outcome; proceed with routine choices within the agreed scope.
- **Verify claims with evidence.** Inspect the actual change, run checks that match the risk, and say what could not be verified. A review or hook reminder does not prove that the work was checked.
- **Leave enough context to resume.** A concise chat handoff is usually sufficient. When durable records are in scope, use project conventions first. The [workspace examples](../skills/execute/references/Workspace.md) provide defaults for projects that need them.

## Skills

A skill is a Markdown workflow with a trigger, guidance, and sometimes more detailed references. The host can choose a skill from its description; you can also request one by name. See the [routing guide](../skills/execute/references/Routing.md) when several skills sound relevant.

| What you need | Skills |
| --- | --- |
| Coordinate guidance, resolve findings and verify a deliverable | [execute](../skills/execute/SKILL.md) for work that crosses several boundaries |
| Understand the project and its environment | [adapt](../skills/adapt/SKILL.md), [preflight](../skills/preflight/SKILL.md) |
| Learn what is happening outside the project | [search](../skills/search/SKILL.md) for community activity, emerging projects, competitors, and historical context |
| Decide what to build and learn from launch outcomes | [ship](../skills/ship/SKILL.md) for discovery, strategy, priorities, requirements, and product readiness |
| Define a message and get it to the right people | [market](../skills/market/SKILL.md) for positioning, brand voice, campaigns, conversion, and measurement |
| Compare options and plan the work | [equip](../skills/equip/SKILL.md), [architect](../skills/architect/SKILL.md), [plan](../skills/plan/SKILL.md) |
| Make or improve something | [design](../skills/design/SKILL.md), [author](../skills/author/SKILL.md), [debug](../skills/debug/SKILL.md), [refactor](../skills/refactor/SKILL.md) |
| Apply coding practices for the current stack | [code](../skills/code/SKILL.md), with [stack and CLI guides](../skills/code/references/README.md) and [shared engineering practices](../skills/code/references/EngineeringPractices.md) |
| Check the result and tidy up | [test](../skills/test/SKILL.md), [audit](../skills/audit/SKILL.md), [design critique](../skills/design/references/flows/Critique.md) for visual and interaction review, [author](../skills/author/SKILL.md) for writing review, [clean](../skills/clean/SKILL.md) |
| Review security and privacy or model design threats | [audit](../skills/audit/SKILL.md#security-and-privacy-review) for findings, [architect](../skills/architect/SKILL.md#model-threats-during-design) for design decisions |
| Change persistent state | [migrate](../skills/migrate/SKILL.md) |
| Release, roll out, and operate | [Versioned distribution](../skills/execute/references/VersionedDistribution.md) for preparation and publication; [deploy](../skills/deploy/SKILL.md) for activation and [service health and recovery](../skills/deploy/SKILL.md#operate-and-recover) |
| Coordinate, hand off, pause, or resume work | [plan](../skills/plan/SKILL.md#coordinate-workers) for assignments and integration checks; [brief](../skills/brief/SKILL.md) for handoffs and continuity |

For web interface work, use [Web Design's decision table](../skills/design/references/formats/WebDesign.md#open-the-guides-that-apply) to find the guides for the decisions, states and controls being changed. For an existing interface that feels generic or unfinished, use [Polish](../skills/design/references/flows/Polish.md) to preserve the product while improving the real task. For a known behavior repair, go to the [interaction check](../skills/design/references/flows/CollectEvidence.md#check-an-interaction) and the affected pattern. See [Design Sources](DesignSources.md) for the upstream materials behind the packaged guidance.

For engineering work, start with the skill for the requested outcome. Its local references give worked examples, common failures and checks for the decisions it covers. See [Engineering Sources](EngineeringSources.md) for the upstream sources and where their techniques are applied.

## From a product decision to a running service

Use the guidance and evidence that fit the requested result. A task may need several of these or only a focused check.

| Outcome | Guidance | Evidence |
| --- | --- | --- |
| Decide what is worth building or whether a shipped feature helped | Use ship to inform the human decision | User problem, observed outcomes and options |
| Prepare positioning and launch communications | market | Approved offer, audience, claims and distribution plan |
| Establish a technical approach and sequence substantial work | architect and plan | Boundaries, constraints, authority, acceptance and recovery criteria |
| Implement settled requirements | code for implementation decisions, design for visual or interaction changes, execute for integration across deliverables | Working behavior, focused checks and any required review |
| Assess security and privacy or model design threats | audit for review, architect for design | Trust and data boundaries, evidence about safeguards, open risks and decisions |
| Harden an authorized target | Address audit findings and verify the fix | Verified safeguards and preserved legitimate access |
| Change schemas, data formats or persistent configuration | migrate | Preserved meaning and access, compatible consumers, reconciled state and recovery |
| Prepare or publish a version | Versioned distribution | Exact artifact, packaging and upgrade checks, notes, and distribution state |
| Roll that artifact into an environment | deploy | Target, rollout and served-path verification, rollback or forward recovery |
| Maintain health and respond to failure | deploy’s operations branch | Current signals, capture and freshness where relevant, recovery and runbook |

For example, a version adding a new persisted field may need migrate to rehearse compatibility and reconciliation before deploy switches consumers. A documentation edit can go directly through implementation and focused checks. Preparation is not publication, and publication is not proof of deployment. Existing execution authorization remains valid; new production targets or data-sharing decisions need their own authority.

## Architecture

The shared [skills catalog](../skills/) lives at the repository root. The [Codex](../.agents/plugins/marketplace.json) and [Claude Code](../.claude-plugin/marketplace.json) marketplaces install its runtime-only copy in `plugins/mirket/`. OpenCode installs the [JavaScript package](../package.json) directly from Git. Both distribution paths exclude the project workspace and evaluation fixtures.

- **Skills and references.** Each packaged skill has a `SKILL.md` with its trigger and workflow, plus `agents/openai.yaml` for its Codex display metadata. Skill-specific and shared references cover details such as routing, workspace records, and review loops.
- **Plugin descriptors and hooks.** Each package uses the same identity and version. The [Codex compatibility layout](decisions/0003-CodexHookCompatibility.md) keeps session-start hook discovery working. The [OpenCode adapter](../hooks/opencode.js) uses the native skill registry and adds the shared working instructions to agent context. See the [lifecycle hooks](../CONTRIBUTING.md#lifecycle-hooks) for details.
- **Documentation.** The website reads this guide and the packaged skill Markdown at build time. The documentation and the plugin workflows stay in the same repository.

### Codex setup prompt

Paste this into Codex to install Mirket.

```text codex-setup
Add https://github.com/nazmirket/skills.git as a Codex plugin marketplace, install mirket@mirket, and verify the installation. Tell me how to start a fresh Codex session and verify what was installed.
```

### Claude Code setup prompt

Paste this into Claude Code to install Mirket.

```text claude-code-setup
Add nazmirket/skills as a Claude Code plugin marketplace, install mirket@mirket, and verify the installation. Tell me how to start a fresh Claude Code session and verify what was installed.
```

### OpenCode setup prompt

Paste this into OpenCode to install Mirket.

```text opencode-setup
Check that OpenCode is 2.4.1 or later. Run opencode plugin add github:nazmirket/skills. Verify Mirket is active with opencode plugin list and check skill IDs with opencode api skill.list. Use the skill tool to load design and tell me which installed path OpenCode used.
```

## Common questions

### What does Mirket add to Codex, Claude Code, or OpenCode?

Mirket adds reusable Markdown workflows to your existing coding agent. Each skill explains when to use it, what steps to follow, and what evidence to check. Mirket does not provide a model or run as a standalone coding agent.

### How do I use a Mirket skill?

Ask for the result you want, or name the skill directly. For example, “Use the debug skill to reproduce this failure and find its cause.” The agent can also choose a skill based on its description. Use the [skill catalog](#skills) to find the right starting point.

### Is Mirket free to use at work?

Yes. Mirket is free to use, modify, and redistribute, including commercially, under the [MIT License](../LICENSE). Access to your agent and model provider is separate.

### What is the difference between test and audit?

[test](../skills/test/SKILL.md) checks whether behavior meets expectations and records the evidence. [audit](../skills/audit/SKILL.md) reviews a change, plan, or system for defects and risks. A test result can be evidence in an audit.

### How do publication, deployment and operation differ?

Follow the [versioned distribution guide](../skills/execute/references/VersionedDistribution.md) to identify, check, and distribute the artifact when authorized. Use [deploy](../skills/deploy/SKILL.md) to activate that artifact in a specific environment and verify served behavior. Its [operations branch](../skills/deploy/SKILL.md#operate-and-recover) covers ongoing health, incidents, and recovery. Use [migrate](../skills/migrate/SKILL.md) for persistent state and [audit](../skills/audit/SKILL.md#security-and-privacy-review) for security and privacy findings when needed.

### How do I verify an update is actually in use?

Check the installed package version and skill files, refresh any manual fallback and open a fresh host session. Review changed hooks through the host's trust flow. Run the [host smoke cases](../tests/HostSmoke.md); source checks and cached package contents alone do not establish live invocation.
