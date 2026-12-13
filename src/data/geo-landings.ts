export type GeoCard = { title: string; desc: string };
export type GeoLink = { href: string; label: string; desc: string };
export type GeoFaq = { q: string; a: string };
export type GeoCitation = { href: string; label: string };

export type GeoLandingContent = {
  country: "Qatar" | "Saudi Arabia" | "United States" | "United Kingdom" | "United Arab Emirates";
  countryCode: "QA" | "SA" | "US" | "GB" | "AE";
  /** Short market name for buttons and headings, e.g. "US" or "Abu Dhabi". Defaults to country. */
  marketLabel?: string;
  serviceType: string;
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  offeringsHeading: string;
  offeringsIntro: string;
  offerings: GeoCard[];
  proofHeading: string;
  proofIntro: string;
  proof: GeoCard[];
  industriesHeading?: string;
  industries?: GeoCard[];
  related: GeoLink[];
  citations: GeoCitation[];
  faqs: GeoFaq[];
  phonePlaceholder: string;
  defaultService: string;
  ctaHeading: string;
  ctaBody: string;
};

const qatarRelatedMvp: GeoLink[] = [
  {
    href: "/qatar/lovable-export/",
    label: "Lovable export in Qatar",
    desc: "Harden a Lovable prototype for Doha hosting, Arabic RTL, and PDPL.",
  },
  {
    href: "/qatar/replit-to-production/",
    label: "Replit to production in Qatar",
    desc: "Move a Replit app off SQLite onto production infra founders can own.",
  },
  {
    href: "/blog/qstp-product-development-fund/",
    label: "QSTP Product Development Fund",
    desc: "How QSTP co-funding works and what reviewers expect from the codebase.",
  },
];

const saudiRelatedMvp: GeoLink[] = [
  {
    href: "/saudi-arabia/lovable-export/",
    label: "Lovable export in Saudi Arabia",
    desc: "Export Lovable to a KSA-ready stack with Arabic UX and regional hosting.",
  },
  {
    href: "/saudi-arabia/replit-to-production/",
    label: "Replit to production in Saudi Arabia",
    desc: "Migrate Replit prototypes onto AWS Middle East with SAMA-aware architecture.",
  },
  {
    href: "/blog/how-to-qualify-ntdp-mvplab-grant/",
    label: "NTDP MVPLab grant guide",
    desc: "What Saudi founders need in the product to qualify for MVPLab support.",
  },
];

export const geoLandings: Record<string, GeoLandingContent> = {
  "qatar-mvp": {
    country: "Qatar",
    countryCode: "QA",
    serviceType: "MVP Development",
    eyebrow: "Doha · Lusail · QFC",
    h1: "MVP Development Company in Qatar",
    title: "Qatar MVP Development: 4–8 Weeks, from $3,999 | ValidMVPs",
    description:
      "Production MVPs for Doha founders in 4–8 weeks, from $3,999. PDPL-aware hosting, QPay/NAPS payments and builds ready for QSTP or QDB review.",
    intro:
      "ValidMVPs is an MVP development company for Qatar founders who need a working product, not a pitch deck. We ship production-grade web and mobile MVPs in 4–8 weeks with Arabic RTL, QPay/NAPS paths, and architecture that can sit in a QSTP or QDB review.",
    offeringsHeading: "What Qatar founders actually hire us to build",
    offeringsIntro:
      "Most Qatar founders come to us needing proof of validation, funding fit, and GCC payments, so that is where we start.",
    offerings: [
      {
        title: "Validation MVP for QSTP and QDB",
        desc: "We scope the smallest product that proves demand for Qatari users, then document assumptions so a QSTP Product Development Fund or QDB conversation has evidence instead of slides.",
      },
      {
        title: "Investor-ready Doha MVP",
        desc: "We ship auth, dashboards, APIs, and analytics on Next.js and PostgreSQL so DIC, QBIC, and regional VCs can click a live URL during diligence.",
      },
      {
        title: "Arabic RTL and bilingual UX",
        desc: "Consumer and SME products in Qatar usually need Arabic-first or bilingual interfaces. We design RTL layout, Arabic copy support, and locale-aware forms from sprint one.",
      },
      {
        title: "QPay and NAPS-ready checkout",
        desc: "We do not fake local payments. Checkout is designed so QPay or NAPS can be added without rewriting the order model when you leave Stripe test mode.",
      },
      {
        title: "PDPL-aware data model",
        desc: "Qatar PDPL changes how you store personal data. We design consent, access control, and regional hosting options before the first production user lands.",
      },
      {
        title: "Prototype to production handoff",
        desc: "If you already have Figma, Lovable, or Replit, we rebuild the core flows on a stack you own. See our Qatar Lovable export and Replit migration pages for those paths.",
      },
    ],
    proofHeading: "Built for Qatar’s funding and compliance reality",
    proofIntro:
      "QSTP, QFC, and PDPL shape what a Qatar MVP needs from day one. These are the facts we engineer against.",
    proof: [
      {
        title: "QSTP Product Development Fund fit",
        desc: "QSTP's Product Development Fund has co-funded up to 50% of product development, up to QAR 1.2 million per project; check qstp.qa for current programmes. Reviewers look for a commercializable product, local registration or Qatar benefit, and engineering that is not a throwaway prototype.",
      },
      {
        title: "Qatar PDPL from the schema up",
        desc: "Personal data handling, access logs, and a hosting story in the Middle East region are designed before launch so a later legal review does not force a rewrite.",
      },
      {
        title: "Timezone overlap with Doha",
        desc: "Sprint reviews land on Asia/Qatar business hours. Founders in West Bay, Lusail, and Education City get same-day answers, not overnight tickets.",
      },
      {
        title: "100% IP on day one",
        desc: "The GitHub repo, cloud project, and domains are yours. That matters when QFC counsel or a seed investor asks who owns the code.",
      },
    ],
    industriesHeading: "Qatar industries we ship first versions for",
    industries: [
      {
        title: "Fintech and QFC",
        desc: "Onboarding, KYC placeholders, and payment rails designed so QFC or QCB conversations do not start with “the demo is on Replit.”",
      },
      {
        title: "Healthtech",
        desc: "Appointment, clinic, and patient-lite flows with access control that can later map to local privacy expectations.",
      },
      {
        title: "EdTech and Education City",
        desc: "Course delivery and student engagement MVPs for teams selling into schools, universities, or corporate academies in Doha.",
      },
      {
        title: "Retail and marketplaces",
        desc: "Listings, checkout, and bilingual catalogs for Qatar retail founders who need to test demand before a full store build.",
      },
      {
        title: "Logistics and delivery",
        desc: "Booking, tracking, and dispatcher-lite MVPs for last-mile and B2B logistics operators serving Doha and industrial zones.",
      },
    ],
    related: qatarRelatedMvp,
    citations: [
      { href: "https://qstp.org.qa/", label: "Qatar Science & Technology Park" },
      {
        href: "/blog/qatar-pdpl-startup-compliance/",
        label: "Qatar PDPL startup guide",
      },
    ],
    faqs: [
      {
        q: "How much does MVP development cost in Qatar?",
        a: "A focused MVP starts at a fixed $3,999. Larger production builds, such as fintech or multi-tenant products that need QPay/NAPS and PDPL controls, are scoped separately and typically land between $15,000 and $35,000. You get a fixed quote after scoping, before any work starts.",
      },
      {
        q: "How long does MVP development take in Doha?",
        a: "ValidMVPs delivers a usable MVP in 4–8 weeks. Week one locks scope and the validation goal. Weekly demos keep the product aligned with Qatari users, not a backlog of nice-to-haves.",
      },
      {
        q: "Do you work with QSTP or QDB-backed startups?",
        a: "Yes. We structure the repo, documentation, and architecture so a QSTP Product Development Fund or QDB reviewer can inspect a real product. We do not write the grant application for you, but we build the software those programs expect to see.",
      },
      {
        q: "Do you include Arabic in the MVP?",
        a: "Yes when the product will be used in Qatar. Arabic RTL, bilingual labels, and locale-aware forms are part of the default Qatar build, not a later localization project.",
      },
      {
        q: "Can you take over a Lovable or Replit prototype in Qatar?",
        a: "Yes. Use our Lovable export in Qatar or Replit to production in Qatar pages if the idea already exists in those tools. We harden the code, move hosting off the prototype platform, and keep the product in your accounts.",
      },
    ],
    phonePlaceholder: "+974 1234 5678",
    defaultService: "mvp-development",
    ctaHeading: "Start a Qatar MVP sprint",
    ctaBody:
      "Share the idea, the funding path (QSTP, QDB, angels), and whether you already have Lovable or Replit. We reply with a 4–8 week plan.",
  },
  "qatar-lovable": {
    country: "Qatar",
    countryCode: "QA",
    serviceType: "Lovable Export",
    eyebrow: "Lovable.dev → production · Qatar",
    h1: "Lovable Export Service in Qatar",
    title: "Lovable Export in Qatar | Production Apps | ValidMVPs",
    description:
      "Export and harden Lovable prototypes for Qatar founders from $1,499. Next.js ownership, PDPL-aware data, Arabic RTL, and Doha-ready hosting in 48 hours to 1 week.",
    intro:
      "ValidMVPs exports Lovable apps for Qatar founders who hit platform limits, from $1,499. We take the Lovable codebase, harden it into a Next.js app you own, add Arabic RTL if needed, and deploy to infrastructure that can satisfy Qatar PDPL and QSTP reviewers.",
    offeringsHeading: "What a Qatar Lovable export actually includes",
    offeringsIntro:
      "Downloading the zip is not an export. Qatar buyers need ownership, hosting, and a product that still works in Arabic.",
    offerings: [
      {
        title: "Full repo ownership off Lovable",
        desc: "We extract the project into GitHub, strip Lovable lock-in, and leave you with a standard React/Next.js repo your next engineer can open without a Lovable seat.",
      },
      {
        title: "Production hardening",
        desc: "We refactor generated components, fix auth and env secrets, add proper error boundaries, and stop shipping prototype-only patterns into Doha user traffic.",
      },
      {
        title: "Supabase and Postgres security",
        desc: "Row Level Security, service keys out of the client, and a data model that can host in a Middle East region when PDPL or a customer contract requires it.",
      },
      {
        title: "Arabic RTL pass",
        desc: "Lovable UIs are often LTR-only. We correct layout direction, fonts, and form alignment so Qatari users are not reading a mirrored English mock.",
      },
      {
        title: "Vercel, AWS, or GCC hosting",
        desc: "We deploy to Vercel or AWS Middle East depending on latency and data-residency needs. You keep the cloud account.",
      },
      {
        title: "Handoff for QSTP diligence",
        desc: "You get a README, env template, and architecture notes. That is what a technical reviewer wants when the product started as a vibe-coded Lovable app.",
      },
    ],
    proofHeading: "Why Qatar teams export Lovable instead of staying on it",
    proofIntro:
      "Lovable is fast for demos. Investors, QSTP, and enterprise pilots in Doha ask for Git history, hosting you control, and a privacy story.",
    proof: [
      {
        title: "No vendor lock-in for QFC and enterprise pilots",
        desc: "Procurement teams in Qatar will not sign a pilot that only lives on a consumer AI builder. Export puts the app on your domain and your cloud.",
      },
      {
        title: "PDPL is easier on owned infrastructure",
        desc: "You cannot answer a data-subject request if you do not control the database. Export plus RLS is the difference between a demo and a compliant MVP.",
      },
      {
        title: "48 hours to about one week",
        desc: "Most Lovable exports for Qatar founders finish in days, not a new 8-week build, unless we also expand the product into a full MVP sprint.",
      },
    ],
    industriesHeading: "Typical Lovable exports we see from Doha",
    industries: [
      {
        title: "Internal ops tools",
        desc: "Founders prototype dashboards in Lovable, then need SSO, roles, and a real database before staff in Doha will use it daily.",
      },
      {
        title: "Marketplace and booking UIs",
        desc: "Pretty Lovable fronts that break on payments, RTL, and file uploads. We keep the UI intent and replace the fragile layer.",
      },
      {
        title: "AI wrappers",
        desc: "Prompt UIs that must move API keys server-side before you put Qatari customer data through an LLM.",
      },
    ],
    related: [
      {
        href: "/qatar/mvp-development/",
        label: "MVP development in Qatar",
        desc: "If the Lovable app is only a sketch, start with a full 4–8 week MVP instead of an export.",
      },
      {
        href: "/qatar/replit-to-production/",
        label: "Replit to production in Qatar",
        desc: "Same outcome if the prototype lives on Replit instead of Lovable.",
      },
      {
        href: "/services/lovable-export/",
        label: "Global Lovable export service",
        desc: "Stack details for founders outside Qatar and Saudi Arabia.",
      },
    ],
    citations: [
      { href: "https://lovable.dev/", label: "Lovable" },
      {
        href: "/blog/export-lovable-to-github-production/",
        label: "Lovable export guide",
      },
    ],
    faqs: [
      {
        q: "Can you export a Lovable app for a Qatar-based startup?",
        a: "Yes. ValidMVPs extracts the Lovable project, hardens it into a production Next.js app, and deploys it under your GitHub and cloud accounts. Qatar-specific work includes Arabic RTL and a PDPL-aware data layer.",
      },
      {
        q: "How long does a Lovable export take in Qatar?",
        a: "Most exports complete in 48 hours to one week. If the Lovable app is incomplete and you need new product scope, we switch you onto a Qatar MVP sprint instead of pretending an export covers it.",
      },
      {
        q: "Will we still depend on Lovable after export?",
        a: "No. The goal is zero platform dependency. You can keep using Lovable for experiments, but production traffic runs on infrastructure you own.",
      },
      {
        q: "Can the exported app host in the Middle East?",
        a: "Yes. We can deploy to AWS Middle East or keep Vercel with a regional database when a customer, QSTP reviewer, or PDPL advice requires it.",
      },
      {
        q: "Do you fix AI-generated code quality?",
        a: "Yes. Export without hardening leaves you with untyped components, leaked secrets, and unscalable state. Hardening is the service, not a zip file.",
      },
    ],
    phonePlaceholder: "+974 1234 5678",
    defaultService: "lovable-export",
    ctaHeading: "Export your Lovable app for Qatar",
    ctaBody:
      "Send the Lovable project link. We tell you whether you need a fast export or a full Qatar MVP rebuild.",
  },
  "qatar-replit": {
    country: "Qatar",
    countryCode: "QA",
    serviceType: "Replit to Production",
    eyebrow: "Replit → cloud · Qatar",
    h1: "Replit to Production in Qatar",
    title: "Replit to Production in Qatar | ValidMVPs",
    description:
      "Migrate Replit prototypes to production for Qatar founders. Replace SQLite, harden secrets, and deploy to cloud you own — with PDPL and QSTP in mind.",
    intro:
      "ValidMVPs migrates Replit apps to production for Qatar founders who need something investors and users can trust. We extract the Replit project, replace prototype databases, lock secrets, and deploy to Google Cloud, AWS Middle East, or Vercel under your accounts.",
    offeringsHeading: "The Replit gaps that break in Doha production",
    offeringsIntro:
      "Replit is excellent for a weekend demo. It is a poor home for Qatari customer data, uptime promises, or a QSTP technical review.",
    offerings: [
      {
        title: "Extract and clean the Replit repo",
        desc: "We clone the environment, remove Replit-only config, pin dependencies, and produce a GitHub repo a senior engineer in Doha can run locally.",
      },
      {
        title: "Leave SQLite behind",
        desc: "Prototype SQLite files do not survive concurrent users. We move you to PostgreSQL or Cloud SQL with backups and connection pooling.",
      },
      {
        title: "Secrets and IAM",
        desc: "API keys leave the Replit Secrets UI and go into a real secret manager. That is non-negotiable before you process Qatar user data.",
      },
      {
        title: "Docker and CI/CD",
        desc: "We containerize the app and add GitHub Actions so every commit can deploy without someone clicking Run on Replit.",
      },
      {
        title: "Regional hosting options",
        desc: "Deploy close to Doha users. We pick Cloud Run, AWS, or Vercel based on the stack you already wrote in Replit.",
      },
      {
        title: "Production monitoring",
        desc: "Logs, error tracking, and uptime so a failed cron job is not discovered by a QFC pilot user.",
      },
    ],
    proofHeading: "What Qatar buyers need after Replit",
    proofIntro:
      "The conversion is not “host it somewhere else.” It is making the prototype look like a company asset.",
    proof: [
      {
        title: "Investor diligence",
        desc: "Seed conversations in Doha stall when the only URL is a Replit app that sleeps. A custom domain and owned cloud project close that gap.",
      },
      {
        title: "PDPL and data residency questions",
        desc: "You cannot map personal data flows if the database is an opaque Replit volume. Migration makes the data plane inspectable.",
      },
      {
        title: "Same product, better foundation",
        desc: "We keep your features. We change the parts that fail under real traffic: database, secrets, process model, and deploy path.",
      },
    ],
    industriesHeading: "Replit migrations we run for Qatar teams",
    industries: [
      {
        title: "AI and agent demos",
        desc: "LangChain or OpenAI wrappers that timeout on Replit and leak keys. We move inference server-side and add rate limits.",
      },
      {
        title: "Internal CRMs and trackers",
        desc: "Staff tools that started as a Replit hackathon and now need roles, backups, and a Doha-friendly login.",
      },
      {
        title: "Student and EdTech projects",
        desc: "Education City teams that outgrew Replit Always On and need a real staging/production split.",
      },
    ],
    related: [
      {
        href: "/qatar/mvp-development/",
        label: "MVP development in Qatar",
        desc: "Choose this if Replit is a sketch and the product still needs to be designed.",
      },
      {
        href: "/qatar/lovable-export/",
        label: "Lovable export in Qatar",
        desc: "Same hardening path if the prototype is Lovable instead of Replit.",
      },
      {
        href: "/replit-to-production/",
        label: "Replit to production overview",
        desc: "Global playbook for extract, harden, and deploy.",
      },
    ],
    citations: [
      { href: "https://replit.com/", label: "Replit" },
      {
        href: "/blog/replit-to-production-scalable-architecture/",
        label: "Replit production architecture",
      },
    ],
    faqs: [
      {
        q: "Can you move a Replit app to production for a Qatar startup?",
        a: "Yes. ValidMVPs extracts the Replit project, replaces prototype infrastructure, and deploys to cloud accounts you own. Qatar work includes timezone-aligned delivery and a PDPL-aware data plane.",
      },
      {
        q: "How fast is a Replit to production migration in Qatar?",
        a: "A clean Python or Node app can move in 48 hours. Messy notebooks, SQLite sprawl, or missing env docs take closer to a week. If the Replit app is not the real product, we recommend a Qatar MVP sprint.",
      },
      {
        q: "Do we keep the same Replit code?",
        a: "We keep the business logic. We change hosting, database, secrets, and anything that only works inside Replit’s runtime.",
      },
      {
        q: "Where do you host after leaving Replit?",
        a: "Usually Google Cloud Run, AWS Middle East, or Vercel plus a managed Postgres. You hold the accounts so a future in-house engineer in Doha is not locked to us.",
      },
      {
        q: "Will this help with QSTP or investor demos?",
        a: "Yes. A custom domain, Git history, and production database are what technical reviewers expect. A sleeping Replit URL is not.",
      },
    ],
    phonePlaceholder: "+974 1234 5678",
    defaultService: "replit-migration",
    ctaHeading: "Move your Replit app off prototype hosting",
    ctaBody:
      "Send the Replit URL and language stack. We reply with a 48-hour vs one-week plan for Qatar production.",
  },
  "saudi-mvp": {
    country: "Saudi Arabia",
    countryCode: "SA",
    serviceType: "MVP Development",
    eyebrow: "Riyadh · Jeddah · NEOM-adjacent",
    h1: "MVP Development Company in Saudi Arabia",
    title: "Saudi MVP Development: 4–8 Weeks, from $3,999 | ValidMVPs",
    description:
      "Production MVPs for Riyadh and Jeddah founders in 4–8 weeks, from $3,999. In-Kingdom hosting, ZATCA-ready invoicing and NTDP MVPLab-ready builds.",
    intro:
      "ValidMVPs is an MVP development company for Saudi founders who need a product that survives SAMA, ZATCA, and seed diligence. We ship production-grade MVPs in 4–8 weeks for Riyadh, Jeddah, and national startups — with Arabic-first UX and infrastructure that can live in-Kingdom when residency rules require it.",
    offeringsHeading: "What Saudi founders need that generic MVP shops skip",
    offeringsIntro:
      "Vision 2030 capital is real. So are SAMA sandbox rules, ZATCA e-invoicing, and NTDP MVPLab technical bars. We build for those constraints first.",
    offerings: [
      {
        title: "NTDP MVPLab-aligned builds",
        desc: "We structure the MVP so a National Technology Development Program MVPLab conversation has a working product, not a Figma file. Grant paperwork stays yours; the software is built to the bar those programs imply.",
      },
      {
        title: "SAMA sandbox-aware fintech MVPs",
        desc: "Payments, lending, and open-banking experiments get encryption, access control, and an in-Kingdom hosting path before you apply to the SAMA Regulatory Sandbox.",
      },
      {
        title: "ZATCA Phase 2 ready invoicing paths",
        desc: "B2B SaaS selling into Saudi companies eventually hits FATOORAH. We design invoice objects so ZATCA integration is an add-on, not a rewrite.",
      },
      {
        title: "Arabic-first and Hijri-aware UX",
        desc: "Saudi consumer and SME products are not English dashboards with an Arabic toggle. We ship RTL layout and calendar/locale support in the first release when the user base is in KSA.",
      },
      {
        title: "Mada and STC Pay pathways",
        desc: "Checkout models assume local wallets and cards, not only Stripe. We leave clean interfaces for Mada and STC Pay when you leave test payments.",
      },
      {
        title: "Riyadh VC diligence pack",
        desc: "Repos, env docs, and architecture notes that Oqal, Raed Ventures, Impact46, and Vision Ventures associates can actually inspect.",
      },
    ],
    proofHeading: "Engineered for Kingdom rules, not US defaults",
    proofIntro:
      "Hosting in Virginia by default is how Saudi MVPs fail their first bank or government-adjacent review. We decide residency in week one.",
    proof: [
      {
        title: "Saudi PDPL and data residency",
        desc: "Personal and financial data can require in-Kingdom storage. We plan AWS Saudi / Middle East or equivalent before the first production dataset exists.",
      },
      {
        title: "Vision 2030 sector fit",
        desc: "Fintech, logistics, health, and tourism products are scoped against how Saudi buyers and giga-project adjacent customers actually procure software.",
      },
      {
        title: "AST working hours",
        desc: "Sprint reviews match Riyadh time. You are not waiting for a US evening to unblock a ZATCA or Absher-related integration question.",
      },
      {
        title: "100% IP ownership",
        desc: "Code, cloud, and domains stay in the founder’s company. That is what MISA-registered entities and local counsel expect.",
      },
    ],
    industriesHeading: "Saudi verticals we ship first versions into",
    industries: [
      {
        title: "Fintech",
        desc: "Sandbox-friendly MVPs with audit logs, encryption, and residency. Read our SAMA sandbox engineering notes before you pitch a bank.",
      },
      {
        title: "Logistics and mobility",
        desc: "Fleet, last-mile, and marketplace MVPs for Vision 2030 logistics plays out of Riyadh and Jeddah.",
      },
      {
        title: "Health and insurance-lite",
        desc: "Booking and workflow tools with access control that can later meet sector privacy expectations.",
      },
      {
        title: "Proptech and REGA-aware tools",
        desc: "Listings and transaction-lite products designed so regulatory fields are data, not afterthoughts.",
      },
      {
        title: "Enterprise SaaS for KSA companies",
        desc: "Internal tools that need Arabic, ZATCA invoice objects, and SSO before a Riyadh enterprise will pilot.",
      },
    ],
    related: saudiRelatedMvp,
    citations: [
      { href: "https://www.vision2030.gov.sa/", label: "Saudi Vision 2030" },
      {
        href: "/blog/sama-sandbox-compliance/",
        label: "SAMA sandbox MVP guide",
      },
      {
        href: "/blog/how-to-qualify-ntdp-mvplab-grant/",
        label: "NTDP MVPLab eligibility and application guide",
      },
      {
        href: "/ar/blog/mvplab-guide/",
        label: "دليل MVPLab بالعربية",
      },
    ],
    faqs: [
      {
        q: "How much does MVP development cost in Saudi Arabia?",
        a: "A focused MVP starts at a fixed $3,999. Larger production builds with fintech controls, Arabic UX, and in-Kingdom hosting are scoped separately and typically range from $15,000 to $40,000. You get a fixed quote after scoping, before any work starts.",
      },
      {
        q: "How long does an MVP take in Riyadh?",
        a: "ValidMVPs delivers in 4–8 weeks. Fintech or ZATCA-heavy scopes sit at the longer end because compliance architecture is in the critical path, not a phase-two myth.",
      },
      {
        q: "Do you help with NTDP MVPLab?",
        a: "We build the product MVPLab reviewers can evaluate. We do not file the grant for you. The codebase, hosting story, and documentation are designed so the technical bar is not why you get rejected.",
      },
      {
        q: "Can you host in Saudi Arabia?",
        a: "Yes when the use case needs it. Fintech, health, and government-adjacent MVPs default to an in-Kingdom or Middle East region plan. Consumer apps with no residency constraint can start on Vercel and migrate later — we tell you which bucket you are in during discovery.",
      },
      {
        q: "Can you take a Replit or Lovable prototype live in KSA?",
        a: "Yes. Use our Saudi Lovable export or Saudi Replit to production pages when the idea already exists in those tools. Use this MVP page when you still need product design, not only a hosting move.",
      },
    ],
    phonePlaceholder: "+966 5X XXX XXXX",
    defaultService: "mvp-development",
    ctaHeading: "Start a Saudi MVP sprint",
    ctaBody:
      "Tell us the city, the sector (fintech, logistics, SaaS), and whether SAMA, ZATCA, or MVPLab is in play. We return a 4–8 week plan.",
  },
  "saudi-lovable": {
    country: "Saudi Arabia",
    countryCode: "SA",
    serviceType: "Lovable Export",
    eyebrow: "Lovable.dev → production · KSA",
    h1: "Lovable Export Service in Saudi Arabia",
    title: "Lovable Export in Saudi Arabia | ValidMVPs",
    description:
      "Export Lovable prototypes for Saudi founders from $1,499. Harden AI code, add Arabic RTL, and deploy on infrastructure that can meet PDPL and Vision 2030 buyers.",
    intro:
      "ValidMVPs exports Lovable apps for Saudi founders who need to leave the builder, from $1,499. We turn the Lovable project into a Next.js application you own, add Arabic-first UX, and deploy to accounts that can satisfy PDPL, enterprise procurement, and Riyadh investors.",
    offeringsHeading: "Saudi-specific Lovable export work",
    offeringsIntro:
      "A US-centric export still fails in Riyadh if RTL is broken and the database lives in the wrong region.",
    offerings: [
      {
        title: "Owned GitHub repo, no Lovable seat required",
        desc: "Production no longer depends on a Lovable workspace. Your Riyadh engineer or next agency can clone and ship.",
      },
      {
        title: "Hardening of AI-generated React",
        desc: "We fix leaked keys, untyped blobs, and client-side business rules before Saudi users hit the app.",
      },
      {
        title: "Arabic RTL and KSA locale",
        desc: "We correct direction, type, and forms. Hijri display is added when the product is consumer or government-adjacent.",
      },
      {
        title: "PDPL-aware Supabase/Postgres",
        desc: "RLS, server-only secrets, and a path to AWS Saudi or Middle East when personal data cannot stay on a default US project.",
      },
      {
        title: "ZATCA-ready data shapes",
        desc: "If the Lovable app sells to businesses, invoice and VAT fields are modeled so FATOORAH is not a surprise six months later.",
      },
      {
        title: "Deploy on your Vercel or AWS",
        desc: "Custom domain, env split, and a README written for a KSA technical reviewer, not a hobby deploy.",
      },
    ],
    proofHeading: "Why Saudi teams cannot stay on Lovable for production",
    proofIntro:
      "Vision 2030 buyers and banks will not run customer data on a consumer AI coding platform. Export is the procurement unlock.",
    proof: [
      {
        title: "Enterprise and PIF-adjacent pilots",
        desc: "Security questionnaires ask where the code lives and who can access the database. Lovable is the wrong answer. Your cloud project is the right one.",
      },
      {
        title: "Days, not another 8-week MVP",
        desc: "If the Lovable app already expresses the product, export is 48 hours to a week. If it is only a visual, we route you to Saudi MVP development instead.",
      },
      {
        title: "Same hardening we use globally, localized",
        desc: "The global Lovable export playbook still applies. Saudi work adds residency, Arabic, and ZATCA-aware modeling.",
      },
    ],
    industriesHeading: "Lovable exports we see from Riyadh and Jeddah",
    industries: [
      {
        title: "Founder demos for Oqal and VCs",
        desc: "Pretty Lovable decks that need a real URL, Git history, and auth before a partner meeting.",
      },
      {
        title: "Internal tools for family offices and SMEs",
        desc: "Ops dashboards that must move to SSO and owned hosting before staff in KSA will put real data in.",
      },
      {
        title: "AI products",
        desc: "Prompt UIs that must stop shipping OpenAI keys to the browser before a SDAIA-aware customer asks questions.",
      },
    ],
    related: [
      {
        href: "/saudi-arabia/mvp-development/",
        label: "MVP development in Saudi Arabia",
        desc: "Use this when Lovable is only a sketch and you still need product scope.",
      },
      {
        href: "/saudi-arabia/replit-to-production/",
        label: "Replit to production in Saudi Arabia",
        desc: "Same production move if the prototype is Replit.",
      },
      {
        href: "/blog/harden-ai-generated-code/",
        label: "Harden AI-generated code",
        desc: "What we strip out of vibe-coded frontends before production.",
      },
    ],
    citations: [
      { href: "https://lovable.dev/", label: "Lovable" },
      {
        href: "/blog/export-lovable-to-github-production/",
        label: "Lovable to GitHub production",
      },
    ],
    faqs: [
      {
        q: "Do you export Lovable apps for Saudi startups?",
        a: "Yes. ValidMVPs extracts the Lovable codebase, hardens it, adds Arabic RTL when needed, and deploys to cloud you own. Saudi work includes PDPL hosting choices and ZATCA-aware data when you sell B2B.",
      },
      {
        q: "How long does a Lovable export take in Saudi Arabia?",
        a: "Most complete in 48 hours to one week. Incomplete products are better served by a Saudi MVP sprint so we do not export a half-built idea.",
      },
      {
        q: "Can the app run in the Saudi cloud region?",
        a: "Yes when PDPL or a customer requires it. We can keep Vercel for the frontend and place Postgres in AWS Saudi / Middle East, or move more of the stack in-Kingdom.",
      },
      {
        q: "Will Arabic work after export?",
        a: "Lovable outputs are often English LTR. We include an RTL and locale pass as part of the Saudi export so Riyadh users are not navigating a mirrored UI.",
      },
      {
        q: "Is this the same as your global Lovable export?",
        a: "The engineering core is the same. The Saudi export also covers data residency, Arabic, and Vision 2030 procurement language.",
      },
    ],
    phonePlaceholder: "+966 5X XXX XXXX",
    defaultService: "lovable-export",
    ctaHeading: "Export Lovable for the Saudi market",
    ctaBody:
      "Send the Lovable link and whether you need in-Kingdom hosting. We tell you export vs full MVP within one working day.",
  },
  "saudi-replit": {
    country: "Saudi Arabia",
    countryCode: "SA",
    serviceType: "Replit to Production",
    eyebrow: "Replit → cloud · KSA",
    h1: "Replit to Production in Saudi Arabia",
    title: "Replit to Production in Saudi Arabia | ValidMVPs",
    description:
      "Migrate Replit prototypes to production for Saudi founders. Leave SQLite, lock secrets, and host on infrastructure that can pass PDPL and SAMA questions.",
    intro:
      "ValidMVPs migrates Replit apps to production for Saudi founders. We extract the project, replace prototype databases, move secrets into a real manager, and deploy to AWS Middle East, Cloud Run, or Vercel — with an in-Kingdom path when SAMA or PDPL requires it.",
    offeringsHeading: "What we change when a Riyadh team leaves Replit",
    offeringsIntro:
      "Always-on Replit is not a production strategy for KSA customer data. The migration is infrastructure, not a new product idea.",
    offerings: [
      {
        title: "Repo extraction and dependency freeze",
        desc: "GitHub becomes the source of truth. Replit-only config is removed so a Jeddah or Riyadh engineer can `docker compose up` without a Replit account.",
      },
      {
        title: "Postgres instead of SQLite",
        desc: "We migrate data and add backups. Concurrent Saudi users will not lock a file database.",
      },
      {
        title: "Secret Manager and IAM",
        desc: "Keys leave Replit Secrets. That is required before you touch national ID, IBAN, or health data even in a sandbox.",
      },
      {
        title: "CI/CD and containers",
        desc: "GitHub Actions deploys to Cloud Run or AWS. Nobody clicks Run on Replit for a production hotfix at 11pm AST.",
      },
      {
        title: "Residency-capable hosting",
        desc: "Default US regions are a SAMA conversation killer. We place data in Saudi or Middle East regions when the product is financial, health, or government-adjacent.",
      },
      {
        title: "Arabic and timezone cleanup",
        desc: "We fix locale, RTL if the UI needs it, and AST logging so ops in Riyadh can read incidents in local time.",
      },
    ],
    proofHeading: "Why Saudi production cannot stay on Replit",
    proofIntro:
      "SAMA sandbox, NTDP, and enterprise security reviews all ask the same question: where does the system run, and who holds the keys?",
    proof: [
      {
        title: "SAMA and bank pilots",
        desc: "A Replit URL will not survive a sandbox information-security appendix. Owned cloud, encryption, and logs will.",
      },
      {
        title: "NTDP and Vision 2030 optics",
        desc: "Grant and accelerator technical screens expect a real deployment. We keep your features and change the substrate.",
      },
      {
        title: "48 hours to a week",
        desc: "Clean Node or Python apps move fast. Notebooks and tangled SQLite take longer. If Replit is not actually the product, we send you to Saudi MVP development.",
      },
    ],
    industriesHeading: "Replit migrations from Saudi teams",
    industries: [
      {
        title: "Fintech prototypes",
        desc: "Open banking and wallet demos that must leave Replit before a sandbox filing.",
      },
      {
        title: "AI copilots",
        desc: "Agent demos that timeout and leak keys. We move model calls server-side with rate limits.",
      },
      {
        title: "University and accelerator builds",
        desc: "Hackathon Replit apps that need a company-grade home after Monsha’at or an accelerator demo day.",
      },
    ],
    related: [
      {
        href: "/saudi-arabia/mvp-development/",
        label: "MVP development in Saudi Arabia",
        desc: "Choose this if Replit is a sketch, not the product.",
      },
      {
        href: "/saudi-arabia/lovable-export/",
        label: "Lovable export in Saudi Arabia",
        desc: "Same production move for Lovable prototypes.",
      },
      {
        href: "/blog/replit-to-production-scalable-architecture/",
        label: "Replit production architecture",
        desc: "How we replace SQLite, secrets, and process model.",
      },
    ],
    citations: [
      { href: "https://replit.com/", label: "Replit" },
      {
        href: "/blog/sama-sandbox-compliance/",
        label: "SAMA sandbox compliance",
      },
    ],
    faqs: [
      {
        q: "Can you migrate Replit to production for a Saudi startup?",
        a: "Yes. ValidMVPs extracts the Replit app, replaces prototype infrastructure, and deploys under your cloud accounts. Saudi work includes PDPL/SAMA-aware hosting and AST delivery.",
      },
      {
        q: "How long does Replit to production take in Saudi Arabia?",
        a: "Simple apps can move in 48 hours. Apps with SQLite sprawl, missing secrets docs, or mixed notebooks take about a week. We quote after seeing the Replit URL.",
      },
      {
        q: "Do you host in the Kingdom?",
        a: "When the use case requires it — especially fintech and regulated data — we plan AWS Saudi or Middle East from the migration, not after a bank asks.",
      },
      {
        q: "Will the app still work the same?",
        a: "User-facing features stay. Runtime, database, secrets, and deploy path change. That is the point of leaving Replit.",
      },
      {
        q: "Is this different from your global Replit page?",
        a: "The steps are the same. This page targets Saudi search intent: SAMA, PDPL, Riyadh diligence, and in-Kingdom hosting — which the global page does not lead with.",
      },
    ],
    phonePlaceholder: "+966 5X XXX XXXX",
    defaultService: "replit-migration",
    ctaHeading: "Get your Replit app production-ready in KSA",
    ctaBody:
      "Send the Replit URL and whether SAMA or PDPL applies. We reply with a 48-hour or one-week migration plan.",
  },
  "usa-saas": {
    country: "United States",
    countryCode: "US",
    marketLabel: "US",
    serviceType: "SaaS Development",
    eyebrow: "New York · San Francisco · Austin · Remote",
    h1: "SaaS Development Company for US Founders",
    title: "SaaS Development Company in the USA: MVPs from $3,999 | ValidMVPs",
    description:
      "SaaS development for US founders: multi-tenant products in 4–8 weeks from $3,999, Lovable and Replit exports from $1,499, and a technical team that stays after launch. 100% code ownership.",
    intro:
      "ValidMVPs is the technical team US founders hire when they need a real SaaS product, not another demo. We build multi-tenant SaaS in 4–8 weeks, take Lovable and Replit apps to production, and stay on as your engineers after launch. You own the repo, the cloud accounts and the domain from day one.",
    offeringsHeading: "What US founders hire us to build",
    offeringsIntro:
      "Most US founders who reach us have a deadline: a demo day, a design partner, a seed round or a first enterprise pilot. We scope to that date.",
    offerings: [
      {
        title: "Seed-ready SaaS MVP",
        desc: "Auth, teams and roles, billing, an admin panel and the one workflow your customers pay for, on Next.js and PostgreSQL. Fixed price from $3,999 for a focused build, with a fixed quote before any work starts.",
      },
      {
        title: "Multi-tenant B2B architecture",
        desc: "Tenant isolation, role-based access and audit-friendly logging designed in sprint one, so your first enterprise customer's security questionnaire does not force a rewrite.",
      },
      {
        title: "Stripe billing done properly",
        desc: "Stripe Checkout, subscriptions, trials, seats and webhooks wired into your data model, so upgrades, failed payments and cancellations behave the way your pricing page says they do.",
      },
      {
        title: "Lovable and Replit to production",
        desc: "If you built the first version in Lovable, Replit, Bolt or v0, we export it to GitHub, fix the security gaps, and deploy it to Vercel or AWS in your own accounts. Exports start at $1,499.",
      },
      {
        title: "AI features with real guardrails",
        desc: "LLM workflows, RAG over your customers' data and agent-style automation, with rate limits, cost controls and per-tenant data separation built in rather than added after the first bill.",
      },
      {
        title: "A technical team after launch",
        desc: "Some founders keep us on monthly once the MVP is live. You get the same engineers who built the product, working in your Slack and your sprint, without hiring a full in-house team yet.",
      },
    ],
    proofHeading: "Built for how US startups raise and sell",
    proofIntro:
      "US investors and enterprise buyers ask the same questions early. We build the product so you have good answers.",
    proof: [
      {
        title: "Clean code for technical diligence",
        desc: "Seed and Series A investors increasingly ask a technical advisor to look at the repo. We ship typed code, a documented setup, environment separation and a deploy pipeline, so that review is short.",
      },
      {
        title: "SOC 2-friendly from the start",
        desc: "We do not issue SOC 2 reports, an independent auditor does. What we do is build the access control, logging, backups and change history that the AICPA trust services criteria look for, so the audit is about paperwork, not rebuilding.",
      },
      {
        title: "Privacy-aware data model",
        desc: "If you sell to consumers in California, the CCPA gives them rights to know, delete and correct their data. We design export and delete paths into the schema so you can honor those requests without manual database work.",
      },
      {
        title: "Working hours that overlap",
        desc: "Our team works from Karachi and keeps a daily overlap with US East Coast mornings for calls, reviews and fixes. You see progress in a weekly demo and in Slack every day.",
      },
    ],
    industriesHeading: "US products we ship first versions for",
    industries: [
      {
        title: "B2B SaaS and vertical software",
        desc: "Workflow tools, dashboards and internal platforms for one industry, with roles, approvals and reporting that match how that industry actually works.",
      },
      {
        title: "AI-first products",
        desc: "Copilots, document processing and agent workflows where the hard part is reliable output, cost control and keeping each customer's data separate.",
      },
      {
        title: "Marketplaces",
        desc: "Two- and three-sided marketplaces with onboarding, listings, messaging and payouts, like the tender marketplace we built and launched for Gotenderly.",
      },
      {
        title: "Fintech and payments",
        desc: "Onboarding, ledgers and payment flows on Stripe, with the audit trail and access control a bank partner or compliance review will ask about.",
      },
      {
        title: "Health and wellness",
        desc: "Booking, care coordination and patient-lite products. If your app handles protected health information for a covered entity, we plan for HIPAA hosting and agreements before launch.",
      },
    ],
    related: [
      {
        href: "/services/saas-app-development/",
        label: "SaaS app development",
        desc: "How we build multi-tenant SaaS: architecture, billing, roles and ownership.",
      },
      {
        href: "/services/lovable-export/",
        label: "Lovable export to production",
        desc: "Move a Lovable app to GitHub and your own Vercel or AWS account, from $1,499.",
      },
      {
        href: "/blog/mvp-codebase-vc-due-diligence-2026/",
        label: "What VCs check in an MVP codebase",
        desc: "The technical diligence questions seed investors ask, and how to be ready.",
      },
    ],
    citations: [
      { href: "https://www.oag.ca.gov/privacy/ccpa", label: "California Attorney General: CCPA" },
      {
        href: "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-apps/index.html",
        label: "HHS: HIPAA for health app developers",
      },
      { href: "/blog/how-much-does-mvp-development-cost/", label: "MVP development cost guide" },
    ],
    faqs: [
      {
        q: "How much does SaaS development cost for a US startup?",
        a: "A focused production MVP is a fixed $3,999: one core workflow, auth, payments and a clean UI. Larger builds, such as multi-tenant B2B SaaS with enterprise roles, complex billing or AI pipelines, are scoped separately and typically cost $15,000 to $40,000. You get a fixed quote before any work starts.",
      },
      {
        q: "How long does it take to build a SaaS MVP?",
        a: "Most MVPs ship in 4–8 weeks. Week one locks scope, the data model and the launch goal. After that you get a working demo every week, so you can show investors or design partners real progress.",
      },
      {
        q: "Do I own the code?",
        a: "Yes, 100%. The GitHub repository, cloud accounts and domains are in your name from the start. There is no lock-in, so you can bring in your own engineers or a new partner at any time.",
      },
      {
        q: "Can you work with a US company from Pakistan?",
        a: "Yes. Our team works from Karachi with founders in the US, the UK and the Gulf. We overlap with US East Coast mornings every day, run a weekly demo, and communicate in your Slack.",
      },
      {
        q: "Can you take over an app built in Lovable, Replit or Bolt?",
        a: "Yes. We export the code to GitHub, fix authentication and database security, and deploy it to Vercel or AWS in your accounts. A clean Lovable export starts at $1,499 and often takes 48 hours to one week.",
      },
    ],
    phonePlaceholder: "+1 555 123 4567",
    defaultService: "mvp-development",
    ctaHeading: "Start your US SaaS build",
    ctaBody:
      "Tell us what you are building, your deadline (demo day, pilot or raise), and whether you already have a Lovable or Replit version. We reply with a fixed-price plan.",
  },
  "uk-saas": {
    country: "United Kingdom",
    countryCode: "GB",
    marketLabel: "UK",
    serviceType: "SaaS Development",
    eyebrow: "London · Manchester · Edinburgh · Remote",
    h1: "SaaS App Development Agency for UK Founders",
    title: "SaaS App Development Agency UK: MVPs in 4–8 Weeks | ValidMVPs",
    description:
      "SaaS development for UK founders: multi-tenant MVPs in 4–8 weeks from $3,999, UK GDPR-aware data models, London-region hosting and full IP ownership for SEIS and EIS rounds.",
    intro:
      "ValidMVPs builds SaaS products for UK founders who need working software before their next raise. We ship multi-tenant MVPs in 4–8 weeks, host them in the UK when your data needs to stay there, and hand you full ownership of the code, which matters when SEIS and EIS investors ask who owns the IP.",
    offeringsHeading: "What UK founders hire us to build",
    offeringsIntro:
      "UK founders usually come to us with an angel or SEIS round in progress and a product that has to be real before it closes.",
    offerings: [
      {
        title: "Fundable SaaS MVP",
        desc: "Auth, teams, billing, an admin panel and your core workflow on Next.js and PostgreSQL, from a fixed $3,999. Enough product for angels to click through, not a slide of screenshots.",
      },
      {
        title: "UK GDPR-aware data model",
        desc: "Consent, data export and deletion paths, access logs and a clear record of where personal data lives, designed before your first user signs up rather than retrofitted after.",
      },
      {
        title: "UK hosting when you need it",
        desc: "We deploy to the AWS London region or a Vercel and database setup that keeps personal data in the UK or EU when your customers or your contracts require it.",
      },
      {
        title: "Multi-tenant B2B architecture",
        desc: "Tenant isolation, role-based access and audit logs that hold up when a UK enterprise or public-sector buyer sends a security questionnaire.",
      },
      {
        title: "Lovable and Replit to production",
        desc: "Export a Lovable, Replit or Bolt prototype to GitHub, close the security gaps, and run it in your own accounts. Exports start at $1,499.",
      },
      {
        title: "A technical team after launch",
        desc: "Keep the engineers who built the product on a monthly basis while you find product-market fit, instead of hiring a full in-house team in your first year.",
      },
    ],
    proofHeading: "Built for UK funding and data rules",
    proofIntro:
      "SEIS, EIS and UK GDPR shape what a UK MVP needs from day one. These are the facts we build around.",
    proof: [
      {
        title: "Clean IP for SEIS and EIS rounds",
        desc: "Under SEIS a company can raise up to £250,000, and its investors can claim 50% income tax relief. Investors and their advisers will want the company to own its code outright, so the repo and accounts are in your company's name from the first commit.",
      },
      {
        title: "UK GDPR and the Data Protection Act 2018",
        desc: "We are engineers, not lawyers. We build the technical side the ICO expects: data minimisation, access control, encryption, breach-ready logging and the ability to find, export and delete a person's data on request.",
      },
      {
        title: "Fintech that can face the FCA",
        desc: "If you are heading for the FCA's regulatory sandbox or a bank partnership, we build onboarding, permissions and audit trails so the product can be tested under supervision without a rebuild.",
      },
      {
        title: "Same-day working hours",
        desc: "Our team works from Karachi, four to five hours ahead of the UK, so your whole working afternoon overlaps with ours. You get a weekly demo and answers in Slack the same day.",
      },
    ],
    industriesHeading: "UK products we ship first versions for",
    industries: [
      {
        title: "Fintech and proptech",
        desc: "Onboarding, payments, ledgers and landlord or investor dashboards, with the audit trail a regulator or bank partner will ask for.",
      },
      {
        title: "B2B SaaS",
        desc: "Workflow and reporting tools for UK businesses, with roles, approvals and integrations into the tools your buyers already use.",
      },
      {
        title: "AI-first products",
        desc: "Document processing, copilots and agent workflows, with clear handling of what personal data is sent to which AI provider.",
      },
      {
        title: "Marketplaces",
        desc: "Two- and three-sided marketplaces with onboarding, listings, messaging and payouts on Stripe.",
      },
      {
        title: "Health and care",
        desc: "Booking and care coordination products, planned around special category data rules and NHS-facing buyers' security expectations.",
      },
    ],
    related: [
      {
        href: "/services/saas-app-development/",
        label: "SaaS app development",
        desc: "How we build multi-tenant SaaS: architecture, billing, roles and ownership.",
      },
      {
        href: "/replit-to-production/",
        label: "Replit to production",
        desc: "Move a Replit app off prototype hosting onto infrastructure your company owns.",
      },
      {
        href: "/blog/mvp-to-seed-investor-readiness/",
        label: "From MVP to seed: investor readiness",
        desc: "What the product needs to show before angels and seed funds commit.",
      },
    ],
    citations: [
      {
        href: "https://www.gov.uk/guidance/venture-capital-schemes-apply-to-use-the-seed-enterprise-investment-scheme",
        label: "GOV.UK: Seed Enterprise Investment Scheme",
      },
      { href: "https://ico.org.uk/", label: "Information Commissioner's Office" },
      { href: "https://www.fca.org.uk/firms/innovation/regulatory-sandbox", label: "FCA regulatory sandbox" },
    ],
    faqs: [
      {
        q: "How much does a SaaS MVP cost for a UK startup?",
        a: "A focused production MVP is a fixed $3,999 (roughly £3,000 to £3,200 depending on the exchange rate): one core workflow, auth, payments and a clean UI. Larger multi-tenant or fintech builds are scoped separately and typically cost $15,000 to $40,000. You get a fixed quote before any work starts.",
      },
      {
        q: "Will the codebase work for an SEIS or EIS round?",
        a: "We make sure your company owns 100% of the code, repository and cloud accounts from day one, which is what investors and their advisers check. Whether your company qualifies for SEIS or EIS is a question for HMRC and your accountant, not for us.",
      },
      {
        q: "Can you host the product in the UK?",
        a: "Yes. We can deploy to the AWS London region and keep databases and file storage in the UK or EU when your customers or contracts require it.",
      },
      {
        q: "How long does it take?",
        a: "Most MVPs ship in 4–8 weeks. Week one locks the scope and data model, then you get a working demo every week.",
      },
      {
        q: "Do you work UK hours?",
        a: "Our team is in Karachi, four to five hours ahead of the UK, so we overlap with your whole working afternoon every day. We run a weekly demo and work in your Slack.",
      },
    ],
    phonePlaceholder: "+44 7700 900123",
    defaultService: "mvp-development",
    ctaHeading: "Start your UK SaaS build",
    ctaBody:
      "Share the idea, where your round stands (angels, SEIS, EIS or pre-seed), and whether you already have a Lovable or Replit version. We reply with a fixed-price plan.",
  },
  "abu-dhabi-saas": {
    country: "United Arab Emirates",
    countryCode: "AE",
    marketLabel: "Abu Dhabi",
    serviceType: "SaaS Development",
    eyebrow: "Abu Dhabi · Hub71 · ADGM",
    h1: "SaaS App Development Agency in Abu Dhabi",
    title: "SaaS App Development in Abu Dhabi: 4–8 Week MVPs | ValidMVPs",
    description:
      "SaaS development for Abu Dhabi founders: multi-tenant MVPs in 4–8 weeks from $3,999, Arabic RTL, UAE-region hosting and data models that respect UAE PDPL or ADGM data rules.",
    intro:
      "ValidMVPs builds SaaS products for founders in Abu Dhabi and across the UAE. We ship multi-tenant MVPs in 4–8 weeks with Arabic RTL, hosting in the UAE when your data should stay in the country, and full ownership of the code from day one. We already build for Gulf founders, including in Qatar, so regional payments, languages and data rules are part of the plan, not an afterthought.",
    offeringsHeading: "What Abu Dhabi founders hire us to build",
    offeringsIntro:
      "Founders in Abu Dhabi often need a working product for Hub71, a government pilot or a regional investor. We scope to that milestone.",
    offerings: [
      {
        title: "Investor-ready SaaS MVP",
        desc: "Auth, teams, billing, an admin panel and your core workflow on Next.js and PostgreSQL, from a fixed $3,999, so investors and partners can use a live product, not a prototype.",
      },
      {
        title: "Arabic RTL and bilingual UX",
        desc: "Right-to-left layouts, Arabic and English content, and locale-aware forms designed from the first sprint for products used by UAE customers and government buyers.",
      },
      {
        title: "UAE-region hosting",
        desc: "We can deploy on the AWS Middle East (UAE) region so data and latency stay local when your customers, a regulator or a government partner expect it.",
      },
      {
        title: "Data rules for onshore or ADGM",
        desc: "Onshore UAE companies fall under the federal PDPL, while ADGM companies follow ADGM's own Data Protection Regulations 2021. We design consent, access logs and data export and deletion for whichever applies to you.",
      },
      {
        title: "Gulf payments",
        desc: "Stripe works for UAE companies, and we design checkout so a regional gateway can be added later without rewriting your order and subscription model.",
      },
      {
        title: "Lovable and Replit to production",
        desc: "Export a Lovable, Replit or Bolt prototype to GitHub, fix the security gaps, and run it in your own accounts. Exports start at $1,499.",
      },
    ],
    proofHeading: "Built for Abu Dhabi's ecosystem",
    proofIntro:
      "Hub71, ADGM and UAE data law shape what an Abu Dhabi product needs early. These are the facts we build around.",
    proof: [
      {
        title: "Ready for Hub71 conversations",
        desc: "Hub71 runs programmes that help startups build and scale in Abu Dhabi, with incentives and access to investors and corporates. A live product with clean code you own makes those conversations about traction, not about whether the demo works.",
      },
      {
        title: "UAE PDPL or ADGM, not both by accident",
        desc: "Federal Decree-Law No. 45 of 2021 covers onshore UAE, and it does not apply inside ADGM or DIFC, which have their own rules. We confirm where your company is set up and build the data model for that regime.",
      },
      {
        title: "One hour from Abu Dhabi",
        desc: "Our team works from Karachi, one hour ahead of the UAE, so our working days line up almost completely. Sprint reviews and fixes happen in your business hours.",
      },
      {
        title: "100% IP on day one",
        desc: "The GitHub repository, cloud accounts and domains are in your company's name from the start, which is what ADGM counsel and investors will ask to see.",
      },
    ],
    industriesHeading: "Abu Dhabi products we ship first versions for",
    industries: [
      {
        title: "Fintech",
        desc: "Onboarding, payments and ledgers with the audit trail and permissions that a financial regulator or bank partner will ask about.",
      },
      {
        title: "Government and smart city",
        desc: "Citizen and staff-facing tools with Arabic-first interfaces, role-based access and hosting that can stay in the UAE.",
      },
      {
        title: "Healthtech",
        desc: "Booking, clinic and patient-lite flows, with health data kept separate because the UAE regulates it under its own health data law.",
      },
      {
        title: "Logistics and energy",
        desc: "Tracking, field operations and reporting dashboards for operators across Abu Dhabi's industrial and logistics sectors.",
      },
      {
        title: "Marketplaces",
        desc: "Multi-sided marketplaces with bilingual listings, messaging and payouts, like the tender marketplace we built and launched in Qatar for Gotenderly.",
      },
    ],
    related: [
      {
        href: "/qatar/mvp-development/",
        label: "MVP development in Qatar",
        desc: "4–8 week MVPs for Doha founders with Arabic RTL and QPay/NAPS-ready checkout.",
      },
      {
        href: "/saudi-arabia/mvp-development/",
        label: "MVP development in Saudi Arabia",
        desc: "MVPs for Riyadh and Jeddah built around SAMA, ZATCA and PDPL.",
      },
      {
        href: "/services/lovable-export/",
        label: "Lovable export to production",
        desc: "Move a Lovable app to GitHub and your own cloud account, from $1,499.",
      },
    ],
    citations: [
      { href: "https://hub71.com/", label: "Hub71" },
      {
        href: "https://www.adgm.com/operating-in-adgm/office-of-data-protection/guidance",
        label: "ADGM Office of Data Protection",
      },
      {
        href: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws",
        label: "UAE Government: data protection laws",
      },
    ],
    faqs: [
      {
        q: "How much does SaaS development cost in Abu Dhabi?",
        a: "A focused production MVP is a fixed $3,999 (about AED 14,700): one core workflow, auth, payments and a clean UI. Larger builds, such as multi-tenant B2B platforms, fintech or government-facing products, are scoped separately and typically cost $15,000 to $40,000. You get a fixed quote before any work starts.",
      },
      {
        q: "Do you build in Arabic?",
        a: "Yes. Arabic RTL layouts, bilingual content and locale-aware forms are part of the default build for UAE products, not a later translation project.",
      },
      {
        q: "Can the product be hosted in the UAE?",
        a: "Yes. We can deploy on the AWS Middle East (UAE) region so your data stays in the country when customers, partners or regulators expect it.",
      },
      {
        q: "Which data protection law applies to my startup?",
        a: "It depends where your company is set up. Onshore UAE companies follow the federal PDPL (Federal Decree-Law No. 45 of 2021). Companies in ADGM follow the ADGM Data Protection Regulations 2021. Your lawyer should confirm which applies, and we build the product to match.",
      },
      {
        q: "How long does it take?",
        a: "Most MVPs ship in 4–8 weeks. Week one locks the scope and data model, then you get a working demo every week in your business hours.",
      },
    ],
    phonePlaceholder: "+971 50 123 4567",
    defaultService: "mvp-development",
    ctaHeading: "Start your Abu Dhabi SaaS build",
    ctaBody:
      "Share the idea, your milestone (Hub71, a pilot or a raise), and whether you are onshore or in ADGM. We reply with a fixed-price 4–8 week plan.",
  },
};

export const geoHubs = {
  qatar: {
    title: "MVP, Lovable & Replit Services in Qatar | ValidMVPs",
    description:
      "ValidMVPs helps Qatar founders ship MVPs, export Lovable apps, and move Replit prototypes to production — with PDPL, QSTP, and Doha delivery.",
    h1: "Product development for founders in Qatar",
    intro:
      "ValidMVPs is the technical partner for Qatar founders who need an investor-ready MVP, a Lovable export, or a Replit-to-production move. We build in 4–8 weeks, or migrate prototypes in days, with Arabic RTL and PDPL-aware hosting.",
    services: [
      {
        href: "/qatar/mvp-development/",
        title: "MVP development in Qatar",
        desc: "4–8 week production MVPs for Doha, QSTP, QDB, and QPay/NAPS-ready products.",
      },
      {
        href: "/qatar/lovable-export/",
        title: "Lovable export in Qatar",
        desc: "Take Lovable off the builder. Owned Next.js, Arabic RTL, PDPL-aware data.",
      },
      {
        href: "/qatar/replit-to-production/",
        title: "Replit to production in Qatar",
        desc: "Leave SQLite and Replit hosting. Cloud you own, secrets you control.",
      },
    ],
  },
  saudi: {
    title: "MVP, Lovable & Replit Services in Saudi Arabia | ValidMVPs",
    description:
      "ValidMVPs helps Saudi founders ship MVPs, export Lovable apps, and migrate Replit to production — with SAMA, ZATCA, PDPL, and NTDP MVPLab in mind.",
    h1: "Product development for founders in Saudi Arabia",
    intro:
      "ValidMVPs is the technical partner for Saudi founders who need a Vision 2030-ready MVP, a Lovable export, or a Replit-to-production migration. We ship in 4–8 weeks, or migrate prototypes in days, with Arabic-first UX and in-Kingdom hosting when residency rules require it.",
    services: [
      {
        href: "/saudi-arabia/mvp-development/",
        title: "MVP development in Saudi Arabia",
        desc: "4–8 week MVPs for Riyadh and Jeddah with SAMA, ZATCA, and MVPLab alignment.",
      },
      {
        href: "/saudi-arabia/lovable-export/",
        title: "Lovable export in Saudi Arabia",
        desc: "Harden Lovable into owned Next.js with Arabic RTL and PDPL hosting options.",
      },
      {
        href: "/saudi-arabia/replit-to-production/",
        title: "Replit to production in Saudi Arabia",
        desc: "Move off Replit onto cloud that can pass SAMA and enterprise security questions.",
      },
    ],
  },
} as const;
