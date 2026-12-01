import { execFile } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const instructionsPath = fileURLToPath(new URL("../instructions/AGENTS.md", import.meta.url));
const cleanupPath = fileURLToPath(new URL("./cleanup.py", import.meta.url));
// Exact commands only. Shell syntax, wrappers and other inputs stay with the shared guard.
const ordinaryReads = new Set(["pwd", "ls", "git status", "git status --short", "git status --short --branch"]);

function readOptions({ skillPrefix = "", instructions = true, commitGuard = true } = {}) {
  if (typeof skillPrefix !== "string" || (skillPrefix !== "" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillPrefix))) {
    throw new Error("Mirket option skillPrefix must be empty or lowercase kebab-case.");
  }
  if (typeof instructions !== "boolean" || typeof commitGuard !== "boolean") {
    throw new Error("Mirket options instructions and commitGuard must be booleans.");
  }
  return { skillPrefix, instructions, commitGuard };
}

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
  async setup({ options, event, skill, session, tool }) {
    const { skillPrefix, instructions, commitGuard } = readOptions(options);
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
      const executePath = join(skillsDirectory, "execute", "SKILL.md");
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
