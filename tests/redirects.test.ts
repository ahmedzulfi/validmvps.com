import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

type Redirect = { source: string; destination: string; has?: unknown };
const { redirects } = JSON.parse(readFileSync("vercel.json", "utf8")) as { redirects: Redirect[] };
const pages = redirects.filter((r) => !r.has);
const sources = new Set(pages.map((r) => r.source));

const pageExists = (path: string) => {
  const p = path.replace(/^\/|\/$/g, "");
  return [`src/pages/${p}.astro`, `src/pages/${p}/index.astro`, `src/content/${p}.md`].some(existsSync)
    || path === "/blog/";
};

test("every old address goes straight to a page that exists", () => {
  for (const { source, destination } of pages) {
    assert.ok(pageExists(destination), `${source} goes to ${destination}, which has no page`);
    assert.ok(!sources.has(destination), `${source} goes to ${destination}, which redirects again`);
  }
});

test("no address is redirected twice, and all end in a slash", () => {
  assert.equal(sources.size, pages.length);
  for (const { source, destination } of pages) assert.ok(source.endsWith("/") && destination.endsWith("/"), source);
});
