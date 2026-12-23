/**
 * Writes the instant draft on /plan/ from the visitor's answers.
 * Plain rules, no AI call. Every price is one we publish on /pricing/.
 */
export type Shape = "agent" | "saas" | "marketplace" | "mobile" | "internal" | "feature";
export type Need = "payments" | "docs" | "teams" | "integrations" | "voice" | "arabic" | "sensitive" | "phone";
export type Stage = "idea" | "prototype" | "live" | "paying";

export type Draft = {
  first: string[];
  later: string[];
  stack: { use: string; why: string }[];
  weeks: { when: string; what: string }[];
  cost: string;
  costWhy: string;
  risks: string[];
};

export const shapes: Record<Shape, string> = {
  agent: "AI agent or assistant",
  saas: "Web app people pay for",
  marketplace: "Marketplace",
  mobile: "Phone app",
  internal: "Tool for our own team",
  feature: "AI inside a product we have",
};

export const needs: Record<Need, string> = {
  payments: "Take payments",
  docs: "Answer from our documents",
  teams: "Companies with teams and roles",
  integrations: "Connect to other tools",
  voice: "Voice",
  phone: "App Store and Google Play",
  arabic: "Arabic and English",
  sensitive: "Health, money or ID data",
};

const FIRST: Record<Shape, string[]> = {
  agent: [
    "One job the agent does from start to finish, for one kind of customer",
    "A screen that shows what it did and lets a person correct it",
    "A set of 30 real examples you rerun after every change, so you can see if it got better or worse",
  ],
  saas: [
    "The one workflow people would pay for, from first input to finished result",
    "Accounts, where each person sees only their own data",
    "A simple admin screen, so you can help a stuck customer",
  ],
  marketplace: [
    "One side posts, the other side answers, and they can agree a deal",
    "Profiles with enough on them to trust a stranger",
    "An admin screen where you approve listings by hand",
  ],
  mobile: [
    "The one thing people open the app for, working on a real phone",
    "Sign-in, plus a way to delete the account inside the app (Apple asks for it)",
    "A test version on your own phone in week 2",
  ],
  internal: [
    "The one spreadsheet or manual step this replaces",
    "Sign-in for your own staff only",
    "A one-click export, so nobody is stuck if it's down",
  ],
  feature: [
    "One AI feature, switched on for a few customers first",
    "It uses the logins and permissions you already have",
    "A way to compare: how long the job took before, and how long it takes now",
  ],
};

const LATER: Record<Shape, string[]> = {
  agent: ["A second job for the agent", "Several agents talking to each other"],
  saas: ["A referral program", "Dashboards full of charts"],
  marketplace: ["Automatic matching", "Ratings, until there are enough deals to rate"],
  mobile: ["A tablet layout", "Push messages, until you know what's worth one"],
  internal: ["Custom reports", "A phone version"],
  feature: ["Rolling it out to everyone", "A second AI feature"],
};

const IN_WEEKS: Record<Need, string> = {
  payments: "checkout",
  docs: "answers from your documents",
  teams: "teams and roles",
  integrations: "the first connection to another tool",
  voice: "voice",
  phone: "store listings",
  arabic: "Arabic screens that read right to left",
  sensitive: "",
};

const WEIGHT: Record<Need, number> = {
  payments: 0, docs: 1, teams: 3, integrations: 1, voice: 1, phone: 1, arabic: 1, sensitive: 3,
};

export function writeDraft(input: { shape: Shape; needs: Need[]; stage: Stage }): Draft {
  const { shape, stage } = input;
  const wants = new Set(input.needs);
  if (shape === "mobile") wants.add("phone");
  const has = (n: Need) => wants.has(n);
  const weight = [...wants].reduce((sum, n) => sum + (shape === "mobile" && n === "phone" ? 0 : WEIGHT[n]), 0);
  const large = has("teams") || has("sensitive");

  const first = [...FIRST[shape]];
  if (stage === "prototype") first.unshift("Go through the prototype screen by screen and mark each one keep, fix or rebuild");
  if (has("payments")) first.push("One price and one checkout");
  if (has("docs")) first.push("Answers that show which document they came from");

  const later = [...LATER[shape]];
  if (has("teams")) later.push("Custom roles. Start with two: owner and member");
  if (has("integrations")) later.push("Every connection after the first one");
  if (has("voice")) later.push("Voice, once the same thing works in text");
  if (has("phone") && shape !== "mobile") later.push("The store apps, once the web version keeps people coming back");
  if (!has("payments") && shape !== "internal" && shape !== "feature") later.push("Payments. Send the first few invoices by hand");

  const stack: Draft["stack"] = [];
  if (shape === "feature") {
    stack.push({ use: "Whatever you run today", why: "A new feature shouldn't bring a second stack with it" });
  } else if (shape === "mobile") {
    stack.push({ use: "React Native with Expo", why: "one codebase for iPhone and Android" });
  } else {
    stack.push({ use: "Next.js and TypeScript", why: "easy to hire for, and AI coding tools know it well" });
  }
  if (shape !== "feature") {
    stack.push({ use: "Postgres, on Supabase", why: "logins, files and per-customer data rules in one place" });
  }
  if (shape === "agent" || shape === "feature" || has("docs") || has("voice")) {
    stack.push({ use: "Claude or OpenAI, behind one file of your own", why: "so you can change model in a day" });
  }
  if (has("docs")) stack.push({ use: "pgvector", why: "searches your documents inside the database you already have" });
  if (has("payments")) stack.push({ use: "Stripe Checkout", why: "card details never touch your server" });
  if (shape !== "feature") {
    stack.push({
      use: shape === "mobile" ? "Expo builds, plus Vercel for the admin screen" : "Vercel",
      why: "every change gets its own test link before customers see it",
    });
  }

  const count = Math.min(8, 4 + weight);
  const extra = count - 4;
  const weeks: Draft["weeks"] = [
    { when: "Week 1", what: "Agree the one workflow. Every account opened in your name. A click-through of the main screens" },
    {
      when: extra > 1 ? `Weeks 2 to ${2 + Math.ceil(extra / 2)}` : "Week 2",
      what: stage === "idea" ? "The main workflow, working with real data on a test link" : "The main workflow, on your existing data, on a test link",
    },
  ];
  const buildEnd = 2 + (extra > 1 ? Math.ceil(extra / 2) : 0);
  const restNames = (Object.keys(needs) as Need[]).filter((n) => has(n) && IN_WEEKS[n]).map((n) => IN_WEEKS[n]);
  weeks.push({
    when: count - 1 > buildEnd + 1 ? `Weeks ${buildEnd + 1} to ${count - 1}` : `Week ${count - 1}`,
    what: restNames.length ? `The rest of version one: ${restNames.join(", ")}` : "Emails, empty screens, error messages and the admin screen",
  });
  weeks.push({ when: `Week ${count}`, what: "Five real customers use it. Fix what they trip on. Backups and error alerts on, then launch" });

  let cost: string;
  let costWhy: string;
  if (large) {
    cost = "$15,000 to $40,000";
    const what = has("teams") && has("sensitive") ? "Teams with roles and sensitive data" : has("teams") ? "Teams with roles" : "Health, money or ID data";
    costWhy = `${what} is what makes this big. ${
      has("teams") ? "If version one can work with one login per company, it gets a lot smaller." : "If version one can work without storing that data, it gets a lot smaller."
    }`;
  } else if (weight >= 2) {
    cost = "$3,999 to $8,999";
    costWhy = "The first number is our fixed price for one workflow with login, payments and a clean interface. The extras you ticked move it up.";
  } else {
    cost = "From $3,999";
    costWhy = "Our fixed price for one workflow with login, payments and a clean interface.";
  }
  if (stage === "prototype") costWhy += " If the prototype is solid enough to keep, moving it to your own hosting starts at $1,499.";

  const risks: string[] = [];
  if (shape === "agent" || shape === "feature" || has("docs")) {
    risks.push("The AI will be wrong sometimes and sound sure. Decide now what it may do without a person checking");
  }
  if (shape === "marketplace") risks.push("An empty marketplace. Sign up 10 sellers by hand before you open to buyers");
  if (shape === "saas") risks.push("Building for months before anyone pays. Ask three people for money before week 1");
  if (shape === "internal") risks.push("Staff going back to the spreadsheet. Pick one person who has to use it from day one");
  if (has("phone")) risks.push("Store review can send you back. Apply for the Apple and Google accounts in week 1");
  if (has("integrations")) risks.push("Google and Meta review some kinds of access before you go live. Apply in week 1");
  if (has("payments")) risks.push("Test the unhappy side of payments: failed cards, refunds, someone cancelling halfway");
  if (has("sensitive")) risks.push("Rules about where this data can be stored. Check them for your country before choosing hosting");
  if (has("voice")) risks.push("Voice costs money for every minute. Set a limit per customer before launch");
  if (stage === "live" || stage === "paying") risks.push("Your current users. Move them in small groups, with a way back");
  if (shape === "mobile" && risks.length < 2) risks.push("Old versions stay on people's phones. Plan for two versions running at once");

  return { first: first.slice(0, 6), later: later.slice(0, 4), stack, weeks, cost, costWhy, risks: risks.slice(0, 4) };
}

/** The draft as plain text, for the copy button and for our own copy of the request. */
export function draftText(draft: Draft): string {
  return [
    "BUILD FIRST", ...draft.first.map((x) => `- ${x}`), "",
    "LEAVE FOR LATER", ...draft.later.map((x) => `- ${x}`), "",
    "STACK", ...draft.stack.map((x) => `- ${x.use}: ${x.why}`), "",
    "WEEK BY WEEK", ...draft.weeks.map((x) => `- ${x.when}: ${x.what}`), "",
    `COST: ${draft.cost}`, draft.costWhy, "",
    "WATCH OUT FOR", ...draft.risks.map((x) => `- ${x}`),
  ].join("\n");
}
