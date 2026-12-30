---
title: "How to Hand Over Your AI-Built App to a Developer Without Losing Control of It"
seoTitle: "Handing Over an AI-Built App to a Developer: Checklist"
excerpt: "Which accounts to own, which role to give a developer in Lovable, Supabase, Vercel and Stripe, and a one-page handover sheet you can copy."
publishDate: "2026-12-31"
image: "/images/blog/developer-work.jpg"
category: "Founder Resources"
author:
  name: "Ahmed Zulfiqar"
  image: "/images/avatar-ahmed.jpg"
---

Before a developer touches your app, make sure your company owns every account it runs on, then add the developer as a member with a limited role. Don't share your password, and don't let them create the accounts for you.

The rest of this page covers which role to pick in each tool and what usually gets forgotten, and there's a sheet you can copy and fill in. Set aside an afternoon.

The details below come from each company's own documentation, checked on 30 December 2026. We've linked them, because these things change.

## The handover sheet

Copy this into a doc and fill it in before the first call. If you can't answer a line, that line is the first job.

```text
WHAT IT IS
What the app does, in two sentences:
Who uses it now, and how many pay:
The first thing I want done:

WHERE IT LIVES
Live address:
Builder project (Lovable / Replit / Bolt):
Code repository, and which account owns it:
Any older copy that is still online:

ACCOUNTS          Owner email | Who pays | Renews on
Domain:
Hosting:
Database and logins:
Payments:
Email sending:
AI provider:
App stores:

MONEY
Monthly cost of all of the above:
Spending limit set on the AI provider? (yes / no)

RISK
Last database backup, and has anyone restored one:
Parts I'm scared to touch:
Bugs that keep coming back:
Keys that were pasted in a chat or email:
People who used to have access:
```

Check the owner email column first. If a domain is on a co-founder's own card, or Stripe is under the first freelancer's email, sort that out before you invite anyone new.

Use an address like `tech@yourcompany.com` as the owner, with two people who can get into it.

## Get the code into your own GitHub

If the app only exists inside the builder, the developer can't work on it properly and you can't take it anywhere.

**Lovable.** Connect Git sync from the project. Lovable [always creates a new repository](https://docs.lovable.dev/integrations/github), and it's private by default, so make sure you connect a GitHub organization that belongs to the company and not somebody's own profile. It works on every plan. Two things to know before you start: it can't link to a repository that already exists, and it only edits and syncs one branch at a time. So agree who works on that branch, or your prompts and the developer's changes will get in each other's way.

**Replit.** Open Tools, then Git, set up the repository, and [press Connect](https://docs.replit.com/replit-workspace/workspace-features/version-control) to push it to GitHub.

**Bolt, v0 and others.** Same goal. Get it into a repository your company owns, and treat that as the real copy from then on.

Then add the developer to that repository. Ask them to switch on "branch protection", which means nobody can change the live code directly. Every change becomes a request that shows what changed and who did it, and you can see that list without reading any code.

## Which role to give them

### Supabase

Invite them as **Developer**. They get full access to what's inside the project, which includes all your customers' data, and they [can't change project settings](https://supabase.com/docs/guides/platform/access-control). Keep Owner for the company address. A read-only role also exists, but only on the Team plan and above, which starts at $599 a month.

While you're there, check which plan you're on. The free plan [has no automatic backups and pauses a project after a week without activity](https://supabase.com/pricing). Pro is from $25 a month and keeps daily backups for seven days. If people pay you, move to Pro before anyone starts changing the database.

If the project sits in a freelancer's account, it can be [moved to yours](https://supabase.com/docs/guides/platform/project-transfer). It keeps its data, its address and its keys. The person doing it has to be an owner on the old side and a member on yours.

### Vercel

The free Hobby plan [has no team features](https://vercel.com/docs/plans/hobby), so you'll need Pro to have a developer in there with you. It's $20 a month for each developer, and people who only look are free. Set up the team with the company address, then invite them.

A project can [move to another team with no downtime](https://vercel.com/docs/projects/transferring-projects), as long as the person moving it is a member of both. Integrations don't come along, so somebody has to reconnect those afterwards.

### Stripe

Be careful here, because the role called Developer can do more than it sounds like. According to [Stripe's own list](https://docs.stripe.com/get-started/account/teams/roles), it can create secret keys, refund payments and pay out your balance to the bank account on file. It can't add or change the bank account, and it can't invite people.

For most of the work they don't need any of that. Give them the **Sandbox User** role, which can't see or touch your live account. When it's time to go live, either do that last step together on a call, or give them Developer for the day. If you do that, take the role away afterwards and replace any keys they made, because a key keeps working after the person is gone.

### Domain

Keep the account where you bought the domain to yourself. The developer usually only needs the DNS settings, which decide where your address points. If those are on Cloudflare or something similar, add them there. Your email runs through the same settings, so ask them to tell you before they change anything.

### App stores

Invite them in App Store Connect or Google Play Console, and never let anyone publish your app under their own developer account. Apple does let you [transfer an app](https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/) and keep its ratings and reviews, but there's a list of things to undo first, including turning off TestFlight and preparing any subscriptions.

### OpenAI, Anthropic and the rest

Make the key under the company's account, and set a monthly spending limit before you share access. A loop in the code can spend a lot in one night.

## What people forget

In December 2026 we opened [102 live AI-built apps](/blog/what-breaks-in-ai-built-apps/) as a new customer would. Some of what we found is exactly what gets lost when an app changes hands:

- **The old version is still online.** We found old versions still open, including one that called itself an early prototype and gave a different contact email. Ask the developer to switch it off, or at least send visitors to the real domain.
- **The login service was never switched to live.** If your sign-up box says "Development mode", tell them on day one. It's a settings job, and it gets harder the more users you have.
- **The legal pages are still a template.** Read your terms and privacy policy once before the handover. A developer won't notice that your address is missing.

## Keys and passwords

Don't send keys in chat or email. Put them in the hosting provider's environment settings, or in a shared vault in a password manager.

Ask the developer to search the code for keys in the first week, front end included. If a secret key from Stripe or Supabase ends up in the part of the app that runs in the browser, anyone can read it. If a key has ever been in a chat, a screenshot or a public repository, make a new one and switch the old one off.

## Agree on how changes go live

Agree on three things before they start:

1. Every change goes through a request on GitHub first. Nobody edits the live app directly, and that includes you with a prompt.
2. There's a preview link where you can click through a change before customers see it.
3. You get a short written update every week saying what was finished and what's blocked.

## When they leave

Your sheet is also the list for this. Remove them from each service, make new keys for the ones they could see, and check that the last version of the code is in your repository. Do it the same day.

## FAQ

### My freelancer already owns some of the accounts. What now?

Ask them to transfer it or make you the owner, while things are still friendly. GitHub, Supabase, Vercel and Apple all have a way to do it. Start with the domain and the database, because those are the two you can't rebuild without them.

### Can I keep building in Lovable after the developer starts?

Yes, if you both agree how. Lovable edits one branch, so the usual setup is that you work on yours, they work on theirs, and the two get merged on GitHub.

### Do I need to understand the code?

No. You need to know who has access and how to remove it.

### Should the developer sign something first?

Yes. At minimum, a short contract saying the company owns the code and that they'll keep customer data private. Get a lawyer in your country to look at it.

## If you'd like a second pair of eyes

ValidMVPs is a technical team for founders who don't have one yet. If you've filled in the sheet and something on it worries you, [book a call](https://cal.boardy.ai/eea8db4139fb). You can also run the [readiness score](/score/) first, which is free.
