#!/usr/bin/env node
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import { discoverCatalog } from "./catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const { rows } = discoverCatalog(root);

for (const row of rows) {
  console.log(`${row.name}\t${relative(root, row.file)}\t${row.description.replace(/\s+/g, " ").trim()}`);
}
