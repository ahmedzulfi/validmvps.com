import type { APIRoute } from "astro";
import { originOf } from "../../lib/lead-origin";
import { saveLead } from "../../lib/leads";
import { clientIp, isRateLimited } from "../../lib/ratelimit";

export const prerender = false;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const OPTIONS = {
  stage: ["idea", "lovable", "replit", "other-code", "live-product"],
  service: ["mvp-development", "lovable-export", "replit-migration", "not-sure"],
  market: ["qatar", "saudi-arabia", "united-arab-emirates", "united-states", "united-kingdom", "elsewhere"],
  budget: ["export-1499", "mvp-3999", "larger-15000", "not-sure"],
} as const;

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function reply(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function pick<T extends readonly string[]>(value: unknown, allowed: T): T[number] | "" {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T[number])
    : "";
}

export const POST: APIRoute = async ({ request }) => {
  try {
    if (isRateLimited(`brief:${clientIp(request)}`, 3)) {
      return reply(429, { success: false, error: "Too many requests. Please try again in a minute." });
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return reply(400, { success: false, error: "Invalid request." });
    }

    // Honeypot: bots fill the hidden field. Pretend success, store nothing.
    if (body.website) return reply(200, { success: true });

    const name = text(body.name, 120);
    const email = text(body.email, 254).toLowerCase();
    const company = text(body.company, 160);
    const message = text(body.message, 4000);
    const source = text(body.source, 100).replace(/[^\w-]/g, "");

    if (!name) return reply(400, { success: false, error: "Please add your name." });
    if (!EMAIL_RE.test(email)) return reply(400, { success: false, error: "Please enter a valid email address." });
    if (message.length < 20) {
      return reply(400, { success: false, error: "Please tell us a little more about the project (20 characters or more)." });
    }
    if (body.consent !== true) {
      return reply(400, { success: false, error: "Please confirm we can store your brief so we can reply." });
    }

    await saveLead({
      source: "Site: project-brief",
      email,
      name,
      company: company || undefined,
      need: message,
      answers: {
        stage: pick(body.stage, OPTIONS.stage),
        service: pick(body.service, OPTIONS.service),
        market: pick(body.market, OPTIONS.market),
        budget: pick(body.budget, OPTIONS.budget),
        formSource: source,
      },
      ...originOf(body),
      country: request.headers.get("x-vercel-ip-country") || undefined,
    });

    return reply(200, { success: true });
  } catch (error: any) {
    // Log server-side only; never leak connection details to the client.
    console.error("API /api/submit-brief error:", error?.message || error);
    return reply(500, {
      success: false,
      error: "We couldn't save your brief right now. Please email ahmedzulfiqar.dev@gmail.com instead.",
    });
  }
};

export const ALL: APIRoute = async () =>
  reply(405, { success: false, error: "Method not allowed" });
