/**
 * Sends a free-page form to POST /api/lead/ and shows the thank-you step.
 *
 * Markup: <form data-lead-form data-magnet="..."> with a hidden `website`
 * field for bots, fields named email/name/company/link/need, and a
 * <p data-form-error>. Every other named field goes into `answers`.
 */
type Extra = () => Record<string, unknown>;
type Win = Window & {
  vmOrigin?: () => Record<string, unknown>;
  vmCount?: (what: string) => void;
};

const TOP = ["email", "name", "company", "link", "need", "website"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** People type "myapp.com". Turn it into a real address, or say it isn't one. */
export function cleanLink(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`);
    if (!/^https?:$/.test(url.protocol) || !/^[^.]+(\.[^.]+)+$/.test(url.hostname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function checkFields(get: (name: string) => string, required: string[]) {
  for (const name of required) {
    if (!get(name).trim()) return { name, message: name === "email" ? "Add your email so we can reply." : "This one is needed." };
  }
  if (!EMAIL.test(get("email").trim())) return { name: "email", message: "That email doesn't look right. Check it?" };
  if (cleanLink(get("link")) === null) return { name: "link", message: "That link doesn't look right. Try yourapp.com." };
  return null;
}

export function setupLeadForm(form: HTMLFormElement, onSent: () => void, extra: Extra = () => ({})) {
  const error = form.querySelector<HTMLElement>("[data-form-error]")!;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const label = button.textContent;
  const magnet = form.dataset.magnet!;

  const clear = () => {
    error.textContent = "";
    form.querySelectorAll(".lp-field-error").forEach((el) => el.remove());
    form.querySelectorAll("[aria-invalid]").forEach((el) => {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-describedby");
    });
  };
  form.addEventListener("input", clear);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    clear();
    const data = new FormData(form);
    const get = (name: string) => String(data.get(name) ?? "");
    const required = [...form.querySelectorAll<HTMLInputElement>("[required]")].map((el) => el.name);
    const problem = checkFields(get, required);
    if (problem) {
      error.textContent = problem.message;
      const field = form.elements.namedItem(problem.name);
      if (field instanceof HTMLElement) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", error.id);
        // Also right under the field: on a phone the line by the button is off screen.
        const note = Object.assign(document.createElement("span"), { className: "lp-field-error", textContent: problem.message });
        note.setAttribute("aria-hidden", "true");
        field.after(note);
        field.focus();
      }
      return;
    }

    const answers: Record<string, unknown> = {};
    for (const key of new Set(data.keys())) {
      if (TOP.includes(key)) continue;
      const values = data.getAll(key).map(String).filter(Boolean);
      if (values.length) answers[key] = values.length > 1 ? values : values[0];
    }
    const win = window as Win;
    button.disabled = true;
    button.textContent = "Sending...";
    try {
      const response = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({
          magnet,
          source: `Content: ${magnet}`,
          email: get("email"),
          name: get("name"),
          company: get("company"),
          link: cleanLink(get("link")),
          need: get("need"),
          website: get("website"),
          page: location.pathname,
          ...win.vmOrigin?.(),
          answers: { ...answers, ...extra() },
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.error || "That didn't send. Your answers are still here, so try again in a minute.");
      }
      win.vmCount?.("signup");
      onSent();
    } catch (problemSending) {
      const known = problemSending instanceof Error && !["TypeError", "TimeoutError", "AbortError"].includes(problemSending.name);
      error.textContent = known
        ? (problemSending as Error).message
        : "We couldn't reach the server. Your answers are still here, so check your connection and try again.";
      button.disabled = false;
      button.textContent = label;
    }
  });
}

/** Swap the form for its thank-you step and move the reader there. */
export function showSent(form: HTMLFormElement, sent: HTMLElement) {
  form.hidden = true;
  sent.hidden = false;
  sent.focus({ preventScroll: true });
  sent.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
