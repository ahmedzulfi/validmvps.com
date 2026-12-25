import type { Lead } from "./leads";

/**
 * Emails the owner as soon as a sign-up is saved, through Resend.
 * Does nothing until RESEND_API_KEY is set. A failed email never fails the
 * form: the sign-up is already stored by the time this runs.
 */

const RESEND_URL = "https://api.resend.com/emails";
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();
/** "Content: free-verdict" -> "free verdict", "builtWith" -> "built with". */
const plain = (value: string) =>
  oneLine(value.replace(/^(Content|Site): /, "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ")).toLowerCase();

export function leadEmail(lead: Lead) {
  const who = oneLine(lead.name || lead.email);
  const lines = [
    `Form: ${plain(lead.source)}`,
    `Email: ${lead.email}`,
    lead.name && `Name: ${lead.name}`,
    lead.company && `Company: ${lead.company}`,
    lead.link && `Link: ${lead.link}`,
    lead.need && `\nWhat they wrote:\n${lead.need}\n`,
    ...Object.entries(lead.answers || {})
      .filter(([, v]) => v !== "" && v != null && !(Array.isArray(v) && !v.length))
      .map(([k, v]) => `${plain(k)}: ${Array.isArray(v) ? v.join(", ") : v}`),
    lead.page && `Page: ${lead.page}`,
    lead.ref && `Came from: ${lead.ref}`,
    lead.utm && `Campaign: ${Object.values(lead.utm).join(" / ")}`,
    lead.country && `Country: ${lead.country}`,
    "\nReply to this email to answer them directly.",
  ].filter(Boolean);
  return { subject: `New sign-up: ${who} (${plain(lead.source)})`.slice(0, 180), text: lines.join("\n") };
}

export async function notifyOwner(
  lead: Lead,
  env: Record<string, string | undefined> = process.env,
  send: typeof fetch = fetch,
): Promise<"sent" | "off" | "failed"> {
  // TEST BRANCH ONLY, never merge: pretend the email service is broken, chosen by the form's company/need text.
  const say = `${lead.company || ""} ${lead.need || ""}`;
  if (env.VERCEL_ENV === "production") return "off";
  console.log("TEST email\n" + JSON.stringify(leadEmail(lead)));
  if (say.includes("DOWN-REFUSED")) env = { ...env, RESEND_API_KEY: "not-a-real-key" };
  if (say.includes("DOWN-SILENT")) {
    env = { ...env, RESEND_API_KEY: "not-a-real-key" };
    send = ((_u: string, init: RequestInit) => fetch("https://10.255.255.1/", init)) as typeof fetch;
  }
  if (!env.RESEND_API_KEY) return "off";
  try {
    const { subject, text } = leadEmail(lead);
    const res = await send(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `lead/${lead.id}`,
      },
      body: JSON.stringify({
        from: env.LEAD_NOTIFY_FROM || "ValidMVPs site <onboarding@resend.dev>",
        to: [env.LEAD_NOTIFY_TO || "ahmedzulfiqar.dev@gmail.com"],
        reply_to: [lead.email],
        subject: env.VERCEL_ENV === "production" ? subject : `[test] ${subject}`,
        text,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.error("Lead email not sent:", res.status, `lead ${lead.id}`);
    return res.ok ? "sent" : "failed";
  } catch (error: any) {
    console.error("Lead email not sent:", error?.message || error, `lead ${lead.id}`);
    return "failed";
  }
}
