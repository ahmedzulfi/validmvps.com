---
title: "We Tried 102 Live AI-Built Apps as a First-Time Customer. Here's What Broke"
seoTitle: "What Breaks in AI-Built Apps: 102 Live Apps Checked"
excerpt: "102 live apps built with Lovable, Replit and similar tools, opened like a first-time customer in December 2026. What went wrong, how often, and what it costs to fix."
publishDate: "2026-12-31"
image: "/images/blog/developer-laptop.jpg"
category: "Founder Resources"
author:
  name: "Ahmed Zulfiqar"
  image: "/images/avatar-ahmed.jpg"
---

Most advice about AI-built apps is about security. That matters, but it's hard to see from outside, and it usually isn't the first thing a customer runs into. So we looked at the part a customer does see.

Between 23 and 26 December 2026 we opened 102 live apps that were built with AI tools and used each one the way a new customer would. We read the home page, pressed the main button, looked for the price, opened the terms, and checked it at phone width. Then we counted what went wrong.

The most common problem was the site telling the customer two different things. At least 40 of the 102 did that. The next was missing or dead legal pages, on at least 22.

## What went wrong, and how often

| What a customer runs into | How many apps |
| --- | --- |
| Two places disagree about the same fact (price, trial, numbers, rules) | At least 40 of 102 |
| Terms or privacy page missing, or the link is dead | At least 22 of 102 |
| Layout problem on a phone | About 1 in 6 of the 85 we could check |
| Something left over from the builder or from testing | At least 20 of 102 |
| A button or link that goes nowhere, or to the wrong place | At least 15 of 102 |
| A cookie box or pop-up covering a main button or a big part of the phone screen | At least 14 of 102 |
| No price before you sign up or talk to someone | At least 12 of 102 |
| A first page that downloads more than 5 MB | 11 of the 98 we could measure |

An app can be in more than one row, and a dead terms link counts as both a legal problem and a dead link. On 31 of the 102 we found nothing we thought would stop a customer, though most of those had smaller problems.

We aren't naming any of the apps. Their owners didn't ask to be in this.

## The site says two different things

This is easy to miss, because nothing looks broken.

A sales page promises a 30-day money-back guarantee and the terms say fees are non-refundable. The home page says the product is live and the login page says it's in beta. One page has a free trial, another has a free plan. A price is in the wrong unit, so it reads as a hundredth of what it should be.

Our guess at the cause is that each page came from a different prompt on a different day. You change the offer, you ask the tool to update the pricing page, and nobody asks it to update the FAQ, the terms, the app store listing and the sign-up box.

The refund one is the most expensive. If a customer asks for their money back, they can point at the page that promised it.

**To check it:** write down your price, trial length, refund rule, and any number you use as proof. Then search every page, your terms, your FAQ and your store listing for each one. It takes about an hour.

## Terms and privacy pages that aren't there

On at least 22 apps we couldn't find the terms or the privacy policy, or the link opened an error page or did nothing. Several of those were asking for names, phone numbers, health details or a card.

Two more had the page, but it was still a template. One had the blanks where the business address and phone number should go. The other told every visitor that a lawyer still had to review the text.

If you sell to companies, somebody on their side may need these two pages before they can approve you, so a missing one can hold up a sale.

**To check it:** click both links in your footer, on the live site, without being logged in. Then read them once for square brackets and for the name of a product you no longer sell.

## Leftovers from the builder

At least 20 apps still showed the customer something from the building stage. We saw login boxes marked "Development mode", old prototypes still open on a builder address with an older offer on them, builder badges on the page of a paid product, a login page carrying the builder's own logo and account name, and a demo button that said demos were coming soon. One shop had the AI's own reply pasted above its product descriptions.

"Development mode" is worth fixing the day you see it. It usually means the login service was never switched to its live setup, and test setups have limits. Clerk's, for example, [stops at 100 users by default](https://clerk.com/docs/guides/development/managing-environments).

Look for your old prototype too. It can stay online after the real domain goes live, and Google can find it.

**To check it:** open your site in a private window and sign up as a stranger. Then search Google for your product name together with `lovable.app`, `replit.app` or whatever address you started on.

## Buttons that go nowhere

At least 15 apps had an important button or link that failed. A login button pointed at an address that doesn't exist. "Contact us" did nothing in both places it appeared. A WhatsApp button was missing two digits of the phone number. On one app every inner page showed "Not found" if you refreshed it.

On at least six more, a main page or button worked and led to something you couldn't use yet: a catalogue with no results, a booking page with nothing to book, an offer on a product that wasn't on sale.

**To check it:** press every button in the header, the footer and the pricing table once a month. Refresh an inner page too, because that breaks separately from the links.

## Phones and slow pages

We could check 85 of the apps at phone width, and about one in six had a layout problem you'd notice, like a page that slides sideways, a headline cut off at the right, or pale text on a pale background.

Cookie boxes did more damage than bad layouts. On at least 14 apps the cookie box or a pop-up covered the main button, or a third or more of the screen, on the first visit. You won't see yours if you've already accepted it.

Eleven apps downloaded more than 5 MB on the first page. The heaviest was around 30 MB. It was nearly always a few photos straight from a camera, or one background video.

**To check it:** open the site on a phone that has never seen it. Then compress every picture over 500 KB, which your AI tool can do for you in one prompt.

## What it costs to fix

Most of what's on this page is free. You can fix wrong numbers, dead links, legal pages, big photos and cookie boxes with the same tool that built the app. Do that before you pay anyone, including us.

Pay for help when the problem is something you can't see from outside: who can read whose data, whether payments and refunds match your records, whether you could get your data back if someone deleted it tomorrow. We didn't test any of that on these apps, and nobody should without permission.

These are prices that companies publish for that kind of work, read on 30 December 2026:

| What you're buying | Published price |
| --- | --- |
| A review of the app, [Foresight Mobile](https://foresightmobile.com/services/vibe-code-to-production) (UK) | £95, taken off later work |
| A full production audit, [ValidMVPs](/score/) (us) | $499 |
| A written audit, [Soatech](https://www.soatech.co/blog/lovable-app-production-ready-cost-2026) (EU) | €950 |
| A security and architecture audit, [RapidDev](https://www.rapidevelopers.com/best/best-agencies-to-fix-vibe-coded-apps) (US) | $1,000 |
| A fixed set of repairs, Foresight Mobile | £999 to £1,999 |
| Moving the app to code and hosting you own, [ValidMVPs](/pricing/) (us) | From $1,499 |
| A production build, ValidMVPs (us) | From $3,999 |
| A full rebuild, RapidDev | $13,000 to $25,000 |

They don't all include the same things, so ask each one what's covered before you compare. An audit should end in a written list you could hand to a different developer.

## How we did this

We picked apps where the founder has said in public that they used an AI tool, or where the site itself shows signs of it, like a builder address or a badge. For a couple of them the exact tool is our best guess. Lovable was the most common, then Replit. We looked for apps with signs of real customers, so this isn't a random sample, and very new hobby projects are mostly missing.

An AI agent in a cloud browser did the opening and clicking and wrote down what it saw. We grouped and counted its notes afterwards. It reloaded a page before calling something broken where it could, but nobody re-checked every item by hand, so we've used "at least" and "about" where a count could move by a few. Some of these apps will have fixed things since.

We only used public pages. We made no accounts, sent no forms, and did no security testing.

## Check your own

If you want to do the same thing to your app, our [launch checklist](/checklist/) is free, and the [readiness score](/score/) takes a few minutes and tells you what to fix first. If you'd rather have someone go through it with you, [book a call](https://cal.boardy.ai/eea8db4139fb).

## FAQ

### Are AI-built apps worse than apps built by developers?

This doesn't tell you. We only looked at AI-built ones, so there's nothing here to compare against. What it does show is which mistakes are common when one person builds a whole product quickly.

### What should I fix first?

Dead buttons first, because those lose customers today. Then the terms and privacy pages, and then anything about price or refunds that says two different things.

### Do I need to leave Lovable or Replit to fix these?

No. Everything in the first table can be fixed where the app is now. Moving is a separate decision, and it's usually about cost, control or something the builder can't do.
