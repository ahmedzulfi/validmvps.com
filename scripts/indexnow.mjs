import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HOST = 'www.validmvps.studio';
const KEY = 'cfde1a367b3c4bff982bf5c24437a3a2';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_CANDIDATES = [
  path.join(__dirname, '../dist/sitemap-0.xml'),
  path.join(__dirname, '../dist/client/sitemap-0.xml'),
];

async function submitIndexNow() {
  if (process.env.VERCEL_ENV !== "production") {
    console.log("IndexNow skipped: not a production build.");
    return;
  }
  try {
    const SITEMAP_PATH = SITEMAP_CANDIDATES.find((candidate) =>
      fs.existsSync(candidate)
    );

    if (!SITEMAP_PATH) {
      console.error('Sitemap not found. Looked in:');
      for (const candidate of SITEMAP_CANDIDATES) {
        console.error(' -', candidate);
      }
      console.log('Please run `npm run build:dev` first.');
      process.exit(1);
    }

    const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf-8');
    const urlMatches = sitemapContent.match(/<loc>(.*?)<\/loc>/g);

    if (!urlMatches) {
      console.error('No URLs found in sitemap.');
      return;
    }

    const urlList = urlMatches.map(m => m.replace(/<\/?loc>/g, ''));

    console.log(`Submitting ${urlList.length} URLs to IndexNow from ${SITEMAP_PATH}...`);

    const endpoints = [
      "https://www.bing.com/indexnow",
      "https://api.indexnow.org/indexnow",
      "https://yandex.com/indexnow",
    ];
    const payload = JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    });

    let accepted = 0;
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
          },
          body: payload,
        });
        const errorText = await response.text();
        if (response.ok) {
          accepted += 1;
          console.log(`✅ ${endpoint} → ${response.status}`);
        } else {
          console.warn(
            `⚠️ ${endpoint} → ${response.status}: ${errorText.slice(0, 300)}`
          );
        }
      } catch (endpointError) {
        console.warn(`⚠️ Failed to reach ${endpoint}:`, endpointError?.message || endpointError);
      }
    }

    if (accepted > 0) {
      console.log(`IndexNow submission completed: ${accepted}/${endpoints.length} endpoints succeeded.`);
    } else {
      console.warn("IndexNow ping did not receive any 200 response (ignoring so build succeeds).");
    }
  } catch (error) {
    console.warn("Warning during IndexNow submission (non-fatal):", error);
  }
}

submitIndexNow();
