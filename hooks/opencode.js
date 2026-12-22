import { readdir, readFile, realpath, stat } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const designDirectory = join(skillsDirectory, "design");
const designReferences = join(designDirectory, "references");
const instructionsPath = fileURLToPath(new URL("../instructions/AGENTS.md", import.meta.url));

// Every advertised description is sent on each model step. Other skills remain callable by ID.
const defaultSkills = ["architect", "audit", "debug", "deploy", "design", "execute", "market", "migrate", "search", "ship", "test"];

function validDesignPath(path) {
  return typeof path === "string" && path.trim() && !isAbsolute(path) &&
    !path.split(/[\\/]/).includes("..") && resolve("/", path) !== resolve("/");
}

function readOptions({
  skillPrefix = "", advertise = defaultSkills, instructions = true, rootDelegation = false, designPaths = [],
} = {}) {
  if (typeof skillPrefix !== "string" || (skillPrefix !== "" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillPrefix))) {
    throw new Error("Mirket option skillPrefix must be empty or lowercase kebab-case.");
  }
  if (typeof instructions !== "boolean" || typeof rootDelegation !== "boolean") {
    throw new Error("Mirket options instructions and rootDelegation must be booleans.");
  }
  if (!Array.isArray(designPaths) || !designPaths.every(validDesignPath)) {
    throw new Error("Mirket option designPaths must list project-relative files or directories below the project root.");
  }
  if (advertise !== "all" && !Array.isArray(advertise)) {
    throw new Error('Mirket option advertise must be "all" or an array of plain skill IDs.');
  }
  return { skillPrefix, advertise, instructions, rootDelegation, designPaths };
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

async function loadSkills(skillID, advertise) {
  const entries = await readdir(skillsDirectory, { withFileTypes: true });
  const folders = entries.filter(entry => entry.isDirectory() && !entry.name.startsWith("."));
  const slugs = new Set(folders.map(entry => entry.name));
  const visible = advertise === "all" ? slugs : new Set(advertise);
  for (const id of visible) {
    if (!slugs.has(id)) throw new Error(`Unknown Mirket skill in advertise: ${id}. Use plain IDs.`);
  }
  return Promise.all(folders.map(async ({ name: slug }) => {
    const path = join(skillsDirectory, slug, "SKILL.md");
    const source = await readFile(path, "utf8");
    const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
    const name = header?.[1].match(/^name: ([a-z0-9-]+)\r?$/m)?.[1];
    const description = header?.[1].match(/^description: ("[^"\r\n]+")\r?$/m)?.[1];
    if (name !== slug || !description) throw new Error(`Invalid Mirket skill metadata in ${path}`);
    return {
      id: skillID(slug),
      name,
      description: JSON.parse(description),
      path,
      content: source.slice(header[0].length).trimStart(),
      autoinvoke: visible.has(slug),
    };
  }));
}

async function pathOnDisk(path) {
  try {
    return await realpath(path);
  } catch (error) {
    const parent = dirname(path);
    // Writes can create files. Resolve any aliases in the existing parent path.
    return error.code === "ENOENT" && parent !== path ? join(await pathOnDisk(parent), basename(path)) : path;
  }
}

async function editsDesignPath(resources, directory, roots) {
  const matches = (path, candidates) => candidates.some((root) =>
    path === root || path.startsWith(root.endsWith(sep) ? root : root + sep));
  const targets = resources.map((resource) => resolve(directory, resource));
  if (targets.some((target) => matches(target, roots))) return true;
  // Resolve aliases per edit: symlinks may have changed since the previous check.
  const [diskRoots, diskTargets] = await Promise.all([
    Promise.all(roots.map(pathOnDisk)), Promise.all(targets.map(pathOnDisk)),
  ]);
  return diskTargets.some(target => matches(target, diskRoots));
}

// Later transforms can replace an ID after our registration callback runs.
async function registeredSkills(skill) {
  try {
    return (await skill.list()).data;
  } catch {
    return undefined;
  }
}

function routeProblem(entries, id, slug) {
  const selected = entries?.find(entry => entry.id === id);
  if (!selected) return `Packaged skill ${id} unavailable. Check the active skill registry.`;
  if (selected.path !== join(skillsDirectory, slug, "SKILL.md")) {
    return `Another skill uses ${id}. Choose an unused Mirket skillPrefix.`;
  }
}

function contextHook(skill, skillID, guidance, { designPaths, rootDelegation }) {
  const template = guidance.trim();
  const rules = [];
  if (designPaths.length) rules.push(
    `For every native edit under ${JSON.stringify(designPaths)} (project-relative), even literal edits, ` +
    "this session needs a completed design skill load and a read of a packaged design guide."
  );
  if (rootDelegation) rules.push("Only the root can delegate. Children report results and blockers to the root.");
  const suffix = rules.length ? `\n\n${rules.join("\n\n")}` : "";

  return async ({ system }) => {
    const entries = await registeredSkills(skill);
    const text = template.replace(/`skills\/(execute|design)\/SKILL\.md`/g, (_, slug) => {
      const id = skillID(slug);
      const problem = routeProblem(entries, id, slug);
      return problem ? `the packaged ${slug} skill only if available (${problem})` : `\`${id}\``;
    }) + suffix;
    if (!system.some(part => part.type === "text" && part.text === text)) {
      system.push({ type: "text", text });
    }
  };
}

async function designEditDenial({ session, location, skill }, sessionID, designID) {
  let messages;
  try {
    messages = await session.context({ sessionID });
  } catch {
    return "Mirket could not verify the design guidance in this session. Keep changes to this design path on hold.";
  }

  // Evidence must still be in the writing session after compaction or resume.
  let loaded = false;
  let guide = false;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].type !== "assistant") continue;
    for (const { type, name, state } of messages[i].content) {
      if (type !== "tool" || state?.status !== "completed") continue;
      if (name === "skill" && state.input?.id === designID && state.metadata?.directory === designDirectory) loaded = true;
      if (!guide && name === "read" && typeof state.input?.path === "string") {
        const path = resolve(location.directory, state.input.path);
        if (path.startsWith(designReferences + sep) && path.endsWith(".md") && basename(path) !== "README.md") {
          guide = await stat(path).then(file => file.isFile(), () => false);
        }
      }
      if (loaded && guide) return;
    }
  }
  if (!loaded) return routeProblem(await registeredSkills(skill), designID, "design") ??
    `Load the packaged \`${designID}\` with the skill tool before editing this design path.`;
  return "Use the read tool to open the applicable packaged design guide before editing this path. A reference index alone does not count.";
}

export default {
  id: "mirket",
  async setup(ctx) {
    const { skill, session } = ctx;
    const options = readOptions(ctx.options);
    const { skillPrefix, advertise, instructions, rootDelegation, designPaths } = options;
    const skillID = (id) => skillPrefix ? `${skillPrefix}-${id}` : id;
    const designID = skillID("design");
    const [catalog, guidance] = await Promise.all([
      loadSkills(skillID, advertise),
      instructions ? readFile(instructionsPath, "utf8") : undefined,
    ]);

    await skill.transform((editor) => {
      for (const entry of catalog) {
        if (!editor.get(entry.id)) editor.add(entry);
      }
    });

    if (instructions) {
      await session.hook("context", contextHook(skill, skillID, guidance, options));
    }

    if (rootDelegation || designPaths.length) {
      const designRoots = designPaths.map((path) => resolve(ctx.location.project.directory, path));
      await ctx.permission.hook("evaluate", async (check) => {
        if (check.effect === "deny") return;
        if (rootDelegation && check.action === "subagent") {
          const role = await sessionRole(session, check.sessionID);
          if (role === "root") return;
          check.effect = "deny";
          check.message = role === "child"
            ? "Only the root session can delegate. Report the remaining work to the parent."
            : "Session ancestry could not be verified. Continue without delegating.";
          return;
        }
        if (check.action !== "edit" || !designRoots.length) return;
        if (!await editsDesignPath(check.resources, ctx.location.directory, designRoots)) return;

        const reason = await designEditDenial(ctx, check.sessionID, designID);
        if (reason) {
          check.effect = "deny";
          check.message = reason;
        }
      });
    }
  },
};
