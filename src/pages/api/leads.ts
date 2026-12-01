import type { APIRoute } from "astro";
import { listLeads } from "../../lib/leads";

/**
 * GET /api/leads?since=<ISO date> — read stored sign-ups.
 *
 * Only answers on *.vercel.app deployment URLs, which Vercel Authentication
 * protects (only Ahmed's Vercel account can open them). On the public domain
 * it returns 404, so nobody else can read leads.
 */
export const prerender = false;

const JSON_HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };

export const GET: APIRoute = async ({ request, url }) => {
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host).toLowerCase();
  if (!host.endsWith(".vercel.app")) {
    return new Response("Not found", { status: 404 });
  }
  const sinceParam = url.searchParams.get("since");
  const since = sinceParam ? new Date(sinceParam) : undefined;
  if (since && isNaN(+since)) {
    return new Response(JSON.stringify({ error: "bad since" }), { status: 400, headers: JSON_HEADERS });
  }
  try {
    const leads = await listLeads(since);
    return new Response(JSON.stringify({ count: leads.length, leads }), { status: 200, headers: JSON_HEADERS });
  } catch (error: any) {
    console.error("API /api/leads error:", error?.message || error);
    return new Response(JSON.stringify({ error: "read failed" }), { status: 500, headers: JSON_HEADERS });
  }
};
