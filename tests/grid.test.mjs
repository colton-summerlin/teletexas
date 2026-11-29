import { test } from "node:test";
import assert from "node:assert/strict";
import { fitPage, rowWidth, COLS, ROWS } from "../src/grid.js";
import { getPage, allPageNumbers } from "../src/pages.js";

test("every page and sub-page renders to exactly 40 x 25 cells", () => {
  for (const n of allPageNumbers()) {
    const first = getPage(n, 1);
    assert.ok(first, `page ${n} exists`);
    for (let s = 1; s <= (first.subs || 1); s++) {
      const rows = fitPage([[], ...getPage(n, s).rows]);
      assert.equal(rows.length, ROWS, `page ${n}/${s} rows`);
      rows.forEach((r, i) => assert.equal(rowWidth(r), COLS, `page ${n}/${s} row ${i} width`));
    }
  }
});

test("content never silently overflows a row (no text clipped except long source titles)", () => {
  for (const n of allPageNumbers()) {
    const p = getPage(n, 1);
    for (let s = 1; s <= (p.subs || 1); s++) {
      for (const row of getPage(n, s).rows) {
        const w = rowWidth(row);
        const isSource = n % 100 > 50;
        if (!isSource) assert.ok(w <= COLS, `page ${n}/${s} row is ${w} wide: ${row.map((x) => x.t).join("")}`);
      }
    }
  }
});
