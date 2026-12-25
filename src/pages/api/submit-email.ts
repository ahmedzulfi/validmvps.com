import type { APIRoute } from "astro";
import { originOf } from "../../lib/lead-origin";
import { isEmail, saveLead } from "../../lib/leads";
import { clientIp, isRateLimited } from "../../lib/ratelimit";

// Email capture (guide gate, footer newsletter). Saved to the leads store.
export const prerender = false;

const JSON_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });

export const POST: APIRoute = async ({ request }) => {
  try {
    if (isRateLimited(`email:${clientIp(request)}`)) {
      return reply(429, { success: false, error: "Too many requests. Please try again in a minute." });
    }
    let body: any;
    try {
      body = await request.json();
    } catch {
      return reply(400, { success: false, error: "Invalid JSON request payload" });
    }
    const { email, source, website, hp } = body || {};
    if (website || hp) return reply(200, { success: true, message: "Subscription received" });

    if (!email || typeof email !== "string") return reply(400, { success: false, error: "Email is required" });
    const clean = email.toLowerCase().trim();
    if (!isEmail(clean)) return reply(400, { success: false, error: "Please enter a valid email address" });

    const from = typeof source === "string" ? source.slice(0, 100).replace(/[^\w-]/g, "") : "guide-gated-page";
    await saveLead({
      source: `Site: ${from || "email"}`,
      email: clean,
      ...originOf(body),
      country: request.headers.get("x-vercel-ip-country") || undefined,
    });
    return reply(200, { success: true, message: "Email saved successfully" });
  } catch (error: any) {
    console.error("API /api/submit-email error:", error?.message || error);
    return reply(500, {
      success: false,
      error: "Unable to save email at this time. Please contact us directly at ahmedzulfiqar.dev@gmail.com",
    });
  }
};

export const ALL: APIRoute = async () => reply(405, { success: false, error: "Method not allowed" });
