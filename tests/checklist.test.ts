import test from "node:test";
import assert from "node:assert/strict";
import { checks, groups, listText, readList } from "../src/lib/launch-checklist.ts";

test("40 checks, ten in each group, ten must-haves, ids unique", () => {
  assert.equal(checks.length, 40);
  for (const g of groups) assert.equal(g.checks.length, 10, g.id);
  assert.equal(checks.filter((c) => c.must).length, 10);
  assert.equal(new Set(checks.map((c) => c.id)).size, 40);
  for (const c of checks) assert.ok(c.title && c.test && c.prompt && !/[—–]/.test(c.title + c.test + c.prompt + (c.note ?? "")), c.id);
});

test("must-haves come first and the count follows the ticks", () => {
  const start = readList({ done: [], skip: [] });
  assert.equal(start.count, 0);
  assert.ok(start.left.slice(0, 10).every((c) => c.must));
  assert.equal(start.status, "10 must-haves left");
  const musts = checks.filter((c) => c.must).map((c) => c.id);
  assert.equal(readList({ done: musts, skip: [] }).status, "Must-haves done");
  assert.equal(readList({ done: checks.map((c) => c.id), skip: [] }).status, "Ready to launch");
});

test("skipping payments takes the group out, ticked or not", () => {
  const r = readList({ done: ["webhook", "keys"], skip: ["payments"] });
  assert.equal(r.total, 30);
  assert.equal(r.count, 1);
  assert.ok(!r.left.some((c) => groups[1].checks.includes(c)));
  assert.ok(!listText({ done: [], skip: ["payments"] }).includes("PAYMENTS"));
});

test("the text has every check and its tick", () => {
  const text = listText({ done: ["privacy"], skip: [] });
  assert.equal(text.match(/^\[.\] /gm)?.length, 40);
  assert.equal(text.match(/^\[x\] /gm)?.length, 1);
  assert.ok(!/undefined|null/.test(text));
});
