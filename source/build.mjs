/**
 * ELI5: Turns SIRE's word file into the six web pages.
 * What: Reads source/content.yml, renders each page and writes it into public/. Run: node source/build.mjs
 * Owns: Reading the content and writing the HTML files.
 * Depends on: pages.mjs, blocks.mjs, the `yaml` package.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { PAGES, shell } from "./blocks.mjs";
import { RENDERERS } from "./pages.mjs";

const SOURCE = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(SOURCE, "..", "public");
const content = parse(readFileSync(path.join(SOURCE, "content.yml"), "utf8"));
// The domain lives once, in config.yml (site.integrations.customDomain).
const config = parse(readFileSync(path.join(SOURCE, "..", "config.yml"), "utf8"));
const origin = `https://${config.site.integrations.customDomain}`;

for (const [page, file] of Object.entries(PAGES)) {
  // Relative links only, so the site works from any domain or repo name.
  const root = file.includes("/") ? "../" : "./";
  const ctx = { c: content, origin, root, link: (key) => `${root}${PAGES[key]}` };
  const target = path.join(PUBLIC, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, shell(ctx, page, RENDERERS[page](ctx)), "utf8");
}
console.log(`Built ${Object.keys(PAGES).length} pages into public/`);
