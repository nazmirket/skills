# Verify environment readiness

Use before setup or when a nominally available capability does not work. The target is where the next step runs: a specific checkout, container, runner, service or host session.

| Question | Strong evidence | Common false pass |
| --- | --- | --- |
| Which checkout and inputs will run? | Worktree root, revision and relevant local changes; resolved config and lockfile for the affected package. | A branch name matches, but the test server runs elsewhere. |
| Which runtime and tool does it actually invoke? | The executable or package and version resolved inside the target job, with the project configuration that selects it. | The host terminal has the tool, or a config file lists a version the runner never loads. |
| Does access work for the needed operation? | A scoped, authorized capability probe on representative test data with the intended identity. | A socket opens or the account can sign in; the needed API, artifact or browser action still fails. |
| Will setup preserve the baseline? | A known project command, expected inputs and side effects, and a focused baseline from the same environment or a comparable one with limits noted. | A fresh checkout is assumed clean; an unreviewed install script changes the lockfile or uses the wrong registry. |

1. Start with the failed command or missing operation. Inspect effective settings from the process that owns it. When Git isolation matters, `git worktree list --porcelain` and `git status --short --branch` identify registered paths and local changes without altering them. Reuse suitable isolation; use the host's supported worktree tooling when a separate workspace is needed and authorized.
2. Use a narrow, non-mutating probe where possible. Pin a specific expected observation, a time limit and failure boundary. A browser launch probes the runtime; navigate to the project fixture to establish access; run the input sequence to establish behavior. A readiness probe must not silently submit real data, sync an account, or change configuration.
3. Repair only the missing prerequisite under existing authority. Check the project's documented setup and version constraints before running installation; verify resolved versions afterward. If the required capability cannot be set up, state which acceptance check remains open and what an approved alternative would need to demonstrate. Follow [Test](../../test/SKILL.md) when running the acceptance check itself.

**Worked example.** Browser tests in CI exit before navigation. The laptop has Chromium, but the CI runner uses a locked Playwright version that expects its own browser executable. Verify the runner's resolved package and browser cache or image, then launch that browser and open a known local fixture. An available host browser can establish the keyboard sequence if it exercises the same build and starting state, and the criterion does not depend on the runner or browser engine. Leave the runner gate open and record which evidence belongs to which environment.
