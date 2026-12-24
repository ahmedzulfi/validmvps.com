/**
 * The ship score: 12 questions, a score out of 100 and what is most likely to
 * break first. The first two questions only set the scene. The other ten carry
 * the points, and "I don't know" earns none, because nobody has checked.
 */
export type Option = {
  id: string;
  label: string;
  /** Share of the points: 1 all, 0.5 half, 0 none, null = doesn't apply, so it leaves the total. */
  earns?: number | null;
  /** The problem is confirmed, not only unchecked. It ranks higher and says so. */
  confirmed?: string;
};
export type Question = {
  id: string;
  ask: string;
  hint?: string;
  options: Option[];
  points?: number;
  /** Confirmed, it caps the whole score. Unchecked, it keeps the app from reading as ready. */
  serious?: boolean;
  risk?: string;
  good?: string;
  why?: string;
  check?: string;
  fix?: string;
  /** Extra line for the tool they built it with. From the makers' own docs, read 23 to 24 December 2026. */
  tool?: Partial<Record<string, string>>;
};

export const CAP = 55;

export const questions: Question[] = [
  {
    id: "tool",
    ask: "What did you build it with?",
    options: [
      { id: "lovable", label: "Lovable" },
      { id: "replit", label: "Replit" },
      { id: "bolt", label: "Bolt" },
      { id: "base44", label: "Base44" },
      { id: "code", label: "Cursor or Claude Code" },
      { id: "other", label: "Something else" },
    ],
  },
  {
    id: "users",
    ask: "Who uses it today?",
    options: [
      { id: "nobody", label: "Nobody yet" },
      { id: "testers", label: "A few testers" },
      { id: "users", label: "Real users" },
      { id: "paying", label: "Paying customers" },
    ],
  },
  {
    id: "privacy",
    ask: "Can one customer see another customer's data?",
    hint: "The way to know is to log in as two different people and try.",
    points: 16,
    serious: true,
    options: [
      { id: "tested", label: "I tested it, they can't", earns: 1 },
      { id: "think", label: "I don't think so", earns: 0.5 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "yes", label: "Yes, they can", earns: 0, confirmed: "Customers can see each other's data" },
    ],
    risk: "One customer may be able to see another's data",
    good: "Customers can't see each other's data",
    why: "It's the mistake that loses trust fastest, and the screen can look fine while it happens.",
    check: "Make two accounts. Open a record as the first one and copy its web address. Log in as the second and paste it. You should get nothing.",
    fix: "Check who is asking on the server or in the database for every read and every change. Hiding a button doesn't count.",
  },
  {
    id: "rules",
    ask: "Does every table in your database have access rules?",
    hint: "On Supabase this is called row level security, or RLS.",
    points: 14,
    serious: true,
    options: [
      { id: "all", label: "Yes, every table", earns: 1 },
      { id: "some", label: "Some of them", earns: 0.5 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "none", label: "No rules yet", earns: 0, confirmed: "Your database tables have no access rules" },
    ],
    risk: "Some database tables may be open to anyone",
    good: "Every table has access rules",
    why: "Without rules, a stranger can read a whole table from their own browser. No password needed.",
    check: "Open the list of tables in your database and look for any without rules. Then read each rule. One that says \"true\" lets everyone in.",
    fix: "Turn rules on for every table, then allow only what each kind of user needs. Test again with two accounts.",
    tool: {
      lovable: "In Lovable, run the Deep scan under Security. The Quick scan runs on each publish and catches tables with no rules, but it doesn't read your code.",
      bolt: "In Bolt, run the database security check. It comes with every plan.",
      code: "On Supabase, tables made by SQL or a migration don't get rules by themselves. Only tables made in the dashboard do.",
    },
  },
  {
    id: "keys",
    ask: "Are any secret keys in the code people's browsers download?",
    hint: "For example your OpenAI key, your Stripe secret key or a database admin key.",
    points: 16,
    serious: true,
    options: [
      { id: "none", label: "I checked, there are none", earns: 1 },
      { id: "think", label: "I don't think so", earns: 0.5 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "yes", label: "Yes, there are", earns: 0, confirmed: "Your secret keys are public" },
    ],
    risk: "Your secret keys may be public",
    good: "No secret keys in the browser",
    why: "Anyone can open the browser tools and copy them, then run up your bill or read your database.",
    check: "Open your live app, open the browser tools and search every loaded file for \"sk_\", \"sk-\" and \"service_role\".",
    fix: "Move each call that needs a secret to your server. Then replace the key, because the old one has already been seen.",
    tool: {
      lovable: "On Supabase the publishable key is meant to be in the browser. The secret or service_role key never is.",
      bolt: "On Supabase the publishable key is meant to be in the browser. The secret or service_role key never is.",
      code: "On Supabase the publishable key is meant to be in the browser. The secret or service_role key never is.",
    },
  },
  {
    id: "admin",
    ask: "Can someone open your admin page without an admin login?",
    points: 10,
    serious: true,
    options: [
      { id: "tested", label: "I tested it, they can't", earns: 1 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "yes", label: "Yes, with the link", earns: 0, confirmed: "Your admin page is open to anyone with the link" },
      { id: "na", label: "There's no admin page", earns: null },
    ],
    risk: "Your admin page may be open to anyone with the link",
    good: "The admin page needs an admin login",
    why: "AI builders often hide the menu link and leave the page itself open.",
    check: "Copy the address of your admin page. Open it in a private window, then again as a normal user. Both should be refused.",
    fix: "Check for the admin role on the server, on the page and on every action it can take.",
  },
  {
    id: "payments",
    ask: "When a payment comes in, do you check it really came from Stripe?",
    hint: "Or whichever payment company you use. The check is called webhook signature verification.",
    points: 12,
    options: [
      { id: "yes", label: "Yes, we check it", earns: 1 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "no", label: "No", earns: 0, confirmed: "Your app believes any message that says \"paid\"" },
      { id: "na", label: "We don't take payments", earns: null },
    ],
    risk: "Someone may be able to fake a payment",
    good: "Payments are checked before anyone gets access",
    why: "Without the check, anyone who finds the address can tell your app they paid.",
    check: "Find the code that receives messages from your payment company. It should verify the signature before it does anything else.",
    fix: "Verify the signature with your payment company's own library, and take prices from your server and never from the browser.",
  },
  {
    id: "backups",
    ask: "If your database was wiped tonight, could you get it back?",
    points: 10,
    options: [
      { id: "tested", label: "Yes, I've tried a restore", earns: 1 },
      { id: "untested", label: "There are backups, never tried", earns: 0.5 },
      { id: "unsure", label: "I don't know", earns: 0 },
      { id: "no", label: "No", earns: 0, confirmed: "One bad change could wipe your data for good" },
    ],
    risk: "You may not be able to get your data back",
    good: "You can restore your data",
    why: "One wrong command from you or an AI agent can empty a table in a second.",
    check: "Find your latest backup and its date. Restore it into a separate, empty project and open a few records.",
    fix: "Turn on daily backups, keep one copy outside the tool, and try a restore once before you launch.",
    tool: {
      lovable: "Lovable keeps daily database backups for about 14 days. Files people upload are not in them.",
      replit: "Replit can take the live database back to an earlier point, 7 days by default. Rolling back a checkpoint doesn't touch live data.",
      base44: "On Base44, data backups come only with the Elite, Business and Enterprise plans.",
      bolt: "Bolt's version history brings back your code, not your data. If you use Supabase, its free plan has no automatic backups.",
      code: "If you use Supabase, its free plan has no automatic backups. The Pro plan keeps daily ones for 7 days.",
    },
  },
  {
    id: "owner",
    ask: "Who owns the code and the hosting account?",
    points: 8,
    options: [
      { id: "me", label: "Me or my company", earns: 1 },
      { id: "tool", label: "It only lives in the builder", earns: 0.5 },
      { id: "other", label: "A freelancer or agency", earns: 0, confirmed: "Someone else holds the keys to your product" },
      { id: "unsure", label: "I don't know", earns: 0 },
    ],
    risk: "You may not fully own your product",
    good: "You own the code and the accounts",
    why: "If someone else holds the accounts, they decide when you can change, move or sell it.",
    check: "Log in to GitHub, your hosting and your domain with your own email. You should be the owner in all three.",
    fix: "Copy the code to a GitHub account you own and move hosting, domain and database into your company's name.",
    tool: {
      base44: "On Base44, syncing the code with GitHub needs the Builder plan or higher.",
    },
  },
  {
    id: "errors",
    ask: "How do you find out when something breaks?",
    points: 5,
    options: [
      { id: "alert", label: "An alert reaches me", earns: 1 },
      { id: "logs", label: "I look at the logs", earns: 0.5 },
      { id: "users", label: "A user tells me", earns: 0 },
      { id: "unsure", label: "I wouldn't know", earns: 0 },
    ],
    risk: "The app can break without you knowing",
    good: "You hear about errors first",
    why: "Most people who hit an error leave and never tell you.",
    check: "Cause a small error on purpose and see whether anything reaches your phone or inbox.",
    fix: "Add an error tracker such as Sentry, and an uptime alert that reaches your phone.",
  },
  {
    id: "staging",
    ask: "Where do you try a change before users see it?",
    points: 4,
    options: [
      { id: "copy", label: "On a separate copy", earns: 1 },
      { id: "preview", label: "In a preview, on live data", earns: 0.5 },
      { id: "live", label: "On the live app", earns: 0 },
    ],
    risk: "Your changes get tested on real users",
    good: "Changes are tested on a separate copy",
    why: "Each fix can break something else, and your users are the ones who find it.",
    check: "Ask which database your test version writes to. If it's the live one, it isn't a test version.",
    fix: "Keep a second copy with its own database and its own keys, and send every change there first.",
    tool: {
      lovable: "A Lovable project now has one database for testing and live, so a real test copy needs a second project.",
      replit: "Replit gives you separate development and live databases. Check that your app uses both.",
    },
  },
  {
    id: "limits",
    ask: "What stops someone from hitting your login or AI features all night?",
    points: 5,
    options: [
      { id: "yes", label: "There are limits per user", earns: 1 },
      { id: "no", label: "Nothing yet", earns: 0 },
      { id: "unsure", label: "I don't know", earns: 0 },
    ],
    risk: "One script could run up your AI bill",
    good: "Login and AI features have limits",
    why: "A simple script can guess passwords or burn a month of AI credits while you sleep.",
    check: "Send the same request 50 times in a minute. Something should stop you.",
    fix: "Limit tries per person and per address on login, sign-up and every AI feature. Set a spending cap with your AI provider.",
  },
];

export type Answers = Record<string, string>;
export type Gap = { id: string; title: string; why: string; check: string; fix: string; note?: string; confirmed: boolean; lost: number };
export type Result = {
  answered: number;
  done: boolean;
  /** Only meaningful once every question is answered. */
  score: number;
  capped: boolean;
  verdict: string;
  advice: string;
  gaps: Gap[];
  good: string[];
};

const pick = (q: Question, answers: Answers) => q.options.find((o) => o.id === answers[q.id]);

export function readScore(answers: Answers): Result {
  let total = 0;
  let got = 0;
  let answered = 0;
  let capped = false;
  let unchecked = false;
  const gaps: Gap[] = [];
  const good: string[] = [];

  for (const q of questions) {
    const option = pick(q, answers);
    if (!option) continue;
    answered++;
    if (!q.points || option.earns == null) continue;
    total += q.points;
    got += q.points * option.earns;
    if (option.earns === 1) {
      good.push(q.good!);
      continue;
    }
    if (q.serious && option.confirmed) capped = true;
    else if (q.serious) unchecked = true;
    gaps.push({
      id: q.id,
      title: option.confirmed ?? q.risk!,
      why: q.why!,
      check: q.check!,
      fix: q.fix!,
      note: q.tool?.[answers.tool],
      confirmed: !!option.confirmed,
      lost: q.points * (1 - option.earns),
    });
  }
  // A problem you know about comes before one of the same size nobody has checked.
  const rank = (g: Gap) => g.lost + (g.confirmed ? 10 : 0);
  gaps.sort((a, b) => rank(b) - rank(a));

  const raw = total ? Math.round((got / total) * 100) : 0;
  const score = capped ? Math.min(raw, CAP) : raw;
  const inUse = answers.users === "users" || answers.users === "paying";
  const verdict = score >= 85 && !unchecked ? "Ready for real users" : score >= 70 ? "Close" : "Not ready yet";
  const advice =
    score >= 85
      ? unchecked
        ? "Good score, but something serious is still unchecked. Check it before you bring in more people."
        : "The basics are in place. Check them again each time the app changes."
      : score >= 70
        ? "Fix these before you bring in more people."
        : capped && raw > CAP
          ? `One serious problem holds the score at ${CAP}, whatever else is fine.`
          : inUse
            ? "People already use it, so start with the first one today."
            : "Fix the first one before anyone else gets a login.";
  return { answered, done: answered === questions.length, score, capped, verdict, advice, gaps, good };
}

export const toolName = (answers: Answers) => {
  const tool = pick(questions[0], answers);
  return !tool || tool.id === "other" ? "Your app" : tool.id === "code" ? "Your app, built with AI" : `Your ${tool.label} app`;
};

export function reportText(answers: Answers): string {
  const r = readScore(answers);
  return [
    `Ship score: ${r.score} out of 100. ${r.verdict}.`,
    toolName(answers),
    ...r.gaps.map((g, i) => [`\n${i + 1}. ${g.title}`, `Why: ${g.why}`, `Check it: ${g.check}`, `Fix it: ${g.fix}`, g.note].filter(Boolean).join("\n")),
    r.good.length ? `\nAlready fine:\n${r.good.map((x) => `- ${x}`).join("\n")}` : "",
    "\nFrom validmvps.studio/score/",
  ]
    .filter(Boolean)
    .join("\n");
}
