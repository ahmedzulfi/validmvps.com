export type WorkMetric = { label: string; value: string };
export type WorkImage = { src: string; alt: string };

/** A small thing visitors can try, drawn by CaseStudyStory.astro. */
export type StoryTry = "contact-filter" | "hidden-bidder";
export type StoryStep = { title: string; body: string; image?: WorkImage; tryIt?: StoryTry };
export type Story = {
  facts: { label: string; value: string }[];
  shot: WorkImage & { caption: string };
  start: { title: string; body: string[] };
  /** Problems and how each was solved, one card each. */
  steps?: { title: string; items: StoryStep[] };
  /** The way through a product, left to right. */
  path?: { title: string; body: string; stops: { title: string; body: string }[] };
  partsTitle: string;
  parts: { title: string; items: string[] }[];
  note?: string;
  next: { title: string; body: string; href: string; cta: string };
};

export type CaseStudy = {
  slug: string;
  title: string;
  headline?: string;
  client: string;
  year: string;
  status?: string;
  category: string;
  industry?: string;
  duration?: string;
  summary: string;
  overview: string;
  challenge?: string;
  solution?: string;
  approach?: string[];
  services: string[];
  location?: string;
  metrics?: WorkMetric[];
  result?: WorkMetric;
  highlights?: string[];
  images: WorkImage[];
  /** When set, the page tells the project as a story instead of the short layout. */
  story?: Story;
  seoTitle: string;
  seoDescription: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "gotenderly",
    title: "Gotenderly",
    headline: "From a v0 prototype to a working tender marketplace",
    client: "Gotenderly",
    year: "2025",
    category: "Marketplace",
    industry: "Procurement",
    duration: "August to November 2025",
    location: "Qatar",
    summary:
      "Post a job once, get quotes from several bidders, pick one. It started as screens made in v0. We built the real web app and the admin panel, in English and Arabic.",
    overview:
      "Gotenderly was a tender marketplace for Qatar. You described a job once, bidders sent quotes, and you compared them and chose one.",
    challenge:
      "The v0 prototype had every screen and nothing behind them. No accounts, no bids, no payments.",
    solution:
      "We rebuilt it as a real app: sign-up, posting, bidding, chat, payments and business checks, with a separate admin panel to run it.",
    services: ["Web app", "Admin panel", "Product design"],
    metrics: [
      { value: "2", label: "apps, one for users and one for the team running it" },
      { value: "2", label: "languages, English and Arabic" },
    ],
    images: [
      {
        src: "/images/work/gotenderly-dashboard.webp",
        alt: "Gotenderly business dashboard with bids, tenders and deadlines",
      },
    ],
    story: {
      facts: [
        { label: "Client", value: "Gotenderly, Qatar" },
        { label: "What we built", value: "Web app and admin panel" },
        { label: "Built", value: "August to November 2025" },
        { label: "Languages", value: "English and Arabic" },
      ],
      shot: {
        src: "/images/work/gotenderly-dashboard.webp",
        alt: "Gotenderly business dashboard with bids, tenders and deadlines",
        caption: "The business dashboard, filled with sample data.",
      },
      start: {
        title: "It looked finished. Nothing worked yet.",
        body: [
          "In July 2025 Gotenderly was a prototype made in v0. It had dashboards, chat screens and tender pages, and all of it ran on made-up data. You could click around, but you couldn't sign up, post a job or place a bid.",
          "In August we started the real app in a clean project. The prototype stayed useful as a drawing of what the founder wanted.",
        ],
      },
      steps: { title: "Three problems the prototype didn't show", items: [
        {
          title: "People won't sign up just to try a form",
          body: "So the form comes first. You write your tender on the home page in three short steps, and create an account at the end. The tender is saved and moves into your new account.",
          image: {
            src: "/images/work/gotenderly-home.webp",
            alt: "Gotenderly home page with the first step of posting a tender",
          },
        },
        {
          title: "A marketplace loses the deal when people swap numbers",
          body: "Before a tender or a question is posted, the app reads it. If it finds a phone number, an email or a link, it stops the post and says why.",
          tryIt: "contact-filter",
        },
        {
          title: "Buyers go for the name they already know",
          body: "Bidders can hide their name. The buyer sees the price and the plan first, and the name shows once a bid is accepted.",
          tryIt: "hidden-bidder",
        },
      ] },
      partsTitle: "The rest of what we built",
      parts: [
        { title: "For people posting jobs", items: ["Tenders with a budget, a photo and a deadline", "Questions and answers on each tender", "Live chat with the chosen bidder", "Reviews after the work is done"] },
        { title: "For businesses bidding", items: ["Company profile and document check", "Browse, save and bid on tenders", "Card payments through Tap", "Bid history and charts"] },
        { title: "For the team running it", items: ["Users and company documents", "Tenders, bids and categories", "Payments list", "Blog and notifications"] },
      ],
      note: "Gotenderly is no longer online, so these screens come from the build. We don't have its usage numbers, so you won't find any here.",
      next: {
        title: "Got a prototype from v0, Lovable or Replit?",
        body: "Send us the link. We'll tell you what to keep, what to fix and what to rebuild.",
        href: "/verdict/",
        cta: "Get a free verdict",
      },
    },
    seoTitle: "Gotenderly: v0 Prototype to Working Marketplace | ValidMVPs",
    seoDescription:
      "How ValidMVPs turned a v0 prototype into a tender marketplace for Qatar with bidding, chat, payments and an admin panel, in English and Arabic.",
  },
  {
    slug: "pfp-avatars",
    title: "PfpAvatars",
    headline: "AI-powered personalized avatar generation SaaS",
    client: "PfpAvatars",
    year: "2025",
    category: "AI SaaS",
    industry: "AI",
    duration: "May to July 2025",
    location: "Qatar",
    summary:
      "Upload one photo and get a profile picture in the style you pick. We built the app and the server behind it.",
    overview:
      "PfpAvatars makes profile pictures from a single photo. People sign up, pick a style, and their pictures are saved to their account.",
    challenge:
      "AI image models can take a while and sometimes fail. The app had to keep people informed and keep their credits right.",
    solution:
      "We built sign-up, style selection, credits, saved images and background removal around the image model.",
    approach: [
      "Designed the flow from photo to finished picture",
      "Implemented a credit system for usage and monetization",
      "Integrated auth, image storage, and AI generation workflows",
    ],
    services: [
      "Product Development",
      "AI Integration",
      "UX Optimization",
      "Full-Stack Engineering",
      "Technical Architecture",
    ],
    images: [
      {
        src: "/images/work/pfp-avatars.webp",
        alt: "PfpAvatars AI profile picture generator before and after",
      },
    ],
    seoTitle: "PfpAvatars AI Case Study | ValidMVPs",
    seoDescription:
      "PfpAvatars turns one photo into a styled profile picture. ValidMVPs built the app and backend in 2025, with accounts, credits and saved images.",
  },
  {
    slug: "linked",
    title: "Linked",
    headline: "Turn a LinkedIn export into a live personal website",
    client: "Linked (personal project, launching)",
    year: "2026",
    category: "AI SaaS",
    industry: "Personal branding",
    duration: "In launch",
    summary:
      "AI-powered website builder that turns a LinkedIn public-data ZIP into a structured personal site — templates, custom domains, go live.",
    overview:
      "Linked helps people create professional websites quickly. Users import a LinkedIn export, pick a layout, edit, and publish. An AI assistant can also gather background and generate a white-label site.",
    challenge:
      "Individuals and businesses still spend too much time and technical effort to get a high-quality personal site live.",
    solution:
      "We built a website-creation platform with smart workflows, templates, an all-websites dashboard, and an AI chat that can draft a site from professional background.",
    services: [
      "Product Development",
      "AI Integration",
      "UX Optimization",
      "Full-Stack Engineering",
      "Technical Architecture",
    ],
    highlights: [
      "Instantly turn a LinkedIn ZIP into a structured website",
      "Edit templates, add a custom domain, go live",
      "AI assistant for white-label site generation",
    ],
    images: [
      {
        src: "/images/work/linked.jpg",
        alt: "Linked website builder turning LinkedIn data into a personal site",
      },
      {
        src: "/images/work/linked-builder.webp",
        alt: "Linked AI chat, generated portfolio, and all-websites dashboard",
      },
    ],
    seoTitle: "Linked Website Builder Case Study | ValidMVPs",
    seoDescription:
      "ValidMVPs built Linked, an AI website builder that converts a LinkedIn export into a live personal site.",
  },
  {
    slug: "fluent",
    title: "Fluent",
    headline: "AI chatbot builder trained on docs, FAQs, and a live site",
    client: "Anonymous",
    year: "2025",
    category: "AI SaaS",
    industry: "Customer support",
    duration: "In progress",
    summary:
      "AI chatbot builder for business websites. Still being built.",
    overview:
      "Fluent is designed to let teams train a chatbot on documents, FAQs, and website links, set personality, and embed it with a single line of code. The builder screens cover agent setup, usage, workspace settings, and credits. It isn't finished yet.",
    challenge:
      "Businesses wanted automated support and on-site Q&A without standing up their own AI stack.",
    solution:
      "We're building a chatbot creation platform with website embedding, an onboarding flow (fetch content from a URL or set up manually), and a credits and usage dashboard.",
    services: [
      "AI Integration",
      "SaaS Development",
      "UX Optimization",
      "Full-Stack Engineering",
      "Technical Architecture",
    ],
    highlights: [
      "Add an AI chatbot to a website in minutes",
      "Train on documents, FAQs, and links",
      "Credits and usage in one view",
    ],
    images: [
      {
        src: "/images/work/fluent.webp",
        alt: "Fluent AI chatbot marketing site and dashboard",
      },
      {
        src: "/images/work/fluent-builder.webp",
        alt: "Fluent agent builder and chat widget screens",
      },
    ],
    seoTitle: "Fluent AI Chatbot Builder Case Study | ValidMVPs",
    seoDescription:
      "Fluent is an AI chatbot builder that ValidMVPs is working on, with document training and an embed code. Not finished yet.",
  },
  {
    slug: "orthodontics-align",
    title: "Orthodontics Align",
    headline: "A site for an aligner maker, with booking and an appointments dashboard",
    client: "Orthodontics Align",
    year: "2026",
    status: "In development",
    category: "Healthcare",
    industry: "Orthodontics",
    summary:
      "A company site for a maker of dental aligners. Patients can book a visit, and staff see the bookings in a dashboard. Still being built.",
    overview:
      "The public site explains aligner making, 3D treatment planning and STL delivery. Behind it, staff get a calendar and a list of booking requests.",
    challenge:
      "The clinic needed to replace manual scheduling, cut appointment conflicts, and let patients book without calling the front desk.",
    solution:
      "We are building the site with Book Now as the main button, and a dashboard with a calendar and recent requests.",
    services: [
      "Product Development",
      "AI Integration",
      "UX Optimization",
      "Full-Stack Engineering",
      "Technical Architecture",
    ],
    images: [
      {
        src: "/images/work/orthodontics-align.webp",
        alt: "Orthodontics Align booking platform and clinic dashboard",
      },
    ],
    seoTitle: "Orthodontics Align Booking Platform | ValidMVPs",
    seoDescription:
      "ValidMVPs is building a site for a dental aligner maker, with online booking and an appointments dashboard.",
  },
  {
    slug: "courierdf",
    title: "CourierDF",
    headline: "Logistics marketplace for courier jobs, drivers, and companies",
    client: "CourierDF",
    year: "2026",
    category: "Logistics",
    industry: "Logistics",
    summary:
      "Logistics marketplace connecting courier jobs, drivers, and companies — plus a booking flow with scheduled pickup and live route preview.",
    overview:
      "CourierDF is positioned as a logistics marketplace: find high-paying dedicated routes, hire verified talent, and scale a delivery fleet. The booking interface supports pickup up to 90 days ahead.",
    challenge:
      "Couriers, drivers, and companies had no single verified marketplace for dedicated routes.",
    solution:
      "We designed a jobs marketplace landing page and a booking product with distance, charges, and map routing.",
    services: ["Product Design", "Marketplace Development", "Full-Stack Engineering"],
    highlights: [
      "Find work / post a job split",
      "Pickup scheduling up to 90 days in advance",
    ],
    images: [
      {
        src: "/images/work/courierdf.webp",
        alt: "CourierDF logistics marketplace and booking interface",
      },
    ],
    seoTitle: "CourierDF Logistics Marketplace | ValidMVPs",
    seoDescription:
      "ValidMVPs designed CourierDF, a logistics marketplace for courier jobs, drivers, companies, and scheduled bookings.",
  },
  {
    slug: "festigra",
    title: "Festigra",
    headline: "Design concept: event tickets for Pakistan, with a dashboard to run it",
    client: "Our own concept",
    year: "2026",
    status: "Design concept",
    category: "Events",
    industry: "Ticketing",
    location: "Lahore, Karachi, Islamabad — Pakistan",
    summary:
      "A design for an event ticket app covering concerts, workshops, culture and sports, plus the dashboard a team would need to run it.",
    overview:
      "The idea: people find events in their city and buy tickets. The dashboard covers events, orders, organizers, payouts, support and reviews.",
    challenge:
      "Event discovery and ticketing in Pakistan were fragmented. Operators needed KYC, payouts, fraud alerts, and support in one place.",
    solution:
      "We designed the ticket shop and the dashboard side by side, with separate views for organizers, staff and admins.",
    services: [
      "Marketplace Development",
      "Product Design",
      "Full-Stack Engineering",
    ],
    images: [
      {
        src: "/images/work/festigra.webp",
        alt: "Festigra admin dashboard for event ticketing operations",
      },
    ],
    seoTitle: "Festigra Ticketing Design Concept | ValidMVPs",
    seoDescription:
      "Festigra is a design concept by ValidMVPs for event tickets in Pakistan, with a dashboard for organizers and admins.",
  },
  {
    slug: "festigro",
    title: "Festigro",
    headline: "Design concept: one place to plan and run a festival",
    client: "Our own concept",
    year: "2026",
    status: "Design concept",
    category: "SaaS",
    industry: "Events",
    summary:
      "A design for a tool that helps organizers run a festival: sign-ups, QR tickets, vendors and parking in one dashboard.",
    overview:
      "The idea: one dashboard to plan a festival and run it on the day, in more than one language.",
    challenge:
      "Large festivals were run on spreadsheets and disconnected tools, which created registration bottlenecks and ticket-verification failures.",
    solution:
      "We designed a monthly planner, checked profiles, staff roles and payouts as one product.",
    services: [
      "AI Integration",
      "SaaS Development",
      "UX Optimization",
      "Full-Stack Engineering",
      "Technical Architecture",
    ],
    images: [
      {
        src: "/images/work/festigro.webp",
        alt: "Festigro festival management calendar, KYC, and user admin",
      },
    ],
    seoTitle: "Festigro Festival Design Concept | ValidMVPs",
    seoDescription:
      "Festigro is a design concept by ValidMVPs for running festivals: sign-ups, QR tickets, vendors and parking in one dashboard.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
