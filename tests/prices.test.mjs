import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildCatalogue } from "../tools/build-pages.mjs";

const data = JSON.parse(readFileSync(new URL("../data/prices.json", import.meta.url)));
const cat = buildCatalogue(data);

test("every low and high shown is a number that a cited source published", () => {
  for (const job of cat.jobs) for (const c of job.cities) {
    const page = data.pages.find((p) => p.job === job.key && p.city === c.city);
    for (const r of c.rows) {
      const row = page.rows.find((x) => x.item === r.item);
      assert.ok(row.ranges.some((x) => x.low === r.range.low), `${c.city} ${r.item} low`);
      assert.ok(row.ranges.some((x) => x.high === r.range.high), `${c.city} ${r.item} high`);
      assert.ok(r.range.low <= r.range.high);
    }
  }
});

test("every city page links back to its live texasrepaircosts.com guide", () => {
  for (const job of cat.jobs) for (const c of job.cities) assert.match(c.url, /^https:\/\/texasrepaircosts\.com\//);
});
