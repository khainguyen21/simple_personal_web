import assert from "node:assert/strict";
import { test } from "node:test";
import { yearLabel } from "./dates.ts";

test("no end date means it is still going", () => {
  assert.equal(yearLabel({ from: "2026-09" }), "2026 – now");
});
test("starting and ending in one year shows that year once", () => {
  assert.equal(yearLabel({ from: "2025-01", to: "2025-05" }), "2025");
  assert.equal(yearLabel({ from: "2026", to: "2026" }), "2026");
});
test("spanning years shows both", () => {
  assert.equal(yearLabel({ from: "2024-09", to: "2026-05" }), "2024 – 2026");
});
