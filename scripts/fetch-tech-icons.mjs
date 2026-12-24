/**
 * Copies every devicon logo used in src/data/portfolio.ts into
 * public/assets/tech/, from one pinned devicon release, so the Skills marquee
 * never depends on a CDN (or on "@latest" changing under it) at runtime.
 *
 *   npm run fetch:icons
 *
 * Run it again after adding a `devicon("name")` entry to techItems.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const VERSION = "2.18.0";
const OUT_DIR = path.join("public", "assets", "tech");

const source = readFileSync(path.join("src", "data", "portfolio.ts"), "utf8");
const wanted = new Set();
for (const match of source.matchAll(/devicon\("([a-z0-9]+)"(?:,\s*"([a-z-]+)")?\)/g)) {
  wanted.add(`${match[1]}|${match[2] ?? "original"}`);
}

mkdirSync(OUT_DIR, { recursive: true });
let failed = 0;
for (const entry of wanted) {
  const [name, variant] = entry.split("|");
  const url = `https://cdn.jsdelivr.net/gh/devicons/devicon@${VERSION}/icons/${name}/${name}-${variant}.svg`;
  const response = await fetch(url);
  if (!response.ok) {
    console.error(`  missing  ${name}-${variant} (${response.status})`);
    failed += 1;
    continue;
  }
  writeFileSync(path.join(OUT_DIR, `${name}-${variant}.svg`), await response.text());
  console.log(`  ok       ${name}-${variant}`);
}
console.log(`${wanted.size - failed}/${wanted.size} icons in ${OUT_DIR}`);
process.exitCode = failed ? 1 : 0;
