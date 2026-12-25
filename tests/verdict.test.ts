import test from "node:test";
import assert from "node:assert/strict";
import { brokeOptions, codeOptions, firstRead, userOptions, type Broke, type Code, type Users } from "../src/lib/first-read.ts";
import { shotList, worries, type Worry } from "../src/lib/shot-list.ts";

test("nothing broken means keep, whoever uses it", () => {
  for (const users of Object.keys(userOptions) as Users[]) assert.equal(firstRead({ code: "github", users, broke: ["none"] }).lean, "Keep it");
});
test("an app with real users is never told to start over", () => {
  for (const users of ["live", "paying"] as Users[])
    assert.equal(firstRead({ code: "builder", users, broke: ["login", "data", "pay", "slow", "loop", "stuck"] }).lean, "Fix it");
});
test("tangled and unused leans to a rebuild at the launch price", () => {
  const read = firstRead({ code: "builder", users: "none", broke: ["loop", "stuck"] });
  assert.equal(read.lean, "Rebuild it");
  assert.equal(read.next.price, "$3,999");
});
test("one broken part inside the builder is an export", () => {
  const read = firstRead({ code: "builder", users: "testers", broke: ["pay"] });
  assert.deepEqual([read.lean, read.next.price], ["Fix it", "From $1,499"]);
});
test("every combination gives 2 to 3 reasons and 3 to 4 checks", () => {
  const ids = Object.keys(brokeOptions).filter((x) => x !== "none") as Broke[];
  for (const code of Object.keys(codeOptions) as Code[])
    for (const users of Object.keys(userOptions) as Users[])
      for (let mask = 0; mask < 64; mask++) {
        const r = firstRead({ code, users, broke: ids.filter((_, i) => mask & (1 << i)) });
        assert.ok(r.reasons.length >= 2 && r.reasons.length <= 3, JSON.stringify({ code, users, mask, r }));
        assert.ok(r.checks.length >= 3 && r.checks.length <= 4);
        assert.equal(new Set(r.reasons).size, r.reasons.length);
      }
});
test("every teardown is exactly five minutes with one part in focus", () => {
  for (const worry of Object.keys(worries) as Worry[]) {
    const shots = shotList(worry);
    assert.equal(shots.reduce((sum, s) => sum + s.seconds, 0), 300);
    assert.equal(shots.filter((s) => s.main).length, 1);
    assert.equal(shots.at(-1)!.at, "4:30");
  }
});
