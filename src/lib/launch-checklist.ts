/**
 * The launch checklist: 40 checks in four groups of ten. Each one says what
 * should be true, how to test it, and what to paste into an AI coding tool if
 * it fails. `must` marks the ten that should stop a launch.
 */
export type Check = {
  id: string;
  title: string;
  must?: boolean;
  test: string;
  prompt: string;
  /** From the makers' own docs, read 23 to 24 December 2026. */
  note?: string;
};
export type Group = { id: string; name: string; line: string; checks: Check[]; /** Shown as a switch that takes the whole group out. */ skip?: string };

export const groups: Group[] = [
  {
    id: "security",
    name: "Security",
    line: "Who can see what, and what's left open",
    checks: [
      {
        id: "privacy", must: true,
        title: "One customer can't open another customer's data",
        test: "Make two accounts. Open a record as the first one and copy its web address. Log in as the second and paste it. You should get nothing.",
        prompt: "Find every place where the app reads or changes a record by its id. For each one, check on the server or in the database that the logged-in user is allowed to touch that record. List the ones that were missing the check, fix them, and add a test that logs in as a second user and expects to be refused.",
      },
      {
        id: "rules", must: true,
        title: "Every database table has access rules",
        test: "Open the list of tables in your database and look for any table without rules. On Supabase this is called row level security, or RLS.",
        prompt: "List every table in the database and say if it has row level security turned on. Turn it on where it's off. Then write rules for each table so people can only read and change their own rows. Show me the rules before you apply them.",
        note: "On Supabase, tables made by SQL or a migration don't get rules by themselves. Only tables made in the dashboard do.",
      },
      {
        id: "open-rules",
        title: "No access rule lets everyone in",
        test: "Read each rule. One that only says \"true\" lets anyone through. That's fine for a public blog post and wrong for orders, messages or profiles.",
        prompt: "Show me every database access rule that allows everyone, including rules that are just \"true\". For each one, say which data it opens and to whom. Suggest a tighter rule for anything that isn't meant to be public.",
      },
      {
        id: "keys", must: true,
        title: "No secret keys in the browser",
        test: "Open your live app and the browser tools. Search every loaded file for \"sk_\", \"sk-\" and \"service_role\". You should find none.",
        prompt: "Find every secret key that ends up in code the browser downloads, including keys in public environment variables. Move each call that needs one to the server. Give me a list of the keys I have to replace, because the old ones have been seen.",
        note: "On Supabase the publishable key is meant to be in the browser. The secret or service_role key never is.",
      },
      {
        id: "repo-keys",
        title: "No passwords or keys saved in the code",
        test: "Search the code, and its older versions, for the names of the services you use. A key you deleted last month is still in the history.",
        prompt: "Search this project and its git history for keys, tokens, passwords and database addresses. List each one with the file and the date. Move the ones in use to environment variables, and add the env files to .gitignore.",
      },
      {
        id: "admin", must: true,
        title: "The admin page refuses everyone who isn't an admin",
        test: "Copy the address of your admin page. Open it in a private window, then again as a normal user. Both should be refused.",
        prompt: "List every admin page and every action it can take. Check for the admin role on the server for each one, not only in the menu. Add a test that opens them logged out and as a normal user and expects to be refused.",
      },
      {
        id: "server",
        title: "The server checks every request, not only the screen",
        test: "In the browser tools, open the network tab and save something. Copy that request, log out and send it again. It should be refused.",
        prompt: "List every API route and server function. For each one, say who is allowed to call it and where that's checked. Add the login and permission check to the ones that only rely on the screen hiding a button.",
      },
      {
        id: "reset",
        title: "The password reset link works once, then dies",
        test: "Ask for a reset on your own account, use the link, then open the same link again. The second time should fail.",
        prompt: "Check the password reset flow. The link should work once, run out after an hour at most, and log out other devices when the password changes. The page should say the same thing whether or not the email has an account.",
      },
      {
        id: "files",
        title: "Private files can't be opened with a link",
        test: "Upload a private file, copy its address and open it in a private window. You should be refused.",
        prompt: "List every place where people upload files and say if the storage is public or private. Make anything personal private, and give out links that run out after a few minutes and only to the person who owns the file.",
      },
      {
        id: "limits",
        title: "Login, sign-up and AI features have limits",
        test: "Try to log in with a wrong password 20 times in a minute. Something should stop you. Do the same with your AI feature.",
        prompt: "Add limits per person and per address on login, sign-up, password reset and every AI feature. Show a clear message when someone hits one. Tell me where to set a monthly spending cap with my AI provider.",
      },
    ],
  },
  {
    id: "payments",
    name: "Payments",
    line: "Money comes in once, and access follows it",
    skip: "We don't take payments",
    checks: [
      {
        id: "webhook", must: true,
        title: "The app checks that a payment message is real",
        test: "Find the code that receives messages from your payment company. It should verify the signature before it does anything else.",
        prompt: "Find the webhook that receives payment events. Verify the signature with the payment company's own library before reading the event, and refuse anything that fails. Show me the code before and after.",
      },
      {
        id: "price", must: true,
        title: "Prices come from your server",
        test: "Look at what the browser sends when you press Pay. It should name the plan. If it sends the amount, someone can change it.",
        prompt: "Find where the checkout amount is set. The browser should only send the plan or product id. Look the price up on the server or use the price saved with the payment company. Ignore any amount the browser sends.",
      },
      {
        id: "live-keys",
        title: "A real payment works on the live app",
        test: "Buy your own cheapest plan with a real card. Check that access opens, the money shows up, then refund yourself.",
        prompt: "List every payment key and webhook secret the app uses and say if each is a test one or a live one. The live app should only have live ones and the test copy only test ones. Stop the app from starting if they're mixed.",
      },
      {
        id: "twice",
        title: "The same payment message twice counts once",
        test: "In your payment company's dashboard, send an old payment message to your app again. Nothing should change for that customer.",
        prompt: "Payment companies can send the same event more than once. Save the id of each event we've handled and skip it if it comes again. Add a test that sends the same event twice and expects one result.",
      },
      {
        id: "gate",
        title: "Paid features are locked on the server",
        test: "Log in on the free plan and paste the address of a paid page. Then try the paid action itself. Both should be refused.",
        prompt: "List every paid feature. For each one, check the person's plan on the server before it runs, using our own record of the payment and nothing sent by the browser.",
      },
      {
        id: "declined",
        title: "A declined card gets a clear message",
        test: "In test mode, pay with your payment company's test card for a declined payment. You should see what went wrong and how to try again.",
        prompt: "Handle a declined card at checkout. Keep what the person typed, say in plain words that the payment didn't go through, let them try another card, and don't create the order or open access.",
      },
      {
        id: "renewal",
        title: "A failed renewal ends access, after a warning",
        test: "In test mode, make a renewal fail. The customer should get an email and a few days to fix it before access stops.",
        prompt: "Handle failed renewals. Email the customer with a link to update their card, keep access open for a few days, then close it. Open it again by itself when the payment goes through.",
      },
      {
        id: "cancel",
        title: "Customers can cancel by themselves",
        test: "Cancel as a customer, without writing to anyone. You should see the date access ends, and no more charges after it.",
        prompt: "Add a way for customers to cancel, change card and see invoices, using the payment company's own customer page if it has one. After a cancel, keep access until the paid period ends and show that date.",
      },
      {
        id: "refund",
        title: "A refund closes what was paid for",
        test: "Refund a test payment in the dashboard. The app should notice and close access without you touching the database.",
        prompt: "Listen for refund and dispute events from the payment company. When one arrives, close the access that payment opened and write down why, so support can see it.",
      },
      {
        id: "receipt",
        title: "Every payer gets a receipt with your name on it",
        test: "Look at the receipt from your own test payment and at the line on your card statement. Would a customer know it's you?",
        prompt: "Make sure each payment sends a receipt with the company name, what was bought, the amount and a support email. Tell me where to set the name that shows on card statements.",
      },
    ],
  },
  {
    id: "data",
    name: "Data",
    line: "It's saved, it's correct and you can get it back",
    checks: [
      {
        id: "backup", must: true,
        title: "There's a backup, and you know its date",
        test: "Find your latest backup without asking anyone. It should be from the last 24 hours.",
        prompt: "Tell me how this project's database is backed up, how often, and how long each copy is kept. If there's no daily backup, set one up and keep one copy outside the hosting company.",
        note: "Supabase's free plan has no automatic backups. The Pro plan keeps daily ones for 7 days.",
      },
      {
        id: "restore", must: true,
        title: "You've restored a backup once",
        test: "Restore the latest backup into a separate, empty project. Open a few records and check they're right. Write down how long it took.",
        prompt: "Write the exact steps to restore the latest backup into a new, empty project without touching the live one. Then write a short check that compares the number of rows in each table.",
      },
      {
        id: "file-backup",
        title: "Uploaded files are backed up too",
        test: "Ask where uploaded files live and whether the backup includes them. Many backups only cover the database.",
        prompt: "List where uploaded files are stored and whether they're part of any backup. If they aren't, add a daily copy to a second place and tell me what it will cost.",
        note: "Lovable's daily backups cover the database. Files people upload are not in them.",
      },
      {
        id: "migrations",
        title: "Every database change is saved with the code",
        test: "Ask for the list of database changes in your project. You should be able to build an empty copy of your database from it.",
        prompt: "Compare the live database with the migration files in this project. Write a migration for anything that was changed by hand, then prove it by building an empty database from the files alone.",
      },
      {
        id: "separate",
        title: "Testing never touches live data",
        test: "Add a record in your test version and look for it in the live app. It shouldn't be there.",
        prompt: "Tell me which database the test version writes to. If it's the live one, set up a second database with its own keys and made-up data, and point the test version at it.",
        note: "A Lovable project now has one database for testing and live, so a real test copy needs a second project.",
      },
      {
        id: "agent",
        title: "The AI agent can't change live data by itself",
        test: "Look at which database password your AI tool has. If it's the live one with full access, one wrong step can empty a table.",
        prompt: "List every key and database login you have access to in this project and what each one can do. Tell me which to remove or swap for a read-only one, so live data can only change through a reviewed release.",
      },
      {
        id: "undo",
        title: "Deleting asks first, and can be undone",
        test: "Delete something important as a customer. You should be asked first, and you should know how to bring it back.",
        prompt: "Find every delete in the app. Ask before each one and say what will be lost. For anything a customer would miss, mark it as deleted and keep it for 30 days instead of removing it straight away.",
      },
      {
        id: "erase",
        title: "You can send or erase one person's data when they ask",
        test: "Pick a test user. Try to list everything you hold about them, then remove it. Time how long it takes.",
        prompt: "List every table, file store and outside service that holds personal data. Write one script that exports everything about one person and one that erases it. Point out anything we have to keep, such as invoices.",
      },
      {
        id: "bad-input",
        title: "The server refuses bad input",
        test: "In your main form, send an empty value, a very long text and a negative number. Each should get a clear message, and nothing wrong should be saved.",
        prompt: "Check every form and API route on the server for missing, too long, negative and wrong-type values. Refuse them with a clear message, and add the same limits in the database so nothing can slip past.",
      },
      {
        id: "speed",
        title: "The busiest page stays fast with real amounts of data",
        test: "Put 5,000 made-up records in your test copy and open the busiest page on your phone. It should be usable in about three seconds.",
        prompt: "Fill the test database with 5,000 made-up records. Find the slowest pages and the queries behind them. Load lists a page at a time, add the missing indexes and show me the times before and after.",
      },
    ],
  },
  {
    id: "deploy",
    name: "Launch",
    line: "You own it, you can fix it and you hear when it breaks",
    checks: [
      {
        id: "code", must: true,
        title: "The code is in a GitHub account you own",
        test: "Log in to GitHub with your own email. You should be the owner of the project and see this week's changes.",
        prompt: "Help me move this project to a GitHub account I own. List what else has to be moved or connected again so releases keep working, and write a README with how to run and release the app.",
        note: "On Base44, syncing the code with GitHub needs the Builder plan or higher.",
      },
      {
        id: "accounts",
        title: "Hosting, domain and database are in your name",
        test: "Log in to all three with your own email and find the billing page. If a freelancer pays the bill, it isn't yours yet.",
        prompt: "List every outside service this app depends on, from the code and its settings. For each one, say what it does and what stops working without it, so I can check who owns the account and who pays.",
      },
      {
        id: "tests",
        title: "A broken change can't go live",
        test: "On a separate branch, break something on purpose and try to release it. The checks should fail and stop it.",
        prompt: "Set up automatic checks on every change: build the app and run tests for sign-up, login, payment and the main thing customers do. Don't let a change go live when a check fails.",
      },
      {
        id: "rollback",
        title: "You can go back to yesterday's version in minutes",
        test: "Do it once, on purpose, at a quiet time. Go back one version, check the app, then come forward again.",
        prompt: "Write the exact steps to put the previous version live again, including what to do if the last release also changed the database. Keep it to one page that someone who isn't a developer can follow.",
      },
      {
        id: "errors", must: true,
        title: "Errors reach you before customers do",
        test: "Cause a small error on purpose. Something should reach your phone or inbox within a few minutes.",
        prompt: "Add an error tracker to the browser code and the server code. Send me an alert for each new error, with the page, the action and the user id. Leave passwords, card details and private messages out of it.",
      },
      {
        id: "uptime",
        title: "You get an alert when the site is down",
        test: "Ask your uptime tool for a test alert. It should reach your phone, not only an inbox you check once a day.",
        prompt: "Add a health page that checks the app can reach its database, without showing any details to the public. Then tell me how to point an uptime service at it so I get an alert on my phone.",
      },
      {
        id: "logs",
        title: "You can look up what happened to one customer",
        test: "Pick a customer from last week. Can you find what they did and what failed, in under five minutes?",
        prompt: "Write a log line for each important step: sign-up, login, payment, and the main thing customers do. Include the user id, the time and the result. Leave out personal details. Show me how to search it for one user.",
      },
      {
        id: "email",
        title: "Your emails land in the inbox",
        test: "Send a sign-up email to a Gmail and an Outlook address that have never heard from you. Look in the inbox, then in spam.",
        prompt: "List every email this app sends and the address it sends from. They should come from my own domain. Tell me exactly which SPF, DKIM and DMARC records to add to my domain.",
      },
      {
        id: "phone",
        title: "The main job works on a real phone",
        test: "Hand your phone to someone who has never seen the app. Say what to do, not how. Watch and stay quiet.",
        prompt: "Go through sign-up, payment and the main thing customers do on a 375-pixel-wide screen. Fix anything cut off, hidden behind the keyboard or too small to tap. Send me pictures of each step before and after.",
      },
      {
        id: "old-links",
        title: "Old preview links are closed",
        test: "Open the first preview link you ever shared, in a private window. If it still logs people in, it's a second front door.",
        prompt: "List every address where a version of this app is online, including previews and old copies. Tell me which ones use the live database. Close them, or put them behind a login.",
      },
    ],
  },
];

export const checks = groups.flatMap((g) => g.checks);
export type State = { done: string[]; skip: string[] };

/** What's left, with the launch stoppers first, in the order of the page. */
export function readList({ done, skip }: State) {
  const inPlay = groups.filter((g) => !skip.includes(g.id)).flatMap((g) => g.checks);
  const ticked = new Set(done);
  const left = inPlay.filter((c) => !ticked.has(c.id));
  const must = left.filter((c) => c.must);
  const total = inPlay.length;
  const count = total - left.length;
  const status = !left.length ? "Ready to launch" : !must.length ? "Must-haves done" : must.length === 1 ? "1 must-have left" : `${must.length} must-haves left`;
  const advice = !left.length
    ? "Everything passes. Run it again after each big change."
    : !must.length
      ? "You can launch. Work through the rest in your first weeks."
      : "Hold the launch until these pass.";
  return { total, count, left: [...must, ...left.filter((c) => !c.must)], must: must.length, status, advice };
}

export function listText({ done, skip }: State): string {
  const ticked = new Set(done);
  return [
    "Launch checklist: 40 things to check before real users arrive",
    ...groups.filter((g) => !skip.includes(g.id)).map((g) =>
      [`\n${g.name.toUpperCase()}`, ...g.checks.map((c) => [`\n[${ticked.has(c.id) ? "x" : " "}] ${c.title}${c.must ? " (must-have)" : ""}`, `Test: ${c.test}`, `If it fails, paste this: ${c.prompt}`, c.note && `Good to know: ${c.note}`].filter(Boolean).join("\n"))].join("\n"),
    ),
    "\nFrom validmvps.studio/checklist/",
  ].join("\n");
}
