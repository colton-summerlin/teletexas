// Every page TeleTexas can show. Page numbers follow 1980s teletext habits:
// 100 is the index, each service owns a hundred, and 888 is the subtitle page.
import cat from "./catalogue.gen.js";
import { seg, spread, money, COLS } from "./grid.js";
import { t, lang, glossItem } from "./i18n.js";

const BAR = "\u2580"; // upper half block, used for mosaic rules
const blank = () => [];
const rule = (fg = "b") => [seg(BAR.repeat(COLS), fg)];
const line = (t, fg = "w", bg = "k", x) => [seg(t, fg, bg, { fillBg: bg !== "k", ...x })];

// Mosaic wordmark, drawn with block elements so it works in any monospace font.
const MARK = [
  " \u2588\u2580\u2588\u2580\u2588 \u2588\u2580\u2580 \u2588   \u2588\u2580\u2580 \u2580\u2588\u2580 \u2588\u2580\u2580 \u2580\u2584\u2580 \u2584\u2580\u2588 \u2588\u2580\u2580",
  "   \u2588   \u2588\u2580\u2580 \u2588   \u2588\u2580\u2580  \u2588  \u2588\u2580\u2580  \u2588  \u2588\u2580\u2588 \u2580\u2580\u2588",
  "   \u2580   \u2580\u2580\u2580 \u2580\u2580\u2580 \u2580\u2580\u2580  \u2580  \u2580\u2580\u2580 \u2580 \u2580 \u2580 \u2580 \u2580\u2580\u2580",
];

export const JOBS = cat.jobs;
export const EXTRACTED_AT = cat.extracted_at;

function rangeText(r) {
  return `${money(r.low)}-${money(r.high)}${r.plus ? "+" : ""}`;
}

function indexPage() {
  const rows = [
    blank(),
    ...MARK.map((m, i) => [seg(m, ["y", "y", "r"][i])]),
    line(t("index.tagline1"), "c"),
    line(t("index.tagline2"), "c"),
    rule("r"),
  ];
  const items = [
    [t("index.how"), 200, "w"],
    ...JOBS.map((j) => [t(`job.${j.key}`), j.base, "y"]),
    [t("index.ghosts"), 666, "r"],
    [t("index.subtitles"), 888, "g"],
    [t("index.credits"), 999, "w"],
  ];
  for (const [label, num, fg] of items) {
    rows.push([seg(" " + spread(label, String(num), 34) + "  ", fg, "k", { goto: num })]);
  }
  rows.push(blank());
  rows.push(line(t("index.footer1") + EXTRACTED_AT + ".", "m"));
  rows.push(line(t("index.footer2"), "m"));
  return { rows };
}

function howPage() {
  return { rows: [
    blank(),
    line(t("how.title"), "y", "b"),
    blank(),
    line(t("how.l1"), "w"),
    line(t("how.l2"), "w"),
    blank(),
    line(t("how.l3"), "w"),
    line(t("how.l4"), "w"),
    line(t("how.l5"), "w"),
    blank(),
    line(t("how.l6"), "c"),
    line(t("how.l7"), "c"),
    line(t("how.l8"), "c"),
    blank(),
    line(t("how.l9"), "g"),
    line(t("how.l10"), "g"),
    line(t("how.l11"), "g"),
    blank(),
    line(t("how.l12"), "w"),
  ] };
}

function jobIndex(job, sub) {
  const per = 15;
  const subs = Math.max(1, Math.ceil(job.cities.length / per));
  const s = Math.min(sub, subs);
  const label = lang === "es" ? job.es : job.label;
  const rows = [
    blank(),
    line(` ${label}`, "y", "b", { dh: true }),
    blank(),
    line(lang === "es" ? " Elige una ciudad:" : " Pick a city:", "c"),
    blank(),
  ];
  for (const c of job.cities.slice((s - 1) * per, s * per)) {
    rows.push([seg(" " + spread(c.city, String(c.page), 34) + "  ", "w", "k", { goto: c.page })]);
  }
  return { rows, subs };
}

export function wrap(text, width = 38, maxLines = 2) {
  const words = String(text).split(/\s+/);
  const lines = [""];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (!cur) lines[lines.length - 1] = w;
    else if ((cur + " " + w).length <= width) lines[lines.length - 1] = cur + " " + w;
    else lines.push(w);
  }
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, width - 1) + ".";
  }
  return lines.map((l) => l.slice(0, width));
}

export function refsText(refs) {
  // 1,2,3,5 -> "1-3,5": source numbers, compact enough for one teletext row.
  const out = [];
  for (let i = 0; i < refs.length; i++) {
    let j = i;
    while (j + 1 < refs.length && refs[j + 1] === refs[j] + 1) j++;
    out.push(j > i + 1 ? `${refs[i]}-${refs[j]}` : j === i + 1 ? `${refs[i]},${refs[j]}` : `${refs[i]}`);
    i = j;
  }
  return out.join(",");
}

// Split a city's rows into sub-pages by how many screen rows each item needs.
// When in Spanish mode, each item that has a gloss takes one extra row.
export function cityChunks(city, budget = 15) {
  const chunks = [[]];
  let used = 0;
  for (const r of city.rows) {
    const gloss = glossItem(r.item);
    const need = wrap(r.item).length + 1 + (gloss ? 1 : 0);
    if (used + need > budget && chunks[chunks.length - 1].length) { chunks.push([]); used = 0; }
    chunks[chunks.length - 1].push(r);
    used += need;
  }
  return chunks;
}

function cityPage(job, city, sub) {
  const chunks = cityChunks(city);
  const subs = chunks.length;
  const s = Math.min(sub, subs);
  const label = lang === "es" ? job.es : job.label;
  const rows = [
    blank(),
    line(` ${label}`, "y", "b"),
    line(` ${city.city.toUpperCase()}`, "w", "b", { dh: true }),
    blank(),
  ];
  for (const r of chunks[s - 1]) {
    for (const l of wrap(r.item)) rows.push([seg(" " + l, "c")]);
    const gloss = glossItem(r.item);
    if (gloss) rows.push([seg("  (" + gloss + ")", "g")]);
    rows.push([
      seg("   " + rangeText(r.range).padStart(17), "y"),
      seg(("   src " + refsText(r.range.refs)).padEnd(20).slice(0, 20), "g", "k", { conceal: true }),
    ]);
  }
  rows.push(blank());
  rows.push(line(t("city.disclaimer"), "m"));
  rows.push([seg(t("city.sources") + `${city.page + 50}` + t("city.guide"), "g", "k", { href: city.url })]);
  return { rows, subs };
}

// Wrap a source title on word boundaries.
// Line 1: " [n] <title words>" — prefix length varies with n.
// Continuation lines: leading spaces matching the prefix length.
// No line exceeds COLS. A single word longer than the available space is hard-broken.
function wrapSrcTitle(n, src) {
  const prefix = ` [${n}] `;
  const cont   = " ".repeat(prefix.length);
  const avail  = COLS - prefix.length;
  const words  = src.split(/\s+/);
  const lines  = [];
  let cur = "";
  for (const w of words) {
    if (!cur) {
      cur = w.length <= avail ? w : w.slice(0, avail);
    } else if ((cur + " " + w).length <= avail) {
      cur = cur + " " + w;
    } else {
      lines.push(cur);
      cur = w.length <= avail ? w : w.slice(0, avail);
    }
  }
  if (cur) lines.push(cur);
  return lines.map((l, i) => i === 0 ? prefix + l : cont + l);
}

function sourcesPage(job, city, sub) {
  // Pack source titles into sub-pages by row budget, not by fixed count.
  // Available content rows per sub-page (header + 2 blanks already take 3).
  const BUDGET = 20;

  // Build all wrapped title rows upfront with their global index.
  const allRows = [];
  city.sources.forEach((src, i) => {
    for (const l of wrapSrcTitle(i + 1, src)) allRows.push(l);
  });

  // Chunk allRows greedily into sub-pages of ≤ BUDGET rows each.
  // We track source boundaries so we never split a title across sub-pages.
  const chunks = [[]];
  city.sources.forEach((src, i) => {
    const titleLines = wrapSrcTitle(i + 1, src);
    const last = chunks[chunks.length - 1];
    if (last.length + titleLines.length > BUDGET && last.length > 0) chunks.push([]);
    for (const l of titleLines) chunks[chunks.length - 1].push(l);
  });

  const subs = Math.max(1, chunks.length);
  const s    = Math.min(sub, subs);
  const label = lang === "es" ? job.es : job.label;
  const hdr   = `${t("sources.title")}${label} ${city.city.toUpperCase()}`.slice(0, COLS);
  const rows  = [blank(), line(hdr, "y", "b"), blank()];
  for (const l of chunks[s - 1]) rows.push([seg(l, "w")]);
  return { rows, subs };
}

function ghostPage() {
  return { rows: [
    blank(),
    line(t("ghost.title"), "r", "k", { dh: true, flash: true }),
    blank(),
    line(t("ghost.subtitle"), "w"),
    rule("r"),
    line(t("ghost.l1"), "y"),
    line(t("ghost.l2"), "y"),
    line(t("ghost.l3"), "y"),
    line(t("ghost.l4"), "y"),
    line(t("ghost.l5"), "y"),
    line(t("ghost.l6"), "y"),
    line(t("ghost.l7"), "y"),
    line(t("ghost.l8"), "y"),
    blank(),
    line(t("ghost.l9"), "c"),
    line(t("ghost.l10"), "c"),
    line(t("ghost.l11"), "c"),
    line(t("ghost.l12"), "c"),
    blank(),
    line(t("ghost.l13"), "m"),
    line(t("ghost.l14"), "m"),
  ] };
}

function subtitlePage() {
  const on = lang === "es";
  return { rows: [
    blank(),
    line(t("sub.title"), "g", "k", { dh: true }),
    blank(),
    // Always show both languages so the user understands regardless of current mode
    line(t("sub.l1en"), "w"),
    line(t("sub.l2en"), "w"),
    blank(),
    line(t("sub.l1es"), "c"),
    line(t("sub.l2es"), "c"),
    blank(),
    line(on ? t("sub.nowon")  : t("sub.nowoff"), on ? "g" : "y"),
    on ? line(t("sub.nowon2"), "g") : blank(),
    blank(),
    line(" CYAN  =>  toggle / alternar", "m"),
  ] };
}

function creditsPage() {
  return { rows: [
    blank(),
    line(t("credits.title"), "y", "b"),
    blank(),
    line(t("credits.l1"), "w"),
    line(t("credits.l2"), "w"),
    line(t("credits.l3"), "w"),
    line(t("credits.l4"), "w"),
    line(t("credits.l5"), "w"),
    line(t("credits.l6"), "w"),
    blank(),
    line(t("credits.snapshot") + EXTRACTED_AT, "c"),
    blank(),
    line(t("credits.built1"), "g"),
    line(t("credits.built2"), "g"),
    line(" summerlinautomation.com", "g", "k", { href: "https://summerlinautomation.com" }),
    blank(),
    line(t("credits.disclaimer"), "m"),
  ] };
}

// Resolve a page number to { rows, subs } or null when the page does not exist.
export function getPage(num, sub = 1) {
  if (num === 100) return indexPage();
  if (num === 200) return howPage();
  if (num === 666) return ghostPage();
  if (num === 888) return subtitlePage();
  if (num === 999) return creditsPage();
  for (const job of JOBS) {
    if (num === job.base) return jobIndex(job, sub);
    const c = job.cities.find((x) => x.page === num);
    if (c) return cityPage(job, c, sub);
    const sc = job.cities.find((x) => x.page + 50 === num);
    if (sc) return sourcesPage(job, sc, sub);
  }
  return null;
}

export function allPageNumbers() {
  const n = [100, 200, 666, 888, 999];
  for (const j of JOBS) { n.push(j.base); for (const c of j.cities) n.push(c.page, c.page + 50); }
  return n.sort((a, b) => a - b);
}
