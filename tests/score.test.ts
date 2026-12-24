import test from "node:test";
import assert from "node:assert/strict";
import { questions, readScore, reportText, CAP, type Answers } from "../src/lib/ship-score.ts";

const best: Answers = Object.fromEntries(questions.map((q) => [q.id, (q.options.find((o) => o.earns === 1) ?? q.options[0]).id]));

test("12 questions, points add up to 100, ids are unique", () => {
  assert.equal(questions.length, 12);
  assert.equal(questions.reduce((n, q) => n + (q.points ?? 0), 0), 100);
  assert.equal(new Set(questions.map((q) => q.id)).size, 12);
  for (const q of questions) {
    assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length);
    if (q.points) for (const k of ["risk", "good", "why", "check", "fix"] as const) assert.ok(q[k], `${q.id}.${k}`);
    if (q.points) assert.ok(q.options.every((o) => o.earns !== undefined), q.id);
    for (const t of Object.keys(q.tool ?? {})) assert.ok(questions[0].options.some((o) => o.id === t), t);
  }
});

test("all good is 100, all unknown is 0", () => {
  assert.equal(readScore(best).score, 100);
  assert.equal(readScore(best).gaps.length, 0);
  const worst = Object.fromEntries(questions.map((q) => [q.id, (q.options.find((o) => o.earns === 0) ?? q.options[0]).id]));
  assert.equal(readScore(worst).score, 0);
  assert.equal(readScore(worst).gaps.length, 10);
});

test("not taking payments or having no admin page doesn't cost points", () => {
  const r = readScore({ ...best, payments: "na", admin: "na" });
  assert.equal(r.score, 100);
  assert.equal(r.gaps.length, 0);
});

test("a confirmed serious problem caps the score and comes first", () => {
  for (const [id, bad] of [["privacy", "yes"], ["rules", "none"], ["keys", "yes"], ["admin", "yes"]]) {
    const r = readScore({ ...best, backups: "unsure", errors: "unsure", [id]: bad });
    assert.ok(r.score <= CAP);
    assert.equal(r.gaps[0].id, id);
  }
  // Not checked is a risk, but it doesn't cap.
  assert.ok(readScore({ ...best, keys: "unsure" }).score > CAP);
});

test("an app with something serious unchecked never reads as ready", () => {
  for (const [id, answer] of [["privacy", "think"], ["rules", "some"], ["keys", "think"], ["admin", "unsure"]]) {
    const r = readScore({ ...best, [id]: answer });
    assert.ok(r.score >= 70);
    assert.equal(r.verdict, "Close");
  }
  assert.equal(readScore({ ...best, limits: "no" }).verdict, "Ready for real users");
});

test("every single answer gives a sane result and report", () => {
  for (const q of questions) for (const o of q.options) for (const tool of questions[0].options) {
    const a = { ...best, tool: tool.id, [q.id]: o.id };
    const r = readScore(a);
    assert.ok(r.done && r.score >= 0 && r.score <= 100);
    assert.ok(!/undefined|NaN|null/.test(reportText(a)));
    if (o.earns !== undefined && o.earns !== null && o.earns < 1) assert.ok(r.score < 100);
  }
  assert.equal(readScore({}).done, false);
});
