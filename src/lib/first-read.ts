/**
 * /verdict/ : a first read from three answers, before any engineer looks.
 * Plain rules, so a founder can see why it leans the way it does.
 */
export const codeOptions = { github: "In my own GitHub", builder: "Still inside the builder", unsure: "Not sure" };
export const userOptions = { none: "Nobody yet", testers: "A few testers", live: "Real users", paying: "Paying customers" };
export const brokeOptions = {
  none: "Nothing yet",
  login: "Login or accounts",
  data: "People see the wrong data",
  pay: "Payments",
  slow: "It's slow or crashes",
  loop: "Each fix breaks something else",
  stuck: "The builder can't do what I need",
};
export type Code = keyof typeof codeOptions;
export type Users = keyof typeof userOptions;
export type Broke = keyof typeof brokeOptions;

export type Read = {
  lean: "Keep it" | "Fix it" | "Rebuild it";
  level: "high" | "mid" | "low";
  reasons: string[];
  next: { name: string; price: string; text: string };
  checks: string[];
};

export const offers = {
  audit: { name: "Production Audit", price: "$499", text: "We check the whole app and give you a ranked list of what to fix." },
  move: { name: "Export and harden", price: "From $1,499", text: "We move the code to your GitHub, tighten it up and deploy it on your own hosting." },
  launch: { name: "Production launch", price: "$3,999", text: "We build the version you can sell: one core workflow, login, payments and a clean interface." },
};

export function firstRead({ code, users, broke }: { code: Code; users: Users; broke: Broke[] }): Read {
  const has = (id: Broke) => broke.includes(id);
  const parts = (["login", "data", "pay", "slow"] as Broke[]).filter(has).length;
  const shape = (["loop", "stuck"] as Broke[]).filter(has).length;
  const used = users === "live" || users === "paying";

  const lean: Read["lean"] =
    !parts && !shape ? "Keep it" : !used && (shape === 2 || (shape === 1 && parts >= 2)) ? "Rebuild it" : "Fix it";

  const reasons: string[] = [];
  if (lean === "Keep it") reasons.push("Nothing has broken, so there's no reason to start again.");
  if (has("loop")) reasons.push("When each fix breaks something else, the parts are tied together. More prompts won't untie them.");
  if (has("stuck")) reasons.push("You've reached the edge of the builder. The next feature needs code you control.");
  if (parts >= 2) reasons.push(`${parts} separate things are failing, which points to one cause underneath.`);
  else if (parts === 1 && !shape) reasons.push("One part is failing. That is usually a repair, not a new build.");
  if (used && lean === "Fix it") reasons.push(users === "paying" ? "People pay for it. We'd replace the worst part first and keep the rest running." : "People use it. We'd replace the worst part first and keep the rest running.");
  if (lean === "Rebuild it") reasons.push("Nobody depends on it yet, so starting clean costs you the least now.");
  if (code === "builder") reasons.push("The code still sits in the builder. Moving it to your own GitHub comes first.");
  if (code === "unsure") reasons.push("Find out who holds the code. It changes the price more than anything else here.");
  if (reasons.length === 1) reasons.push(used ? "With people on it, know what would fail first before it does." : "Before you invite people in, check the parts you can't see from the screen.");

  const next = lean === "Rebuild it" ? offers.launch : lean === "Fix it" && code === "builder" ? offers.move : offers.audit;

  const checks = ["Your live app, as a new user would see it"];
  if (code === "github") checks.push("The code, and how tangled it is");
  if (has("data") || has("login")) checks.push("Who can read and change which data");
  if (has("pay")) checks.push("What happens between a payment and the access it buys");
  if (has("slow")) checks.push("Which screen or query is slow, and why");
  if (has("loop")) checks.push("Which parts lean on each other");
  if (code !== "github") checks.push("What the builder lets you take with you");
  if (checks.length < 3) checks.push("Backups, error alerts and who owns the accounts");

  return { lean, level: lean === "Keep it" ? "high" : lean === "Fix it" ? "mid" : "low", reasons: reasons.slice(0, 3), next, checks: checks.slice(0, 4) };
}
