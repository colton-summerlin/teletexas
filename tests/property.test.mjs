// Property-based tests using fast-check — task 8.
//
// Three properties:
//   P1. For any valid (page, sub) pair, every row is exactly COLS wide after fitRow.
//   P2. For any city page and sub-page, every dollar string on screen appears verbatim
//       in the source data ranges (price provenance).
//   P3. For any page, the dollar strings rendered in English and Spanish are identical.
//
// fast-check is a devDependency; it is never bundled into the deployed site.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import fc from "fast-check";

import { fitRow, rowWidth, COLS } from "../src/grid.js";
import { getPage, allPageNumbers } from "../src/pages.js";
import { setLang } from "../src/i18n.js";
import { buildCatalogue, rowRange } from "../tools/build-pages.mjs";

const raw = JSON.parse(readFileSync(new URL("../data/prices.json", import.meta.url)));
const cat = buildCatalogue(raw);

// All (page, sub) pairs in a flat array for sampling.
const ALL_PAGE_SUBS = [];
for (const n of allPageNumbers()) {
  const first = getPage(n, 1);
  const subs = first ? (first.subs || 1) : 1;
  for (let s = 1; s <= subs; s++) ALL_PAGE_SUBS.push([n, s]);
}

// Arbitrary: pick any index into ALL_PAGE_SUBS.
const arbPageSub = fc.integer({ min: 0, max: ALL_PAGE_SUBS.length - 1 })
  .map((i) => ALL_PAGE_SUBS[i]);

// Collect every $ token from rows returned by getPage.
function dollarTokens(rows) {
  return (rows.map((r) => r.map((s) => s.t).join("")).join("\n").match(/\$[\d,]+\+?/g) ?? []);
}

// All published dollar values from prices.json as strings (the same format money() uses).
const publishedDollars = new Set();
for (const page of raw.pages) {
  for (const row of page.rows) {
    for (const range of row.ranges ?? []) {
      publishedDollars.add("$" + Math.round(range.low).toLocaleString("en-US"));
      publishedDollars.add("$" + Math.round(range.high).toLocaleString("en-US"));
    }
  }
}

// ── P1: fitRow always produces exactly COLS cells ──────────────────────────
test("P1 (property): fitRow on any page row is exactly 40 cells wide", () => {
  setLang("en");
  fc.assert(
    fc.property(arbPageSub, ([n, s]) => {
      const page = getPage(n, s);
      if (!page) return true;
      for (const row of page.rows) {
        const w = rowWidth(fitRow(row));
        if (w !== COLS) return false;
      }
      return true;
    }),
    { numRuns: 200, seed: 42 }
  );
});

// ── P2: every displayed dollar value is a published value ──────────────────
test("P2 (property): every dollar string on any city page is a published value", () => {
  // Only test city pages (those that have price rows in the catalogue).
  const cityPageSubs = [];
  for (const job of cat.jobs) {
    for (const city of job.cities) {
      const first = getPage(city.page, 1);
      const subs = first ? (first.subs || 1) : 1;
      for (let s = 1; s <= subs; s++) cityPageSubs.push([city.page, s]);
    }
  }
  const arbCityPageSub = fc.integer({ min: 0, max: cityPageSubs.length - 1 })
    .map((i) => cityPageSubs[i]);

  setLang("en");
  fc.assert(
    fc.property(arbCityPageSub, ([n, s]) => {
      const page = getPage(n, s);
      if (!page) return true;
      for (const tok of dollarTokens(page.rows)) {
        // Strip trailing + for lookup
        const lookup = tok.replace(/\+$/, "");
        if (!publishedDollars.has(lookup)) return false;
      }
      return true;
    }),
    { numRuns: 300, seed: 42 }
  );
});

// ── P3: dollar strings identical in EN and ES on any page ──────────────────
test("P3 (property): dollar strings are identical in English and Spanish", () => {
  // Compare the full set of dollar tokens across ALL sub-pages for a page.
  // Sub-page counts may differ between languages (ES glosses can reflow items)
  // but the union of tokens must be identical.
  const arbPage = fc.integer({ min: 0, max: ALL_PAGE_SUBS.map(([n]) => n).filter((n, i, a) => a.indexOf(n) === i).length - 1 });
  const uniquePages = [...new Set(ALL_PAGE_SUBS.map(([n]) => n))];
  const arbPageIdx = fc.integer({ min: 0, max: uniquePages.length - 1 }).map((i) => uniquePages[i]);

  fc.assert(
    fc.property(arbPageIdx, (n) => {
      setLang("en");
      const enFirst = getPage(n, 1);
      const enSubs = enFirst ? (enFirst.subs || 1) : 1;
      const enTokens = [];
      for (let s = 1; s <= enSubs; s++) enTokens.push(...dollarTokens(getPage(n, s)?.rows ?? []));

      setLang("es");
      const esFirst = getPage(n, 1);
      const esSubs = esFirst ? (esFirst.subs || 1) : 1;
      const esTokens = [];
      for (let s = 1; s <= esSubs; s++) esTokens.push(...dollarTokens(getPage(n, s)?.rows ?? []));

      setLang("en");
      return enTokens.sort().join(",") === esTokens.sort().join(",");
    }),
    { numRuns: 300, seed: 42 }
  );
});
