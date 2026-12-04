// Bilingual rendering test: every page, in both English and Spanish.
//
// 1. No non-source-title row exceeds 40 columns (clipping guard).
// 2. Every dollar string that appears on an EN page appears unchanged on the ES page.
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
      // Raw rows (before fitPage) must not exceed COLS on content pages
      if (!isSourcePage(n)) {
        pageRows.forEach((row, i) => {
          const w = rowWidth(row);
          assert.ok(
            w <= COLS,
            `EN page ${n}/${s} row ${i} is ${w} wide: "${row.map((x) => x.t).join("")}"`
          );
        });
      }
      // fitPage width checked in grid.test.mjs; nothing extra needed here.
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
  for (const n of pages) {
    setLang("en");
    const enFirst = getPage(n, 1);
    const enSubs = enFirst ? (enFirst.subs || 1) : 1;

    setLang("es");
    const esFirst = getPage(n, 1);
    const esSubs = esFirst ? (esFirst.subs || 1) : 1;

    const maxSubs = Math.max(enSubs, esSubs);
    for (let s = 1; s <= maxSubs; s++) {
      setLang("en");
      const enRows = getPage(n, Math.min(s, enSubs)).rows;
      setLang("es");
      const esRows = getPage(n, Math.min(s, esSubs)).rows;

      const enDollars = dollarStrings(enRows).sort();
      const esDollars = dollarStrings(esRows).sort();

      assert.deepEqual(
        enDollars,
        esDollars,
        `page ${n}/${s} dollar strings differ:\n  EN: ${enDollars}\n  ES: ${esDollars}`
      );
    }
  }
  setLang("en"); // restore to English for any subsequent tests
});
