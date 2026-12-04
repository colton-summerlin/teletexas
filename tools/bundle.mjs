// Copies the static app into site/ (what gets deployed). No framework, no bundler:
// the whole service is a handful of small files so it loads on one bar of signal.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
mkdirSync("site", { recursive: true });
for (const f of ["index.html", "style.css", "favicon.svg"]) cpSync(f, `site/${f}`);
for (const f of readdirSync("src")) if (f.endsWith(".js")) cpSync(`src/${f}`, `site/${f}`);

// Stamp sw.js with the catalogue version and copy to site/.
const catSrc = readFileSync("src/catalogue.gen.js", "utf8");
const verMatch = catSrc.match(/"extracted_at":"([^"]+)"/);
const version = (verMatch ? verMatch[1] : "v1").replace(/\W/g, "-");
const swSrc = readFileSync("sw.js", "utf8").replace("__VERSION__", version);
writeFileSync("site/sw.js", swSrc);

let raw = 0, gz = 0;
for (const f of readdirSync("site")) { const b = readFileSync(`site/${f}`); raw += b.length; gz += gzipSync(b, { level: 9 }).length; }
console.log(`site/: ${(raw / 1024).toFixed(1)} KB raw, ${(gz / 1024).toFixed(1)} KB gzipped`);
