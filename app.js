import { fitPage, fitRow, seg, COLS } from "./grid.js";
import { getPage, allPageNumbers, JOBS } from "./pages.js";
import { t, lang, toggleLang, loadLang } from "./i18n.js";

const screen = document.getElementById("screen");
const PAGES = allPageNumbers();
const state = { page: 100, sub: 1, subs: 1, typed: "", reveal: false, hold: false, searching: false };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function clock() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${DAYS[d.getDay()]} ${p(d.getDate())} ${MONTHS[d.getMonth()]} ${p(d.getHours())}:${p(d.getMinutes())}/${p(d.getSeconds())}`;
}

function headerRow(rolling) {
  const typed = (state.typed + "---").slice(0, 3);
  const shown = rolling ?? state.page;
  return fitRow([
    seg(`P${state.typed ? typed : state.page} `, "w"),
    seg("TELETEXAS ", "y"),
    seg(`${shown} `, rolling ? "g" : "w"),
    seg(clock(), "y"),
  ]);
}

function fastextRow() {
  const nextJob = JOBS.find((j) => j.base > state.page) || JOBS[0];
  // ftLabel content must be ≤8 chars so the 9th cell is always a space (no colour-key collision).
  const ftContent = (nextJob.ftLabel?.[lang] ?? nextJob.label.split(" ")[0]).slice(0, 8);
  return fitRow([
    seg(t("fastext.index"), "r", "k", { goto: 100 }),
    seg(ftContent.padEnd(9), "g", "k", { goto: nextJob.base }),
    seg(t("fastext.ghosts"), "y", "k", { goto: 666 }),
    seg(t("fastext.espanol"), "c", "k", { goto: 888 }),
    seg(state.subs > 1 ? `${state.sub}/${state.subs}` : "", "w"),
  ]);
}

function esc(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderRow(row, i, opts = {}) {
  let html = `<div class="row${opts.dh ? " dh" : ""}${opts.hidden ? " hidden" : ""}" data-r="${i}">`;
  for (const s of row) {
    const cls = [`f${s.fg}`, `b${s.bg}`];
    if (s.conceal && !state.reveal) cls.push("conceal");
    if (s.flash) cls.push("flash");
    if (s.goto || s.href) cls.push("link");
    const attr = s.goto ? ` data-goto="${s.goto}" role="link" tabindex="0"` : s.href ? ` data-href="${esc(s.href)}" role="link" tabindex="0"` : "";
    html += `<span class="${cls.join(" ")}"${attr}>${esc(s.t)}</span>`;
  }
  return html + "</div>";
}

function draw(rolling) {
  const page = getPage(state.page, state.sub) || getPage(100);
  state.subs = page.subs || 1;
  const body = fitPage([[], ...page.rows]).slice(1, 24);
  let html = renderRow(headerRow(rolling), 0);
  let skip = false;
  body.forEach((row, i) => {
    const dh = row.some((s) => s.dh);
    html += renderRow(row, i + 1, { dh, hidden: skip });
    skip = dh && !skip;
  });
  html += renderRow(fastextRow(), 24);
  screen.innerHTML = html;
  fit();
  screen.setAttribute("aria-label", `Teletext page ${state.page}${state.subs > 1 ? `, sub-page ${state.sub} of ${state.subs}` : ""}`);
  document.title = `P${state.page} TeleTexas`;
  document.documentElement.lang = lang;
  // Keep aria-pressed in sync for toggle buttons
  const revBtn = document.querySelector('[data-cmd="reveal"]');
  const holdBtn = document.querySelector('[data-cmd="hold"]');
  if (revBtn) revBtn.setAttribute("aria-pressed", String(state.reveal));
  if (holdBtn) holdBtn.setAttribute("aria-pressed", String(state.hold));
}

// Teletext cells are taller than they are wide. Size the font to fill 25 rows,
// then stretch the 40 columns across the tube, as a 4:3 set would.
function fit() {
  const box = screen.getBoundingClientRect();
  const h = (box.height / 25) * 0.88;
  screen.style.fontSize = `${h}px`;
  const row = screen.querySelector(".row");
  if (!row) return;
  let natural = 0;
  for (const sp of row.children) natural += sp.offsetWidth;
  natural = natural || 1;
  screen.style.setProperty("--sx", String(Math.min(2.4, box.width / natural)));
}
addEventListener("resize", () => fit());

// Real teletext decoders had to wait for the page to come round in the broadcast
// cycle, so the header counted through page numbers. We keep that ritual, briefly.
function go(num) {
  if (!PAGES.includes(num)) {
    state.typed = "";
    flashMessage(`P${num} NOT IN SERVICE`);
    return;
  }
  state.searching = true;
  screen.classList.add("static");
  let n = state.page, steps = 0;
  const target = num;
  const timer = setInterval(() => {
    n = n >= 899 ? 100 : n + 7;
    steps++;
    draw(steps > 7 ? target : n);
    if (steps > 7) {
      clearInterval(timer);
      state.page = target; state.sub = 1; state.typed = ""; state.reveal = false; state.searching = false;
      screen.classList.remove("static");
      history.replaceState(null, "", `#${target}`);
      draw();
    }
  }, 45);
}

function flashMessage(msg) {
  const page = getPage(state.page, state.sub) || getPage(100);
  draw();
  const r = screen.querySelector('[data-r="23"]');
  if (r) r.outerHTML = renderRow(fitRow([seg(" " + msg, "r", "k", { flash: true })]), 23);
  setTimeout(draw, 1600);
}

function digit(d) {
  if (state.searching) return;
  state.typed += d;
  if (state.typed.length === 3) go(Number(state.typed));
  else draw();
}

function step(delta) {
  const i = PAGES.indexOf(state.page);
  go(PAGES[(i + delta + PAGES.length) % PAGES.length]);
}

function act(cmd) {
  if (/^\d$/.test(cmd)) return digit(cmd);
  if (cmd === "up") return step(1);
  if (cmd === "down") return step(-1);
  if (cmd === "reveal") { state.reveal = !state.reveal; return draw(); }
  if (cmd === "hold") { state.hold = !state.hold; document.body.classList.toggle("held", state.hold); return draw(); }
  if (cmd === "sub") { state.sub = state.sub % state.subs + 1; return draw(); }
  if (cmd === "red") return go(100);
  if (cmd === "green") { const j = JOBS.find((x) => x.base > state.page) || JOBS[0]; return go(j.base); }
  if (cmd === "yellow") return go(666);
  if (cmd === "cyan") { toggleLang(); go(888); }
}

screen.addEventListener("click", (e) => {
  const t = e.target.closest("[data-goto],[data-href]");
  if (!t) return;
  if (t.dataset.goto) go(Number(t.dataset.goto));
  else window.open(t.dataset.href, "_blank", "noopener");
});
screen.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.dataset) e.target.click();
});
document.querySelectorAll("[data-cmd]").forEach((b) => b.addEventListener("click", () => act(b.dataset.cmd)));
document.addEventListener("keydown", (e) => {
  if (e.target.closest && e.target.closest("input,textarea")) return;
  const k = e.key.toLowerCase();
  const map = { arrowup: "up", arrowright: "up", arrowdown: "down", arrowleft: "down", r: "reveal", h: "hold", s: "sub", i: "red" };
  if (/^\d$/.test(k)) act(k);
  else if (map[k]) { e.preventDefault(); act(map[k]); }
});

// Rotating sub-pages, as broadcast: every 9 s unless HOLD is on.
setInterval(() => {
  if (!state.hold && !state.searching && state.subs > 1) { state.sub = state.sub % state.subs + 1; }
  if (!state.searching) draw();
}, 1000 * 9);
setInterval(() => { if (!state.searching) { const h = screen.querySelector('[data-r="0"]'); if (h) h.outerHTML = renderRow(headerRow(), 0); } }, 1000);

const start = Number(location.hash.slice(1));
if (PAGES.includes(start)) state.page = start;
loadLang();
draw();
