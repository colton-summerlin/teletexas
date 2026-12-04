// Bilingual rendering test: every page, in both English and Spanish.
//
// 1. No non-source-title row exceeds 40 columns (clipping guard).
// 2. The full set of dollar strings across all sub-pages of a page is identical
//    in English and Spanish. (Sub-page counts can differ when Spanish glosses
//    cause items to reflow — but the total dollar tokens must still match.)
//
// "Source title" pages are those whose number ends in 51-99 within a job hundred
// (e.g. 351, 356 ...). Their source strings are allowed to exceed 40 chars before
// fitRow clips them — that pre-existing exception is preserved from grid.test.mjs.

import { test } from "node:test";
import assert from "node:assert/strict";
import { rowWidth, COLS } from "../src/grid.js";
import { getPage, allPageNumbers } from "../src/pages.js";
import { setLang } from "../src/i18n.js";

// Dollar strings: any token matching $n,nnn or $n,nnn+ in a row's plain text.
function dollarStrings(rows) {
  const text = rows.map((r) => r.map((s) => s.t).join("")).join("\n");
  return text.match(/\$[\d,]+\+?/g) ?? [];
}

// Collect all dollar tokens across every sub-page of a given page number.
function allDollarsForPage(n) {
  const first = getPage(n, 1);
  const subs = first ? (first.subs || 1) : 1;
  const tokens = [];
  for (let s = 1; s <= subs; s++) {
    tokens.push(...dollarStrings(getPage(n, s).rows));
  }
  return tokens.sort();
}

// A source-title page has a page number whose offset within its job's hundred
// is between 51 and 99 (e.g. 351 for AC in El Paso sources).
function isSourcePage(num) {
  const offset = num % 100;
  return offset >= 51 && offset <= 99;
}

const pages = allPageNumbers();

test("every page renders without clipping in English", () => {
  setLang("en");
  for (const n of pages) {
    const first = getPage(n, 1);
    assert.ok(first, `page ${n} exists`);
    for (let s = 1; s <= (first.subs || 1); s++) {
      const pageRows = getPage(n, s).rows;
      if (!isSourcePage(n)) {
        pageRows.forEach((row, i) => {
          const w = rowWidth(row);
          assert.ok(
            w <= COLS,
            `EN page ${n}/${s} row ${i} is ${w} wide: "${row.map((x) => x.t).join("")}"`
          );
        });
      }
    }
  }
});

test("every page renders without clipping in Spanish", () => {
  setLang("es");
  for (const n of pages) {
    const first = getPage(n, 1);
    assert.ok(first, `page ${n} exists in ES`);
    for (let s = 1; s <= (first.subs || 1); s++) {
      const pageRows = getPage(n, s).rows;
      if (!isSourcePage(n)) {
        pageRows.forEach((row, i) => {
          const w = rowWidth(row);
          assert.ok(
            w <= COLS,
            `ES page ${n}/${s} row ${i} is ${w} wide: "${row.map((x) => x.t).join("")}"`
          );
        });
      }
    }
  }
  setLang("en"); // restore
});

test("dollar strings are identical in English and Spanish on every page", () => {
  // Compare the complete set of dollar tokens across all sub-pages.
  // Sub-page counts may differ (Spanish glosses can reflow items) but
  // the union of tokens across all subs must be identical.
  for (const n of pages) {
    setLang("en");
    const enDollars = allDollarsForPage(n);

    setLang("es");
    const esDollars = allDollarsForPage(n);

    setLang("en");
    assert.deepEqual(
      enDollars,
      esDollars,
      `page ${n} dollar strings differ:\n  EN: ${enDollars}\n  ES: ${esDollars}`
    );
  }
  setLang("en"); // restore to English for any subsequent tests
});
