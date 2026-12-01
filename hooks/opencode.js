import { execFile } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const instructionsPath = fileURLToPath(new URL("../instructions/AGENTS.md", import.meta.url));
const cleanupPath = fileURLToPath(new URL("./cleanup.py", import.meta.url));
// Exact commands only. Shell syntax, wrappers and other inputs stay with the shared guard.
const ordinaryReads = new Set(["pwd", "ls", "git status", "git status --short", "git status --short --branch"]);

function readOptions({ skillPrefix = "", instructions = true, commitGuard = true, rootDelegation = true } = {}) {
  if (typeof skillPrefix !== "string" || (skillPrefix !== "" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillPrefix))) {
    throw new Error("Mirket option skillPrefix must be empty or lowercase kebab-case.");
  }
  if ([instructions, commitGuard, rootDelegation].some((option) => typeof option !== "boolean")) {
    throw new Error("Mirket options instructions, commitGuard and rootDelegation must be booleans.");
  }
  return { skillPrefix, instructions, commitGuard, rootDelegation };
}

async function sessionRole(session, sessionID) {
  try {
    const info = await session.get({ sessionID });
    if (sessionID && info?.id === sessionID) return info.parentID ? "child" : "root";
  } catch {
    // Missing lineage blocks delegation only; other work can continue.
  }
  return "unknown";
}

const delegationGuidance = {
  root: [
    "You own the user's task and the final answer. Do simple or tightly coupled work directly. Reassess as the task changes. Within host permissions, use the native subagent tool without waiting to be asked when splitting work clearly saves time or effort, including the cost of coordination and verification.",
    "Give each child a purpose, scope, allowed actions and acceptance check. Run independent assignments concurrently when useful. Match model and effort to quality: use strong reasoning for creative or judgment-heavy work and lighter settings for mechanical work with reliable checks. When the host does not permit an override, choose a capable existing worker or keep the work yourself.",
    "Coordinate all children yourself. Relay changed facts or interfaces to affected children, and follow up in the same session for corrections. Verify each deliverable before retiring its assignment. Verify the integrated outcome before answering the user.",
  ].join("\n"),
  child: "You are a subagent working for the parent session. Complete only your assigned work. Report results, evidence, blockers and changes that affect other work only to the parent. Never contact peers or delegate. After reporting, stop and await any correction from the parent. Your assignment ends once the parent verifies it.",
  unknown: "Session ancestry could not be verified. Continue the work in this session without delegating.",
};

function loadSkills() {
  return readdirSync(skillsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: id }) => {
      const path = join(skillsDirectory, id, "SKILL.md");
      const source = readFileSync(path, "utf8");
      const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
      const name = header?.[1].match(/^name: ([a-z0-9-]+)\r?$/m)?.[1];
      const description = header?.[1].match(/^description: ("[^"\r\n]+")\r?$/m)?.[1];
      if (name !== id || !description) throw new Error(`Invalid Mirket skill metadata in ${path}`);
      return { id, name, description: JSON.parse(description), path, content: source.slice(header[0].length).trimStart(), autoinvoke: true };
    });
}

function checkCommit(command, signal) {
  const payload = { hook_event_name: "PreToolUse", tool_name: "Bash", tool_input: { command } };
  return new Promise((resolve, reject) => {
    const child = execFile("python3", ["-I", cleanupPath], { timeout: 5000, signal }, (error, stdout) => {
      if (error) {
        reject(signal?.aborted ? error : new Error("Mirket could not run cleanup.py. Check that Python 3.8 or later is available to OpenCode."));
        return;
      }
      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject(new Error("Mirket received invalid output from cleanup.py."));
      }
    });
    // The process callback reports spawn failures, including a closed stdin.
    child.stdin.on("error", () => {});
    child.stdin.end(JSON.stringify(payload));
  });
}

function guardShell(execute) {
  return async (input, context) => {
    if (ordinaryReads.has(input.command)) return execute(input, context);
    const { hookSpecificOutput, systemMessage } = await checkCommit(input.command, context.signal);
    if (hookSpecificOutput?.permissionDecision === "deny") {
      throw new Error(hookSpecificOutput.permissionDecisionReason);
    }

    const result = await execute(input, context);
    if (!systemMessage) return result;
    const content = typeof result.content === "string"
      ? [{ type: "text", text: result.content }]
      : (result.content ?? []);
    return { ...result, content: [...content, { type: "text", text: systemMessage }] };
  };
}

export default {
  id: "mirket",
  async setup(ctx) {
    const { event, skill, session, tool } = ctx;
    const options = readOptions(ctx.options);
    const { skillPrefix, instructions, commitGuard } = options;
    const executePath = join(skillsDirectory, "execute", "SKILL.md");
    const catalog = loadSkills();
    const catalogPaths = new Set(catalog.map((entry) => entry.path));
    let occupied = new Set();

    await skill.transform((editor) => {
      for (const entry of catalog) {
        let id = skillPrefix ? `${skillPrefix}-${entry.id}` : entry.id;
        let existing = editor.get(id);
        while (occupied.has(id) || (existing && existing.path !== entry.path)) {
          id = `mirket-${id}`;
          existing = editor.get(id);
        }
        if (!existing) editor.add(id === entry.id ? entry : { ...entry, id, name: id });
      }
    });

    if (instructions) {
      const guidance = readFileSync(instructionsPath, "utf8").trim()
        .replace("`skills/execute/SKILL.md`", "Execute skill");
      await session.hook("context", async (request) => {
        // Transforms can replay or be overridden; resolve against the current registry.
        const { data } = await skill.list();
        const execute = data.find((entry) => entry.path === executePath);
        const invocation = execute
          ? `In OpenCode, load Mirket Execute with the \`skill\` tool using ID \`${execute.id}\` when needed. Respect OpenCode's skill permissions and approval prompts.`
          : "Mirket Execute is unavailable in OpenCode's skill registry.";
        request.system.push({ type: "text", text: `${guidance}\n\n${invocation}` });
      });
    }

    if (commitGuard) {
      await tool.transform((editor) => {
        editor.update("shell", (shell) => {
          shell.execute = guardShell(shell.execute);
        });
      });
    }

    if (options.rootDelegation) {
      await session.hook("context", async (request) => {
        if (!instructions && !request.tools.subagent) return;
        const role = await sessionRole(session, request.sessionID);
        if (role !== "root") delete request.tools.subagent;
        if (instructions) request.system.push({ type: "text", text: delegationGuidance[role] });
      });
      await ctx.permission.hook("evaluate", async (check) => {
        if (check.action !== "subagent") return;
        const role = await sessionRole(session, check.sessionID);
        if (role !== "root") {
          check.effect = "deny";
          check.message = role === "child" ? "Only the root session can delegate. Report the remaining work to the parent." : delegationGuidance.unknown;
        }
      });
    }

    // OpenCode's configured skill sources run after external plugin transforms.
    // Reconcile against the completed registry, including later config reloads.
    const watcher = new AbortController();
    const watchSkills = async () => {
      let reloadPending = false;
      for await (const _ of event.subscribe({ types: ["skill.updated"], signal: watcher.signal })) {
        try {
          const { data } = await skill.list();
          if (watcher.signal.aborted) return;
          const current = new Set(data.filter((entry) => !catalogPaths.has(entry.path)).map((entry) => entry.id));
          if (!reloadPending && current.size === occupied.size && [...current].every((id) => occupied.has(id))) continue;
          occupied = current;
          // A rejected reload is retried on the next update, even if the IDs match.
          reloadPending = true;
          await skill.reload();
          reloadPending = false;
        } catch (error) {
          if (!watcher.signal.aborted) console.error("Mirket could not reconcile OpenCode skill IDs:", error);
        }
      }
    };
    void watchSkills().catch((error) => {
      if (!watcher.signal.aborted) console.error("Mirket could not reconcile OpenCode skill IDs:", error);
    });
    return () => watcher.abort();
  },
};
