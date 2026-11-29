import { test } from "node:test";
import assert from "node:assert/strict";
import { getPage, allPageNumbers } from "../src/pages.js";

// A double-height row covers the row below it, so that row must be empty.
test("the row under every double-height row is blank", () => {
  for (const n of allPageNumbers()) {
    const p = getPage(n, 1);
    for (let s = 1; s <= (p.subs || 1); s++) {
      const rows = getPage(n, s).rows;
      rows.forEach((r, i) => {
        if (r.some((x) => x.dh)) {
          const next = rows[i + 1] || [];
          assert.equal(next.map((x) => x.t).join("").trim(), "", `page ${n}/${s} row ${i + 1} is hidden under a double-height row`);
        }
      });
    }
  }
});
