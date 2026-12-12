#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { discoverCatalog } from "./catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const forbidden = [
  /(^|[\s`'"=(,\[{]|file:(?:\/\/[^/\s]*)?)\/(?:home|Users)\/[^\s`'"]+/,
  /(~|\$HOME|\$\{HOME\})\/\.agents\/references/,
  /rules\/commits\.md/,
];

let catalog;
try {
  catalog = discoverCatalog(root);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
const { skills, files, rows } = catalog;
const errors = [];
const descCap = 600;
const descBudget = 43000;
let descTotal = 0;

for (const { file, description } of rows) {
  const rel = relative(root, file);
  if (description.length > descCap) {
    errors.push(`${rel}: description is ${description.length} chars, house cap ${descCap} (spec max 1024)`);
  }
  descTotal += description.length;
  if (/[<>]/.test(description)) {
    errors.push(`${rel}: description contains an angle bracket (< or >) — the Claude app rejects XML tags in descriptions; use {placeholder} or reword`);
  }
}

for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(text)) errors.push(`${relative(root, file)}: forbidden personal marker ${pattern}`);
  }
}

function prose(text) {
  let fence;
  return text.split(/\r?\n/).map((line) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      return "";
    }
    if (marker) {
      fence = marker[1];
      return "";
    }
    return line.replace(/(`+).*?\1/g, "");
  }).join("\n");
}

for (const { file: skill } of rows) {
  const skillRoot = dirname(skill);
  const pending = [skill];
  const seen = new Set();
  while (pending.length) {
    const file = pending.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    const text = prose(readFileSync(file, "utf8"));
    const targets = [
      ...Array.from(text.matchAll(/\[\[([^\]#|]+)(?:[#|][^\]]*)?\]\]/g), (match) => ({ target: match[1], wiki: true })),
      ...Array.from(text.matchAll(/\[[^\]\n]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^"']*["'])?\s*\)/g), (match) => ({ target: match[1] ?? match[2], wiki: false })),
      ...Array.from(text.matchAll(/^ {0,3}\[(?!\^)[^\]\n]+\]:[ \t]*(?:<([^>\n]+)>|([^\s]+))(?:[ \t]+["'][^"'\n]*["'])?[ \t]*$/gm), (match) => ({ target: match[1] ?? match[2], wiki: false })),
    ];
    for (const { target, wiki } of targets) {
      if (wiki && /^z-[^/]+$/.test(target)) {
        if (!skills.has(target)) errors.push(`${relative(root, file)}: unresolved z-skill link [[${target}]]`);
        continue;
      }
      if (/^(?:[a-z][a-z0-9+.-]*:|[/#~])/i.test(target)) continue;
      let localTarget;
      try {
        localTarget = decodeURIComponent(target.split(/[?#]/)[0]);
      } catch {
        errors.push(`${relative(root, file)}: invalid local resource URI encoding ${target}`);
        continue;
      }
      if (!localTarget) continue;
      const path = resolve(dirname(file), localTarget);
      const resource = /^(?:references|assets|scripts)(?:[/\\]|$)/.test(relative(skillRoot, path));
      if (!resource) {
        if (/^(?:\.\.?\/)*(?:references|assets|scripts)(?:\/|$)/.test(localTarget)) {
          errors.push(`${relative(root, file)}: local resource leaves skill directory ${target}`);
        }
        continue;
      }
      if (!existsSync(path)) {
        errors.push(`${relative(root, file)}: missing local resource ${target}`);
      } else if (path.endsWith(".md") && statSync(path).isFile()) {
        pending.push(path);
      }
    }
  }
}

if (descTotal > descBudget) {
  errors.push(
    `skills: descriptions total ${descTotal} chars, budget ${descBudget} — harnesses skip skills past ~50 KB, trim the largest descriptions`,
  );
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${skills.size} skills checked, ${descTotal}/${descBudget} description chars.`);
