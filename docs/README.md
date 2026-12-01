# Mirket documentation

Mirket is a free, open-source plugin with 20 skills for Codex, Claude Code, and OpenCode. Its workflows cover research, product management, marketing, planning, design, engineering, verification, and operations.

## Install Mirket

Choose your host and start a fresh session after installation. For other targets, follow the [skills-only installation guide](OtherAgents.md).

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

Use OpenCode 2.4.1 or later. The default commit guard needs Python 3.8 or later on the OpenCode server's `PATH`.

```sh opencode-install
opencode plugin add github:nazmirket/skills
```

The plugin registers all 20 skills, adds Mirket's working instructions to agent requests (including resumed sessions), and checks agent-issued Git commits before running them. Your existing `AGENTS.md` and configured instructions still apply; no manual merge is needed.

Verify with `opencode plugin list` and `opencode api skill.list` against the same server. Allow up to 30 seconds for a fresh install to show `mirket`, its source and revision, and the packaged skill paths. Load `@adapt` to exercise discovery. Existing skills keep their IDs on a collision; Mirket adds `mirket-` until its ID is free. Use the ID shown by the registry when invoking a skill or setting permissions. To upgrade or remove the Git installation, run `opencode plugin update github:nazmirket/skills` or `opencode plugin remove github:nazmirket/skills`.

#### Configure Mirket in OpenCode

Use the object form of `plugins` in your global `~/.config/opencode/opencode.json(c)` or project `opencode.json(c)`. Replace the Mirket string entry with this object and keep your other entries:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    {
      "package": "github:nazmirket/skills",
      "options": {
        "skillPrefix": "mirket",
        "instructions": true,
        "commitGuard": true
      }
    }
  ]
}
```

| Option | Default | Effect |
| --- | --- | --- |
| `skillPrefix` | `""` | Adds a lowercase kebab-case prefix to Mirket's skill IDs, e.g. `mirket-adapt`. Use a unique prefix for stable IDs across projects. |
| `instructions` | `true` | Adds the packaged working instructions and the current Execute ID. Set to `false` if you manage Mirket guidance separately. |
| `commitGuard` | `true` | Runs the shared guard for OpenCode's agent `shell` tool. Set to `false` to leave that tool under OpenCode's normal rules alone. |
| `rootDelegation` | `true` | Reserves native subagent calls for the root session. Set to `false` to use OpenCode's delegation behavior alone. |

Your selected agent owns the task. It handles simple or tightly coupled changes itself. When splitting the work clearly saves time or effort, it can assign native subagents without a separate request. For example, while one child investigates an export format, another can trace its consumers. If the investigation changes an assumption about the format, the root sends the update to the second child and checks the result against the new information.

Each child reports only to the root. The root matches capability to the assignment: strong reasoning for creative or judgment-heavy work, lighter settings for mechanical work with reliable checks. OpenCode 2.4.2 reserves explicit model or variant overrides for a user-requested model or variant. Otherwise the root chooses among existing workers with their configured or inherited settings, or keeps work it cannot delegate at the required quality.

The root checks each deliverable, follows up in the same child session for corrections, and verifies the integrated outcome. A finished OpenCode child goes idle; verification retires the assignment and preserves its session history. Mirket creates no agent definitions and grants no new permissions. Its root-only tool check still applies with `instructions: false`; a failed ancestry lookup blocks delegation without blocking ordinary work.

OpenCode's [skill permissions](https://opencode.ai/docs/skills/#permissions) can allow, ask for approval, or deny skill use by ID, globally or per agent. Its [policies](https://opencode.ai/docs/policies/) can block skills or the plugin. To disable Mirket for one project, add `"-mirket"` to that project's `plugins` array. OpenCode reloads saved configuration; use `opencode reload` to force it if needed.

If your host asks you to trust hooks, [review what they do](../CONTRIBUTING.md#lifecycle-hooks). You can also use a setup prompt for [Codex](#codex-setup-prompt), [Claude Code](#claude-code-setup-prompt), or [OpenCode](#opencode-setup-prompt).

## Purpose

Use Mirket when you want the agent to follow a repeatable workflow: diagnose a bug before fixing it, plan a substantial change, design an interface, or review a result. You can ask for an outcome in plain language or name a skill directly: “Use Mirket Debug to reproduce this failure and find its cause.”

Use the plugin one request at a time. The [Codex](../instructions/AGENTS.md) and [Claude Code](../instructions/CLAUDE.md) instructions are optional if you want Mirket to guide work by default.

## Philosophy

- **Choose guidance for the job.** Pick one skill to own the result and follow the linked procedure for the work at hand. Add support for a distinct question or check. A small task can stay small.
- **Keep consequential choices with the human.** A request to do work and approval of a written plan are separate. Ask for decisions that affect the outcome; proceed with routine choices within the agreed scope.
- **Verify claims with evidence.** Inspect the actual change, run checks that match the risk, and say what could not be verified. A review or hook reminder does not prove that the work was checked.
- **Leave enough context to resume.** Keep substantial plans and handoffs in the project's [workspace records](../skills/execute/references/Workspace.md). Record settled architectural decisions in the repository's ADR location, using `.work/decisions/` when the project has none. Keep agent-generated temporary artifacts in `.work/temp/<task>/`. Keep the response focused on what happened and what comes next.

## Skills

A skill is a Markdown workflow with a trigger, guidance, and sometimes more detailed references. The host can choose a skill from its description; you can also request one by name. See the [routing guide](../skills/execute/references/Routing.md) when several skills sound relevant.

| What you need | Skills |
| --- | --- |
| Solve the assigned problem directly and report what matters | [Execute](../skills/execute/SKILL.md), the default across Mirket workflows |
| Understand the project and its environment | [Adapt](../skills/adapt/SKILL.md), [Preflight](../skills/preflight/SKILL.md) |
| Learn what is happening outside the project | [Search](../skills/search/SKILL.md) for community activity, emerging projects, competitors, and historical context |
| Decide what to build and learn from launch outcomes | [Ship](../skills/ship/SKILL.md) for discovery, strategy, priorities, requirements, and product readiness |
| Define a message and get it to the right people | [Market](../skills/market/SKILL.md) for positioning, brand voice, campaigns, conversion, and measurement |
| Compare options and plan the work | [Equip](../skills/equip/SKILL.md), [Architect](../skills/architect/SKILL.md), [Plan](../skills/plan/SKILL.md) |
| Make or improve something | [Design](../skills/design/SKILL.md), [Author](../skills/author/SKILL.md), [Debug](../skills/debug/SKILL.md), [Refactor](../skills/refactor/SKILL.md) |
| Apply coding practices for the current stack | [Code](../skills/code/SKILL.md), with [stack and CLI guides](../skills/code/references/README.md) and [shared engineering practices](../skills/code/references/EngineeringPractices.md) |
| Check the result and tidy up | [Test](../skills/test/SKILL.md), [Audit](../skills/audit/SKILL.md), [Design critique](../skills/design/references/flows/Critique.md) for visual and interaction review, [Author](../skills/author/SKILL.md) for writing review, [Clean](../skills/clean/SKILL.md) |
| Review security and privacy or model design threats | [Audit](../skills/audit/SKILL.md#security-and-privacy-review) for findings, [Architect](../skills/architect/SKILL.md#model-threats-during-design) for design decisions |
| Change persistent state | [Migrate](../skills/migrate/SKILL.md) |
| Release, roll out, and operate | The task owner prepares and publishes; [Deploy](../skills/deploy/SKILL.md) activates and handles [service health and recovery](../skills/deploy/SKILL.md#operate-and-recover) |
| Coordinate, hand off, pause, or resume work | [Plan](../skills/plan/SKILL.md#coordinate-workers) assigns separable plan work to direct workers and verifies the integrated result. [Brief](../skills/brief/SKILL.md) owns handoffs and continuity |

## From a product decision to a running service

Choose the owner by the requested result. These responsibilities can overlap in a project without becoming mandatory steps for every task.

| Outcome | Owner | Evidence at the handoff |
| --- | --- | --- |
| Decide what is worth building or whether a shipped feature helped | The human, supported by Ship | User problem, observed outcomes and options |
| Prepare positioning and launch communications | Market | Approved offer, audience, claims and distribution plan |
| Establish a technical approach and sequence substantial work | Architect and Plan | Boundaries, constraints, authority, acceptance and recovery criteria |
| Implement settled requirements with no specialist owner | Execute, applying Code’s engineering practices to software changes | Working behavior, focused checks and any required review |
| Assess security and privacy or model design threats | Audit for review, Architect for design | Trust and data boundaries, evidence about safeguards, open risks and decisions |
| Harden an authorized target | The implementer | Verified safeguards and preserved legitimate access |
| Change schemas, data formats or persistent configuration | Migrate | Preserved meaning and access, compatible consumers, reconciled state and recovery |
| Prepare or publish a version | The task owner | Exact artifact, packaging and upgrade checks, notes, and distribution state |
| Roll that artifact into an environment | Deploy | Target, rollout and served-path verification, rollback or forward recovery |
| Maintain health and respond to failure | Deploy’s operations branch | Current signals, capture and freshness where relevant, recovery and runbook |

For example, a version adding a new persisted field may need Migrate to rehearse compatibility and reconciliation before Deploy switches consumers. A documentation edit can go directly through implementation and focused checks. Preparation is not publication, and publication is not proof of deployment. Existing execution authorization remains valid; new production targets or data-sharing decisions need their own authority.

## Architecture

The shared [skills catalog](../skills/) lives at the repository root. The [Codex](../.agents/plugins/marketplace.json) and [Claude Code](../.claude-plugin/marketplace.json) marketplaces install its runtime-only copy in `plugins/mirket/`. OpenCode installs the [JavaScript package](../package.json) directly from Git. Both distribution paths exclude the project workspace and evaluation fixtures.

- **Skills and references.** Each packaged skill has a `SKILL.md` with its trigger and workflow, plus `agents/openai.yaml` for its Codex display metadata. Skill-specific and shared references cover details such as routing, workspace records, and review loops.
- **Plugin descriptors and hooks.** Each package uses the same identity and version. The [Codex compatibility layout](decisions/0003-CodexHookCompatibility.md) keeps hook discovery working. The [OpenCode adapter](../hooks/opencode.js) uses the native skill registry, injects the shared working instructions into agent context, and runs the shared Git commit guard for OpenCode's `shell` tool. See the [lifecycle hooks](../CONTRIBUTING.md#lifecycle-hooks) for details.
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
Check that OpenCode is 2.4.1 or later and Python 3.8 or later is available. Run opencode plugin add github:nazmirket/skills. Verify Mirket is active with opencode plugin list and check skill IDs with opencode api skill.list. Load the packaged adapt skill and tell me which ID and path OpenCode used.
```

## Common questions

### What does Mirket add to Codex, Claude Code, or OpenCode?

Mirket adds reusable Markdown workflows to your existing coding agent. Each skill explains when to use it, what steps to follow, and what evidence to check. Mirket does not provide a model or run as a standalone coding agent.

### How do I use a Mirket skill?

Ask for the result you want, or name the skill directly. For example, “Use Mirket Debug to reproduce this failure and find its cause.” The agent can also choose a skill based on its description. Use the [skill catalog](#skills) to find the right starting point.

### Is Mirket free to use at work?

Yes. Mirket is free to use, modify, and redistribute, including commercially, under the [MIT License](../LICENSE). Access to your agent and model provider is separate.

### What is the difference between Test and Audit?

[Test](../skills/test/SKILL.md) checks whether behavior meets expectations and records the evidence. [Audit](../skills/audit/SKILL.md) reviews a change, plan, or system for defects and risks. A test result can be evidence in an audit.

### How do publication, deployment and operation differ?

The task owner follows the [versioned distribution guide](../skills/execute/references/VersionedDistribution.md) to identify, check, and distribute the artifact when authorized. [Deploy](../skills/deploy/SKILL.md) activates that artifact in a specific environment and verifies the served behavior. Its [operations branch](../skills/deploy/SKILL.md#operate-and-recover) covers ongoing health, incidents, and recovery. [Migrate](../skills/migrate/SKILL.md) handles persistent state. [Audit](../skills/audit/SKILL.md#security-and-privacy-review) supplies security and privacy findings when needed.

### How do I verify an update is actually in use?

Check the installed package version and skill files, merge the matching optional global instructions without replacing unrelated guidance, and open a fresh host session. Review changed hooks through the host's trust flow. Run the [host smoke cases](../tests/HostSmoke.md); source checks and cached package contents alone do not establish live invocation.
