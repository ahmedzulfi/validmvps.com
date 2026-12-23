import type { APIRoute } from "astro";
import { originOf } from "../../lib/lead-origin";
import { cleanAnswers, isEmail, saveLead, text } from "../../lib/leads";
import { clientIp, isRateLimited } from "../../lib/ratelimit";

/**
 * POST /api/lead — one endpoint for every lead magnet page.
 * Body: { email, name?, company?, link?, need?, magnet?, source?, answers?, page?, ref?, utm?, website? (honeypot) }
 */
export const prerender = false;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });

export const POST: APIRoute = async ({ request }) => {
  try {
    if (isRateLimited(`lead:${clientIp(request)}`, 6)) {
      return reply(429, { success: false, error: "Too many requests. Please try again in a minute." });
    }
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return reply(400, { success: false, error: "Invalid request." });
    }
    if (body.website || body.hp) return reply(200, { success: true });

    const email = text(body.email, 254).toLowerCase();
    if (!isEmail(email)) return reply(400, { success: false, error: "Please enter a valid email address." });

    const magnet = text(body.magnet, 60).replace(/[^\w-]/g, "");
    const source = text(body.source, 80) || (magnet ? `Content: ${magnet}` : "Site: form");

    await saveLead({
      source,
      magnet: magnet || undefined,
      email,
      name: text(body.name, 120) || undefined,
      company: text(body.company, 160) || undefined,
      link: text(body.link, 500) || undefined,
      need: text(body.need, 4000) || undefined,
      answers: cleanAnswers(body.answers),
      ...originOf(body),
      country: request.headers.get("x-vercel-ip-country") || undefined,
    });
    return reply(200, { success: true });
  } catch (error: any) {
    console.error("API /api/lead error:", error?.message || error);
    return reply(500, {
      success: false,
      error: "We couldn't save that right now. Please email ahmedzulfiqar.dev@gmail.com instead.",
    });
  }
};

export const ALL: APIRoute = async () => reply(405, { success: false, error: "Method not allowed" });
