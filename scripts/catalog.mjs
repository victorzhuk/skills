import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { frontmatter } from "./frontmatter.mjs";

// Keep the checked, listed and scanned sets identical, including on malformed trees.
export function discoverCatalog(root) {
  const files = [];
  const rows = [];
  const names = new Set();
  const errors = [];

  function walk(dir, depth) {
    const entries = readdirSync(dir, { withFileTypes: true });
    if (depth === 2 && !entries.some((entry) => entry.name === "SKILL.md" && entry.isFile())) {
      errors.push(`${relative(root, dir)}: missing SKILL.md`);
    }
    for (const entry of entries) {
      const file = join(dir, entry.name);
      const rel = relative(root, file);
      if (entry.isDirectory()) {
        walk(file, depth + 1);
        continue;
      }
      if (!entry.isFile()) {
        errors.push(`${rel}: symlinks and special files are unsupported`);
        continue;
      }
      files.push(file);
      if (entry.name !== "SKILL.md") continue;
      if (depth !== 2) {
        errors.push(`${rel}: expected skills/<domain>/z-<name>/SKILL.md`);
        continue;
      }
      try {
        const { name, description } = frontmatter(readFileSync(file, "utf8"));
        if (!/^z-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) errors.push(`${rel}: invalid z-* skill name ${name}`);
        if (name.length > 64) errors.push(`${rel}: name exceeds 64 chars`);
        if (basename(dir) !== name) errors.push(`${rel}: directory basename must match frontmatter name`);
        if (names.has(name)) errors.push(`${rel}: duplicate skill name ${name}`);
        names.add(name);
        rows.push({ name, description, file });
      } catch (err) {
        errors.push(`${rel}: ${err.message}`);
      }
    }
  }

  const skillsRoot = resolve(root, "skills");
  if (!lstatSync(skillsRoot).isDirectory()) throw new Error("skills must be a directory, not a symlink");
  walk(skillsRoot, 0);
  if (!rows.length) errors.push("skills: empty catalog");
  if (errors.length) throw new Error(errors.join("\n"));
  rows.sort((a, b) => a.name.localeCompare(b.name));
  const skills = new Map(rows.map(({ name, file }) => [name, dirname(file)]));
  return { skills, files, rows };
}
