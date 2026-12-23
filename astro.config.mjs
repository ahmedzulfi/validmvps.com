// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { readFileSync } from "node:fs";

// Real publish dates for blog posts, so the sitemap never claims every page changed on every build.
const POST_DATES = Object.fromEntries(
  [
    ...readFileSync(new URL("./src/data/posts.ts", import.meta.url), "utf8").matchAll(
      /id:\s*"([^"]+)"[\s\S]*?publishDate:\s*"([\d-]+)"(?:,\s*updatedDate:\s*"([\d-]+)")?/g,
    ),
  ].map(([, id, published, updated]) => [`/blog/${id}/`, updated ?? published]),
);

const CANNIBAL_REDIRECTS = {
  "/services/saas-app-development-services/":
    "/services/saas-app-development/",
  "/services/saas-application-development/":
    "/services/saas-app-development/",
  "/services/saas-application-development-solutions/":
    "/services/saas-app-development/",
  "/services/saas-development-agency-london/": "/london/saas-development/",
  "/services/saas-development-company-london/": "/london/saas-development/",
  "/services/mvp-development-agency-qatar/": "/qatar/mvp-development/",
  "/best-mvp-development-company-in/qatar/": "/qatar/mvp-development/",
  "/services/saas-development-agency-uk/": "/uk/saas-development/",
  "/services/saas-development-company-uk/": "/uk/saas-development/",
  "/services/saas-development-abu-dhabi/": "/abu-dhabi/saas-development/",
  "/about-mvp-development/": "/about/",
  "/services/mvp-development-services/": "/services/mvp-development/",
  "/service/": "/services/",
  "/branding/": "/brand/",
  "/services/prototype-to-production/": "/replit-to-production/",
  "/services/migration-service/": "/replit-to-production/",
  "/services/saas-development-agency/": "/services/saas-app-development/",
  "/services/saas-development-ai/": "/services/saas-app-development/",
  "/services/saas-development-consulting/": "/services/saas-app-development/",
  "/services/saas-development-course/": "/services/saas-app-development/",
  "/services/saas-development-cycle/": "/services/saas-app-development/",
  "/services/saas-custom-development/": "/services/saas-app-development/",
  "/services/saas-app-development-cost/": "/blog/saas-app-development-cost/",
  "/services/saas-development-company-saudi-arabia/": "/saudi-arabia/mvp-development/",
  "/blog/how-to-export-lovable-code-host-anywhere/":
    "/blog/export-lovable-to-github-production/",
  "/blog/supabase-rls-lovable-hardening/":
    "/blog/export-lovable-to-github-production/",
};

// Off-market geo pages: kept live but noindexed, so keep them out of the sitemap.
const NOINDEX_PAGES = new Set([
  "/services/saas-development-company-india/",
  "/services/saas-development-company-bangalore/",
  "/london/saas-development/",
]);

/** @param {string} page */
function sitemapInclude(page) {
  if (page.includes("future-of-3d-treatment-planning")) return false;
  if (/\/blog\/\d+\/?$/.test(page)) return false;
  const path = new URL(page).pathname;
  if (path in CANNIBAL_REDIRECTS) return false;
  if (NOINDEX_PAGES.has(path)) return false;
  return true;
}

export default defineConfig({
  site: "https://www.validmvps.studio",
  trailingSlash: "always",
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: [
          "**/.vercel/**",
          "**/dist/**",
          "**/.git/**",
          "**/.astro/**",
          "**/node_modules/**",
        ],
      },
    },
  },
  integrations: [
    sitemap({
      filter: sitemapInclude,
      serialize(item) {
        const date = POST_DATES[new URL(item.url).pathname];
        if (date) item.lastmod = new Date(date).toISOString();
        else delete item.lastmod;
        return item;
      },
    }),
  ],
});
