// The teletext grid: 40 columns x 25 rows, seven colours plus black.
// A row is a list of segments: { t, fg, bg, dh, conceal, flash, href }.
export const COLS = 40;
export const ROWS = 25;
export const COLOURS = ["k", "r", "g", "y", "b", "m", "c", "w"];

export const seg = (t, fg = "w", bg = "k", extra = {}) => ({ t: String(t), fg, bg, ...extra });

// Pad or clip a row so it is exactly COLS cells wide. The last segment's
// background is carried to the edge, like a real teletext "new background" code.
export function fitRow(segs = []) {
  const out = [];
  let used = 0;
  for (const s of segs) {
    if (used >= COLS) break;
    const t = [...s.t].slice(0, COLS - used).join("");
    if (!t.length) continue;
    out.push({ ...s, t });
    used += [...t].length;
  }
  if (used < COLS) {
    const last = out[out.length - 1];
    out.push({ t: " ".repeat(COLS - used), fg: "w", bg: last && last.fillBg ? last.bg : "k" });
  }
  return out;
}

export function fitPage(rows) {
  const r = rows.slice(0, ROWS).map(fitRow);
  while (r.length < ROWS) r.push(fitRow([]));
  return r;
}

export const rowWidth = (row) => row.reduce((a, s) => a + [...s.t].length, 0);

// Right-align `right` against `left` inside `width` cells.
export function spread(left, right, width = COLS) {
  const l = [...left], r = [...right];
  const room = width - r.length - 1;
  const lt = l.length > room ? l.slice(0, Math.max(0, room - 1)).join("") + "." : l.join("");
  return lt + " ".repeat(Math.max(1, width - [...lt].length - r.length)) + right;
}

export const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
