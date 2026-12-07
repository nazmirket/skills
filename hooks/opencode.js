import { readdirSync, readFileSync } from "node:fs";
import { isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const designDirectory = join(skillsDirectory, "design");
const instructionsPath = fileURLToPath(new URL("../instructions/AGENTS.md", import.meta.url));

function readOptions({ skillPrefix = "mirket", instructions = true, rootDelegation = true, designPaths = [] } = {}) {
  if (typeof skillPrefix !== "string" || (skillPrefix !== "" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillPrefix))) {
    throw new Error("Mirket option skillPrefix must be empty or lowercase kebab-case.");
  }
  if (typeof instructions !== "boolean" || typeof rootDelegation !== "boolean") {
    throw new Error("Mirket options instructions and rootDelegation must be booleans.");
  }
  if (!Array.isArray(designPaths) || designPaths.some((path) =>
    typeof path !== "string" || !path.trim() || isAbsolute(path) || path.split(/[\\/]/).includes("..") || resolve("/", path) === resolve("/"))) {
    throw new Error("Mirket option designPaths must list project-relative files or directories below the project root.");
  }
  return { skillPrefix, instructions, rootDelegation, designPaths };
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

const delegationGuidance = "Work directly unless a bounded native subagent assignment saves time or improves evidence. Match worker capability to the assignment, give each child a scope and acceptance check, coordinate changes and verify its result. If you are a child session, work only on your assignment, report to the parent and wait for corrections. Only the root can delegate.";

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

async function loadedDesign(session, sessionID, designID) {
  try {
    const data = await session.context({ sessionID });
    return data.some((message) => message.type === "assistant" && message.content.some((part) =>
      part.type === "tool" && part.name === "skill" && part.state.status === "completed" &&
      part.state.input.id === designID && part.state.metadata?.directory === designDirectory));
  } catch {
    return false;
  }
}

export default {
  id: "mirket",
  async setup(ctx) {
    const { skill, session } = ctx;
    const { skillPrefix, instructions, rootDelegation, designPaths } = readOptions(ctx.options);
    const skillID = (id) => skillPrefix ? `${skillPrefix}-${id}` : id;
    const designID = skillID("design");
    const catalog = loadSkills();

    await skill.transform((editor) => {
      for (const entry of catalog) {
        const id = skillID(entry.id);
        if (!editor.get(id)) {
          const name = `Mirket ${entry.name[0].toUpperCase()}${entry.name.slice(1)}`;
          editor.add({ ...entry, id, name });
        }
      }
    });

    if (instructions) {
      const guidance = readFileSync(instructionsPath, "utf8").trim()
        .replace("`skills/execute/SKILL.md`", `\`${skillID("execute")}\``)
        .replace("`skills/design/SKILL.md`", `\`${designID}\``);
      const invocation = "In OpenCode, load skills with the native `skill` tool and respect its permissions.";
      const text = [guidance, invocation, ...(rootDelegation ? [delegationGuidance] : [])].join("\n\n");
      await session.hook("context", (request) => {
        request.system.push({ type: "text", text });
      });
    }

    if (rootDelegation || designPaths.length) {
      const designRoots = designPaths.map((path) => resolve(ctx.location.project.directory, path));
      await ctx.permission.hook("evaluate", async (check) => {
        if (rootDelegation && check.action === "subagent") {
          const role = await sessionRole(session, check.sessionID);
          if (role === "root") return;
          check.effect = "deny";
          check.message = role === "child"
            ? "Only the root session can delegate. Report the remaining work to the parent."
            : "Session ancestry could not be verified. Continue without delegating.";
        } else if (designRoots.length && check.action === "edit" && check.resources.some((resource) => {
          const target = resolve(ctx.location.directory, resource);
          return designRoots.some((root) => target === root || target.startsWith(root + sep));
        })) {
          if (await loadedDesign(session, check.sessionID, designID)) return;
          check.effect = "deny";
          check.message = `Load the packaged \`${designID}\` with the skill tool and use its relevant reference before editing this design path.`;
        }
      });
    }
  },
};
