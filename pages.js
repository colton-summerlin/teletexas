// Every page TeleTexas can show. Page numbers follow 1980s teletext habits:
// 100 is the index, each service owns a hundred, and 888 is the subtitle page.
import cat from "./catalogue.gen.js";
import { seg, spread, money, COLS } from "./grid.js";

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
    line(" TELETEXT, BACK FROM THE DEAD TO TELL", "c"),
    line(" TEXANS WHAT A REPAIR SHOULD COST", "c"),
    rule("r"),
  ];
  const items = [
    ["How to read this service", 200, "w"],
    ...JOBS.map((j) => [j.label === "AC REPAIR" ? "AC repair" : j.label.toLowerCase().replace(/^./, (c) => c.toUpperCase()), j.base, "y"]),
    ["GHOST QUOTES: red flags", 666, "r"],
    ["Subtitulos en espanol", 888, "g"],
    ["Sources and credits", 999, "w"],
  ];
  for (const [label, num, fg] of items) {
    rows.push([seg(" " + spread(label, String(num), 34) + "  ", fg, "k", { goto: num })]);
  }
  rows.push(blank());
  rows.push(line(` Published Texas ranges, ${EXTRACTED_AT}.`, "m"));
  rows.push(line(" Typical ranges, never a quote.", "m"));
  return { rows };
}

function howPage() {
  return { rows: [
    blank(),
    line(" HOW TO READ TELETEXAS", "y", "b"),
    blank(),
    line(" Type a page number on the remote or", "w"),
    line(" your keyboard. P100 is the index.", "w"),
    blank(),
    line(" Each city page lists repairs with the", "w"),
    line(" lowest and highest price published by", "w"),
    line(" the cited sources for that city.", "w"),
    blank(),
    line(" These are typical ranges, not quotes.", "c"),
    line(" A fair shop confirms an exact price", "c"),
    line(" in writing before work starts.", "c"),
    blank(),
    line(" Press REVEAL to unmask the sources", "g"),
    line(" hidden on each page, like the quiz", "g"),
    line(" answers on 1980s teletext.", "g"),
    blank(),
    line(" HOLD freezes rotating sub-pages.", "w"),
  ] };
}

function jobIndex(job, sub) {
  const per = 15;
  const subs = Math.max(1, Math.ceil(job.cities.length / per));
  const s = Math.min(sub, subs);
  const rows = [
    blank(),
    line(` ${job.label}`, "y", "b", { dh: true }),
    blank(),
    line(" Pick a city:", "c"),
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
export function cityChunks(city, budget = 15) {
  const chunks = [[]];
  let used = 0;
  for (const r of city.rows) {
    const need = wrap(r.item).length + 1;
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
  const rows = [
    blank(),
    line(` ${job.label}`, "y", "b"),
    line(` ${city.city.toUpperCase()}`, "w", "b", { dh: true }),
    blank(),
  ];
  for (const r of chunks[s - 1]) {
    for (const l of wrap(r.item)) rows.push([seg(" " + l, "c")]);
    rows.push([
      seg("   " + rangeText(r.range).padStart(17), "y"),
      seg(("   src " + refsText(r.range.refs)).padEnd(20).slice(0, 20), "g", "k", { conceal: true }),
    ]);
  }
  rows.push(blank());
  rows.push(line(" Typical published range. Not a quote.", "m"));
  rows.push([seg(` Sources: P${city.page + 50}  Guide: tap here`, "g", "k", { href: city.url })]);
  return { rows, subs };
}

function sourcesPage(job, city, sub) {
  // Concealed list of the source titles behind a city page (page number + 50).
  const per = 9;
  const subs = Math.max(1, Math.ceil(city.sources.length / per));
  const s = Math.min(sub, subs);
  const rows = [blank(), line(` SOURCES: ${job.label} ${city.city.toUpperCase()}`, "y", "b"), blank()];
  city.sources.slice((s - 1) * per, s * per).forEach((t, i) => {
    const n = (s - 1) * per + i + 1;
    rows.push([seg(` [${n}] ${t}`.slice(0, 40), "w")]);
    if (t.length > 34) rows.push([seg(`     ${t.slice(34, 69)}`, "w")]);
  });
  return { rows, subs };
}

function ghostPage() {
  return { rows: [
    blank(),
    line(" GHOST QUOTES", "r", "k", { dh: true, flash: true }),
    blank(),
    line(" Signs a repair price may be haunted", "w"),
    rule("r"),
    line(" * A price far outside the range on", "y"),
    line("   this service, with no reason given", "y"),
    line(" * Pressure to sign today, at the door", "y"),
    line(" * Full payment asked before any work", "y"),
    line(" * No written estimate, no address,", "y"),
    line("   no business name on the paperwork", "y"),
    line(" * Storm chasers who just arrived in", "y"),
    line("   town after hail or a hurricane", "y"),
    blank(),
    line(" Ask for the price in writing. Get a", "c"),
    line(" second quote on big jobs. HVAC techs", "c"),
    line(" and electricians are licensed by the", "c"),
    line(" TDLR: check at tdlr.texas.gov.", "c"),
    blank(),
    line(" A high price is not always a scam. Old", "m"),
    line(" homes, access and parts can cost more.", "m"),
  ] };
}

function subtitlePage() {
  return { rows: [
    blank(),
    line(" SUBTITULOS  P888", "g", "k", { dh: true }),
    blank(),
    line(" Spanish pages are being built from the", "w"),
    line(" spec in .kiro/specs (task 7).", "w"),
    blank(),
    line(" Las paginas en espanol estan en", "c"),
    line(" construccion.", "c"),
  ] };
}

function creditsPage() {
  return { rows: [
    blank(),
    line(" SOURCES AND CREDITS", "y", "b"),
    blank(),
    line(" Price ranges: Texas Repair Costs", "w"),
    line(" (texasrepaircosts.com), compiled from", "w"),
    line(" cited cost guides, contractor price", "w"),
    line(" lists and public data. Each city page", "w"),
    line(" lists its own sources: add 50 to the", "w"),
    line(" page number, then press REVEAL.", "w"),
    blank(),
    line(` Data snapshot: ${EXTRACTED_AT}`, "c"),
    blank(),
    line(" Built by Summerlin Automation,", "g"),
    line(" El Paso, Texas.", "g"),
    line(" summerlinautomation.com", "g", "k", { href: "https://summerlinautomation.com" }),
    blank(),
    line(" Not a quote, not advice, no warranty.", "m"),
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
