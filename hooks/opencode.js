import { readdir, readFile, realpath, stat } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const designDirectory = join(skillsDirectory, "design");
const designReferences = join(designDirectory, "references");
const instructionsPath = fileURLToPath(new URL("../instructions/AGENTS.md", import.meta.url));

function validDesignPath(path) {
  return typeof path === "string" && path.trim() && !isAbsolute(path) &&
    !path.split(/[\\/]/).includes("..") && resolve("/", path) !== resolve("/");
}

function readOptions({
  skillPrefix = "", advertise = "all", instructions = true, rootDelegation = false, designPaths = [],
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
    return new Map((await skill.list()).data.map(entry => [entry.id, entry]));
  } catch {
    return undefined;
  }
}

function routeProblem(entries, id, slug) {
  const selected = entries?.get(id);
  if (!selected) return `Packaged skill ${id} unavailable. Check the active skill registry.`;
  if (selected.path !== join(skillsDirectory, slug, "SKILL.md")) {
    return `Another skill uses ${id}. Choose an unused Mirket skillPrefix.`;
  }
}

// Only shorten exact Mirket rows in the host's own inventory. The registry alone
// cannot tell which skills this agent is allowed to see.
function compactInventory(system, entries, catalog) {
  for (const part of system) {
    const sources = part.metadata?.experimental?.instructions;
    if (part.type !== "text" || !Array.isArray(sources)) continue;
    const source = sources.find(item => item.key === "core/skill-guidance")?.text;
    if (typeof source !== "string" || typeof part.text !== "string") continue;
    const inventory = /<available_skills>\n([\s\S]*?)<\/available_skills>/.exec(source)?.[1];
    if (!inventory) continue;
    const visible = new Set();
    for (const match of inventory.matchAll(/<id>([^<\n]+)<\/id>/g)) visible.add(match[1]);
    if (!visible.size) continue;
    // A previous formatter may already have shortened the generated inventory.
    if (!part.text.includes(source) || part.text.indexOf(source) !== part.text.lastIndexOf(source)) return visible;
    const compact = inventory.replace(/^  <skill>\n    <id>([a-z0-9-]+)<\/id>\n    <name>([^<\n]+)<\/name>\n    <description>([^<\n]+)<\/description>\n  <\/skill>$/gm,
      (row, id, name, description) => {
        const own = catalog.get(name);
        if (own?.id !== id || own.description !== description || entries?.get(id)?.path !== own.path) return row;
        return `${id}${id === name ? "" : ` (${name})`}: ${description}`;
      });
    if (compact !== inventory) part.text = part.text.replace(source, () => source.replace(inventory, () => compact));
    return visible;
  }
}

function sampledFiles(footer, base) {
  const native = "Relative paths in this skill (e.g., scripts/, reference/) are relative to this base directory.\nNote: file list is sampled.\n\n<skill_files>\n";
  const end = "\n</skill_files>\n</skill_content>";
  if (/^Sampled files \(relative to base\):\n(?:\.\/[^<>\n]+\n)+<\/skill_content>$/.test(footer)) return footer;
  if (!footer.startsWith(native) || !footer.endsWith(end)) return;
  const files = footer.slice(native.length, -end.length).split("\n");
  const prefix = `<file>${base}${sep}`;
  if (!files.every(line => line.startsWith(prefix) && /^<file>[^<>]+<\/file>$/.test(line))) return;
  const paths = files.map(line => `.${sep}${line.slice(prefix.length, -"</file>".length)}`);
  return `Sampled files (relative to base):\n${paths.join("\n")}\n</skill_content>`;
}

function compactResults(messages, catalog, route) {
  const previous = new Map();
  for (const message of messages) {
    if (message.role !== "tool" || !Array.isArray(message.content)) continue;
    for (const part of message.content) {
      if (part.type !== "tool-result" || part.name !== "skill" || part.result?.type !== "text") continue;
      const text = part.result.value;
      if (typeof text !== "string") continue;
      const name = /^<skill_content name="([a-z0-9-]+)">\n/.exec(text)?.[1];
      const own = catalog.get(name);
      if (!own) continue;
      const { base, header, body, directory, prefix } = own;
      if (!text.startsWith(prefix)) continue;
      if (previous.get(name) === text) {
        part.result.value = `Identical ${name} skill above.`;
        continue;
      }
      const footer = sampledFiles(text.slice(prefix.length), base);
      if (!footer) continue;
      previous.set(name, text);
      const routed = body.replace(/\[([^\]\n]+)\]\(\.\.\/([a-z-]+)\/SKILL\.md(#[^)]+)?\)/g,
        (_, label, slug, section = "") => {
          const id = route(slug);
          if (!id) return `${label} (skill unavailable)`;
          return `${label === slug ? "" : label + " "}\`${id}\`${section}`;
        });
      part.result.value = header + routed + directory + footer;
    }
  }
}

function contextHook(skill, skillID, guidance, skills, { designPaths, rootDelegation }) {
  const catalog = new Map(skills.map(entry => {
    const base = dirname(entry.path);
    const header = `<skill_content name="${entry.name}">\n# Skill: ${entry.name}\n\n`;
    const body = entry.content.trimEnd();
    const directory = `\n\nBase directory for this skill: ${base}\n`;
    return [entry.name, { ...entry, base, header, body, directory, prefix: header + body + directory }];
  }));
  const template = guidance.trim();
  const rules = [];
  if (designPaths.length) rules.push(
    `For every native edit under ${JSON.stringify(designPaths)} (project-relative), even literal edits, ` +
    "this session needs a completed design skill load and a read of a packaged design guide."
  );
  if (rootDelegation) rules.push("Only the root can delegate. Children report results and blockers to the root.");
  const suffix = rules.length ? `\n\n${rules.join("\n\n")}` : "";

  return async ({ system, messages = [], tools }) => {
    const enabled = !tools || !!tools.skill;
    const entries = enabled ? await registeredSkills(skill) : undefined;
    const visible = enabled ? compactInventory(system, entries, catalog) : undefined;
    const problemFor = (slug) => {
      const id = skillID(slug);
      if (!enabled) return "Skill tool unavailable.";
      const problem = routeProblem(entries, id, slug);
      if (problem) return problem;
      if (visible && entries.get(id).autoinvoke && !visible.has(id)) return "Skill hidden for this agent.";
    };
    compactResults(messages, catalog, slug => problemFor(slug) ? undefined : skillID(slug));
    const text = template.replace(/`skills\/(execute|design)\/SKILL\.md`/g, (_, slug) => {
      const id = skillID(slug);
      const problem = problemFor(slug);
      return problem ? `the packaged ${slug} skill (${problem} Hold work requiring it.)` : `\`${id}\``;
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
        // A successful range read can contain just the heading or no file lines.
        if (path.startsWith(designReferences + sep) && path.endsWith(".md") && basename(path) !== "README.md" &&
            Array.isArray(state.content) && state.content.some(part => part.type === "text" && /^\d+:[ \t]*[^\s#]/m.test(part.text))) {
          guide = await stat(path).then(file => file.isFile(), () => false);
        }
      }
      if (loaded && guide) return;
    }
  }
  if (!loaded) return routeProblem(await registeredSkills(skill), designID, "design") ??
    `Load the packaged \`${designID}\` with the skill tool before editing this design path.`;
  return "Use the read tool to open the applicable packaged design guide before editing this path. Include the relevant guidance; an index or heading alone does not count.";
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
      await session.hook("context", contextHook(skill, skillID, guidance, catalog, options));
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
