import assert from "node:assert/strict";
import { test } from "node:test";
import { isPrivateHost, leadPrefix, originOf } from "../src/lib/lead-origin.ts";
import { leadEmail, notifyOwner } from "../src/lib/notify.ts";

const lead = {
  id: "abc",
  createdAt: "2026-01-01T00:00:00.000Z",
  source: "Site: project-brief",
  email: "dana@example.com",
  name: "Dana\r\nBcc: x@example.com",
  need: "Help with my app",
  answers: { stage: "lovable", budget: "", unticked: ["a", "b"], builtWith: "replit" },
  page: "/contact/",
};
const env = { RESEND_API_KEY: "k", VERCEL_ENV: "production" };

test("sign-ups are readable only on the deployment's own protected URLs", () => {
  const e = { VERCEL_URL: "app-abc-team.vercel.app", VERCEL_BRANCH_URL: "app-git-main-team.vercel.app" };
  assert.equal(isPrivateHost("app-abc-team.vercel.app", e), true);
  assert.equal(isPrivateHost("APP-git-main-team.vercel.app:443", e), true);
  for (const host of ["app.vercel.app", "www.example.com", "x.vercel.app", ""]) assert.equal(isPrivateHost(host, e), false);
  assert.equal(isPrivateHost("app-abc-team.vercel.app", {}), false);
});

test("previews never write into the real sign-ups", () => {
  assert.equal(leadPrefix("production"), "leads/");
  for (const e of ["preview", "development", undefined]) assert.equal(leadPrefix(e), "leads-preview/");
});

test("origin keeps known tags and drops the rest", () => {
  assert.deepEqual(originOf({ page: " /guide/ ", ref: "https://google.com/", utm: { utm_source: "x", evil: "y", utm_term: 3 } }), {
    page: "/guide/", ref: "https://google.com/", utm: { utm_source: "x" },
  });
  assert.deepEqual(originOf({ utm: "nope", page: 4 }), { page: undefined, ref: undefined, utm: undefined });
});

test("the email is readable and its subject stays on one line", () => {
  const mail = leadEmail(lead);
  assert.ok(!/[\r\n]/.test(mail.subject));
  assert.match(mail.subject, /\(project brief\)$/);
  assert.match(mail.text, /^Form: project brief\n/);
  assert.match(mail.text, /\nbuilt with: replit\n/);
  assert.match(mail.text, /What they wrote:\nHelp with my app/);
  assert.match(mail.text, /unticked: a, b/);
  assert.ok(!mail.text.includes("budget"));
});

test("email goes out once per sign-up and replies reach the visitor", async () => {
  let call: any;
  const send = (async (url: string, init: any) => ((call = { url, init }), new Response("{}"))) as any;
  assert.equal(await notifyOwner(lead, env, send), "sent");
  assert.equal(call.init.headers["Idempotency-Key"], "lead/abc");
  assert.deepEqual(JSON.parse(call.init.body).reply_to, ["dana@example.com"]);
});

test("no key, a refusal or a crash never breaks the form", async () => {
  assert.equal(await notifyOwner(lead, {}, (() => assert.fail()) as any), "off");
  assert.equal(await notifyOwner(lead, env, (async () => new Response("", { status: 500 })) as any), "failed");
  assert.equal(await notifyOwner(lead, env, (async () => { throw new Error("down"); }) as any), "failed");
});

test("every component used in the layout is imported", async () => {
  const { readFile } = await import("node:fs/promises");
  const src = await readFile(new URL("../src/layouts/Layout.astro", import.meta.url), "utf8");
  const [, front, page] = src.split(/^---$/m);
  const used = new Set([...page.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]));
  for (const name of used) assert.match(front, new RegExp(`import .*\\b${name}\\b`), `${name} is not imported`);
});
