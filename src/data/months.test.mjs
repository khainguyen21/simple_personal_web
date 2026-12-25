import assert from "node:assert/strict";
import { test } from "node:test";
import { groupByYear, monthName } from "./months.ts";

const entry = (month) => ({ month, note: month });

test("groups by year, newest first, whatever order entries are in", () => {
  const years = groupByYear(["2025-03", "2026-01", "2025-12", "2026-11"].map(entry));
  assert.deepEqual(years.map((y) => y.year), [2026, 2025]);
  assert.deepEqual(years[0].entries.map((e) => e.month), ["2026-11", "2026-01"]);
});
test("marks which of the twelve months are written", () => {
  const [year] = groupByYear(["2026-01", "2026-12"].map(entry));
  assert.equal(year.written.length, 12);
  assert.deepEqual(year.written.flatMap((w, i) => (w ? [i] : [])), [0, 11]);
});
test("a limit hides older entries but still counts them in the squares", () => {
  const years = groupByYear(["2026-01", "2026-12", "2025-05"].map(entry), 1);
  assert.equal(years.length, 1);
  assert.equal(years[0].entries.length, 1);
  assert.equal(years[0].written.filter(Boolean).length, 2);
});
test("no entries gives no years", () => assert.deepEqual(groupByYear([]), []));
test("rejects malformed and repeated months", () => {
  for (const bad of ["2026-13", "2026-00", "2026-1", "Dec 2026", ""]) {
    assert.throws(() => groupByYear([entry(bad)]), /should look like/);
  }
  assert.throws(() => groupByYear([entry("2026-05"), entry("2026-05")]), /listed twice/);
});
test("names months", () => {
  assert.equal(monthName("2026-01"), "Jan");
  assert.equal(monthName("2026-12"), "Dec");
});
