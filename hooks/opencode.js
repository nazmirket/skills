import { readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const designDirectory = join(skillsDirectory, "design");
const designEntry = join(designDirectory, "SKILL.md");
const designReferences = join(designDirectory, "references");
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

function loadSkills(skillID) {
  return readdirSync(skillsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => {
      const path = join(skillsDirectory, slug, "SKILL.md");
      const source = readFileSync(path, "utf8");
      const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
      const name = header?.[1].match(/^name: ([a-z0-9-]+)\r?$/m)?.[1];
      const description = header?.[1].match(/^description: ("[^"\r\n]+")\r?$/m)?.[1];
      if (name !== slug || !description) throw new Error(`Invalid Mirket skill metadata in ${path}`);
      return {
        id: skillID(slug), name: `Mirket ${slug[0].toUpperCase()}${slug.slice(1)}`,
        description: JSON.parse(description), path, content: source.slice(header[0].length).trimStart(), autoinvoke: true,
      };
    });
}

function pathOnDisk(path) {
  try {
    return realpathSync.native(path);
  } catch (error) {
    const parent = dirname(path);
    // Writes can create files. Resolve any aliases in the existing parent path.
    return error.code === "ENOENT" && parent !== path ? join(pathOnDisk(parent), basename(path)) : path;
  }
}

function editsDesignPath(resources, directory, roots) {
  const matches = (path, candidates) => candidates.some((root) =>
    path === root || path.startsWith(root.endsWith(sep) ? root : root + sep));
  const targets = resources.map((resource) => resolve(directory, resource));
  if (targets.some((target) => matches(target, roots))) return true;
  const diskRoots = roots.map(pathOnDisk);
  return targets.some((target) => matches(pathOnDisk(target), diskRoots));
}

async function designEditDenial({ session, skill, location }, sessionID, designID) {
  let tools;
  try {
    const messages = await session.context({ sessionID });
    tools = messages.flatMap((message) => message.type === "assistant" ? message.content : [])
      .filter((part) => part.type === "tool" && part.state.status === "completed");
  } catch {
    return "Mirket could not verify the Design guidance in this session. Keep changes to this design path on hold.";
  }

  const loadedDesign = tools.some(({ name, state }) => name === "skill" &&
    state.input?.id === designID && state.metadata?.directory === designDirectory);
  if (!loadedDesign) {
    const registry = await skill.list().catch(() => undefined);
    const registered = registry?.data?.find((entry) => entry.id === designID);
    if (registered && registered.path !== designEntry) {
      return `Another skill uses \`${designID}\`. Set Mirket's skillPrefix to an unused prefix to load packaged Design.`;
    }
    return `Load the packaged \`${designID}\` with the skill tool before editing this design path.`;
  }

  const readGuide = tools.some(({ name, state }) => {
    if (name !== "read" || typeof state.input?.path !== "string") return false;
    const path = resolve(location.directory, state.input.path);
    return path.startsWith(designReferences + sep) && path.endsWith(".md") && basename(path) !== "README.md" &&
      statSync(path, { throwIfNoEntry: false })?.isFile();
  });
  if (!readGuide) {
    return "Use the read tool to open the applicable packaged Design guide before editing this path. A reference index alone does not count.";
  }
}

export default {
  id: "mirket",
  async setup(ctx) {
    const { skill, session } = ctx;
    const { skillPrefix, instructions, rootDelegation, designPaths } = readOptions(ctx.options);
    const skillID = (id) => skillPrefix ? `${skillPrefix}-${id}` : id;
    const designID = skillID("design");
    const catalog = loadSkills(skillID);

    await skill.transform((editor) => {
      for (const entry of catalog) {
        if (!editor.get(entry.id)) editor.add(entry);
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
          return;
        }
        if (check.action !== "edit" || !designRoots.length ||
          !editsDesignPath(check.resources, ctx.location.directory, designRoots)) return;

        const reason = await designEditDenial(ctx, check.sessionID, designID);
        if (reason) {
          check.effect = "deny";
          check.message = reason;
        }
      });
    }
  },
};
