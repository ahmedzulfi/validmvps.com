import test from "node:test";
import assert from "node:assert/strict";
import { writeDraft, draftText, needs, shapes, type Need, type Shape, type Stage } from "../src/lib/plan-draft.ts";
import { dueDate, dayName, isPaused } from "../src/lib/due.ts";
import { cleanLink, checkFields } from "../src/lib/lead-form.ts";

const allNeeds = Object.keys(needs) as Need[];
const stages: Stage[] = ["idea", "prototype", "live", "paying"];

test("every combination gives a complete draft with only published prices", () => {
  const prices = new Set(["From $3,999", "$3,999 to $8,999", "$15,000 to $40,000"]);
  let n = 0;
  for (const shape of Object.keys(shapes) as Shape[]) {
    for (const stage of stages) {
      for (let mask = 0; mask < 1 << allNeeds.length; mask++) {
        const picked = allNeeds.filter((_, i) => mask & (1 << i));
        const d = writeDraft({ shape, stage, needs: picked });
        n++;
        const at = `${shape}/${stage}/${picked}`;
        assert.ok(d.first.length >= 3 && d.first.length <= 6, at);
        assert.ok(d.later.length >= 2, at);
        assert.ok(d.stack.length >= 2, at);
        assert.ok(d.risks.length >= 1 && d.risks.length <= 4, at);
        assert.ok(prices.has(d.cost), at);
        // Weeks run 1..N with no gap or overlap, and N is 4 to 8.
        let next = 1;
        for (const w of d.weeks) {
          const [from, to = from] = w.when.match(/\d+/g)!.map(Number);
          assert.equal(from, next, `${at}: ${JSON.stringify(d.weeks)}`);
          assert.ok(to >= from, at);
          next = to + 1;
        }
        assert.ok(next - 1 >= 4 && next - 1 <= 8, at);
        assert.ok(!/undefined|NaN/.test(draftText(d)), at);
      }
    }
  }
  assert.equal(n, 6 * 4 * 256);
});

test("due dates follow the pause", () => {
  const now = new Date("2026-12-24T10:00:00Z");
  assert.equal(+dueDate(48, null, now), +new Date("2026-12-26T10:00:00Z"));
  assert.equal(+dueDate(48, "2027-01-05", now), +new Date("2027-01-07T04:00:00Z"));
  assert.equal(+dueDate(24, "2027-01-05", new Date("2027-01-09T00:00:00Z")), +new Date("2027-01-10T00:00:00Z"));
  assert.equal(isPaused("2027-01-05", now), true);
  assert.equal(isPaused("2027-01-05", new Date("2027-01-06T00:00:00Z")), false);
  assert.equal(dayName(new Date("2027-01-07T04:00:00Z"), "UTC"), "Thursday 7 January");
});

test("links and required fields", () => {
  assert.equal(cleanLink("myapp.com"), "https://myapp.com/");
  assert.equal(cleanLink("http://a.lovable.app/x"), "http://a.lovable.app/x");
  assert.equal(cleanLink(""), "");
  for (const bad of ["javascript:alert(1)", "not a link", "localhost", "ftp://x.com", "a..b"]) assert.equal(cleanLink(bad), null, bad);
  const f = (o: Record<string, string>) => checkFields((k) => o[k] ?? "", ["email", "need"]);
  assert.equal(f({ email: "a@b.co" })?.name, "need");
  assert.equal(f({ email: "a@b", need: "x" })?.name, "email");
  assert.equal(f({ email: "a@b.co", need: "x", link: "nope" })?.name, "link");
  assert.equal(f({ email: "a@b.co", need: "x", link: "b.co" }), null);
});
