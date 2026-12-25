/** Small helpers shared by the lead endpoints. No imports, so `npm test` can run them on plain Node. */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const clip = (value: unknown, max: number) =>
  typeof value === "string" && value.trim() ? value.trim().slice(0, max) : undefined;

/** Where the visitor came from: the page, the site that sent them, and campaign tags. */
export function originOf(body: Record<string, unknown>) {
  const raw = body.utm && typeof body.utm === "object" ? (body.utm as Record<string, unknown>) : {};
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = clip(raw[key], 120);
    if (value) utm[key] = value;
  }
  return {
    page: clip(body.page, 200),
    ref: clip(body.ref, 300),
    utm: Object.keys(utm).length ? utm : undefined,
  };
}

/** Production sign-ups and test sign-ups never share a folder. */
export function leadPrefix(vercelEnv: string | undefined): string {
  return vercelEnv === "production" ? "leads/" : "leads-preview/";
}

/**
 * Sign-ups can be read only on this deployment's own generated URLs, which sit
 * behind Vercel Authentication. Anything else, or missing settings, is refused.
 */
export function isPrivateHost(host: string, env: Record<string, string | undefined>): boolean {
  const own = [env.VERCEL_URL, env.VERCEL_BRANCH_URL].filter(Boolean).map((h) => h!.toLowerCase());
  return own.includes(host.toLowerCase().split(":")[0]);
}
