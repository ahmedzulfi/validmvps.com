/**
 * The free pages: what each one is for, and the promises they make.
 *
 * Some of these promise an answer from a person. REPLIES_FROM is the one switch
 * for all of them: set a date and every page tells the visitor when answers
 * start again and works out the real due date from it. Set it to null when
 * replies run every day.
 */
export const REPLIES_FROM: string | null = "2027-01-05";

export type LeadPage = {
  path: string;
  magnet: string;
  name: string;
  /** The question a founder has in their head when this is the right page. */
  when: string;
  get: string;
  takes: string;
  /** Hours until a person answers, if a person does. */
  hours?: number;
  /** Set once the page exists. Only these are linked from the other pages. */
  live?: boolean;
};

export const leadPages: Record<string, LeadPage> = {
  plan: {
    path: "/plan/",
    magnet: "ai-build-plan",
    name: "Build plan",
    when: "I have an idea and no app yet",
    get: "A one-page plan: what to build first, the stack, the weeks, the cost",
    takes: "Draft now, full plan in 48 hours",
    hours: 48,
    live: true,
  },
  score: {
    path: "/score/",
    magnet: "ship-score",
    name: "Ship score",
    when: "I want to know where I stand, fast",
    get: "A score out of 100 and the three things most likely to break first",
    takes: "2 minutes",
    live: true,
  },
  checklist: {
    path: "/checklist/",
    magnet: "checklist",
    name: "Launch checklist",
    when: "I'll fix it myself, tell me what to check",
    get: "40 checks, how to test each one, and a prompt to fix what fails",
    takes: "An afternoon",
    live: true,
  },
  verdict: {
    path: "/verdict/",
    magnet: "free-verdict",
    name: "Keep, fix or rebuild",
    when: "I don't know if this code is worth saving",
    get: "One straight answer from an engineer, with the reason and the cost",
    takes: "24 hours",
    hours: 24,
    live: true,
  },
  teardown: {
    path: "/teardown/",
    magnet: "teardown",
    name: "Video teardown",
    when: "I want someone to use my app and tell me what's wrong",
    get: "A 5-minute video of an engineer using your app like a new customer",
    takes: "3 a week",
    live: true,
  },
  perks: {
    path: "/perks/",
    magnet: "founder-perk",
    name: "Founder program perk",
    when: "I'm in an accelerator or founder program",
    get: "A free launch plan for your app, or a build plan if it's still an idea",
    takes: "48 hours",
    hours: 48,
    live: true,
  },
  audit: {
    path: "/audit/",
    magnet: "week1-audit",
    name: "Week-1 audit",
    when: "I want the full check your paying clients get",
    get: "The 24-point audit we run in week 1, by you or by us",
    takes: "30 minutes, or send it to us",
    live: true,
  },
};
