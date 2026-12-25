interface Window {
  va?: (...args: unknown[]) => void;
  /** Count a completed form or a booking click against the current page. */
  vmCount?: (what: "signup" | "book-call") => void;
  /** Page, referrer and campaign tags to send along with a form. */
  vmOrigin?: () => { page: string; ref: string; utm: Record<string, string> };
}
