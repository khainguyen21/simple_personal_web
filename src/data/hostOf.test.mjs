import assert from "node:assert/strict";
import { test } from "node:test";
import { hostOf } from "./hostOf.ts";

test("a web link shows its site, without www", () => {
  assert.equal(hostOf("https://www.evc.edu/"), "evc.edu");
  assert.equal(hostOf("https://devpost.com/software/robo-jab"), "devpost.com");
});
test("a page on this site shows its path", () => {
  assert.equal(hostOf("/journal"), "/journal");
});
test("an email link shows the address", () => {
  assert.equal(hostOf("mailto:me@example.com"), "me@example.com");
});
test("a PDF on this site shows PDF", () => {
  assert.equal(hostOf("/hong-khai-nguyen-resume.pdf"), "PDF");
});
