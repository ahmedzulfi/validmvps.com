import { get, list, put } from "@vercel/blob";
import { leadPrefix } from "./lead-origin";
import { notifyOwner } from "./notify";

/**
 * Lead storage for every form on the site.
 *
 * Each sign-up is one private JSON file in the Vercel Blob store
 * "validmvps-leads" (env BLOB_READ_WRITE_TOKEN), under leads/YYYY-MM-DD/.
 * Previews write to leads-preview/ so tests never mix with real sign-ups.
 * Each save also emails the owner (src/lib/notify.ts); GET /api/leads lists them.
 */

export type Lead = {
  id: string;
  createdAt: string;
  /** Where it came from, e.g. "Content: week1-audit", "Site: project-brief". */
  source: string;
  /** Lead magnet id from Content OS, if any (week1-audit, ai-build-plan, ...). */
  magnet?: string;
  name?: string;
  email: string;
  company?: string;
  link?: string;
  need?: string;
  /** Any other form answers (stage, budget, score, builtWith, ...). */
  answers?: Record<string, unknown>;
  page?: string;
  /** The site that sent the visitor, and any campaign tags. */
  ref?: string;
  utm?: Record<string, string>;
  country?: string;
};

const prefix = () => leadPrefix(process.env.VERCEL_ENV);

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function isEmail(value: string): boolean {
  return value.length >= 5 && value.length <= 254 && EMAIL_RE.test(value);
}

export function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Keep only small, flat answer values so nobody can stuff the store. */
export function cleanAnswers(value: unknown): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return out;
  for (const [k, v] of Object.entries(value as Record<string, unknown>).slice(0, 40)) {
    const key = k.replace(/[^\w-]/g, "").slice(0, 40);
    if (!key) continue;
    if (typeof v === "string") out[key] = v.slice(0, 2000);
    else if (typeof v === "number" || typeof v === "boolean") out[key] = v;
    else if (Array.isArray(v)) out[key] = v.filter((x) => typeof x === "string").slice(0, 40).map((x) => (x as string).slice(0, 200));
  }
  return out;
}

export async function saveLead(lead: Omit<Lead, "id" | "createdAt">): Promise<Lead> {
  const now = new Date();
  const id = `${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const full: Lead = { id, createdAt: now.toISOString(), ...lead };
  const day = full.createdAt.slice(0, 10);
  await put(`${prefix()}${day}/${id}.json`, JSON.stringify(full), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  await notifyOwner(full);
  return full;
}

/** All leads stored after `since` (ISO date), newest last. */
export async function listLeads(since?: Date, max = 500): Promise<Lead[]> {
  const blobs: { pathname: string; uploadedAt: Date }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: prefix(), cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const wanted = blobs
    .filter((b) => !since || new Date(b.uploadedAt) > since)
    .sort((a, b) => +new Date(a.uploadedAt) - +new Date(b.uploadedAt))
    .slice(-max);

  const leads: Lead[] = [];
  for (const b of wanted) {
    const res = await get(b.pathname, { access: "private" });
    if (!res || !res.stream) continue;
    try {
      leads.push(JSON.parse(await new Response(res.stream).text()));
    } catch {
      // skip a broken file rather than failing the whole read
    }
  }
  return leads;
}
