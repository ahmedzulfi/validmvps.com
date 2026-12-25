export type WorkMetric = { label: string; value: string };
export type WorkImage = { src: string; alt: string };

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
  seoTitle: string;
  seoDescription: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "gotenderly",
    title: "Gotenderly",
    headline: "Tender marketplace for a Qatar startup",
    client: "Gotenderly",
    year: "2025",
    status: "Now offline",
    category: "Marketplace",
    industry: "Procurement",
    duration: "15 weeks",
    location: "Qatar",
    summary:
      "A tender marketplace for a client in Qatar, with sign-up, posting, bidding, and separate dashboards for individuals and businesses. Built in 2025. No longer online.",
    overview:
      "Gotenderly was a tender marketplace. A person or business described a job once, bidders sent quotes, and the buyer compared them and chose one. It was designed in English and Arabic.",
    challenge:
      "The core challenge was simplifying a complex, multi-step tendering workflow into a clear system without stripping essential functionality.",
    solution:
      "We designed one place to post a job, collect bids and choose one, for both individuals and businesses. The site is no longer online.",
    approach: [
      "Mapped the steps from posting a job to choosing a bid",
      "Designed anonymous-until-award bidding to keep quotes honest",
      "Built sign-up, a three-step form to post a job, bidding, and a dashboard",
    ],
    services: [
      "Marketplace Development",
      "Product Design",
      "Full-Stack Engineering",
    ],
    highlights: [
      "Post once. Get multiple quotes.",
      "Anonymous until award",
    ],
    images: [
      {
        src: "/images/v2/gotenderly.jpg",
        alt: "Gotenderly home page and the first step of posting a tender",
      },
      {
        src: "/images/work/landing-pages.webp",
        alt: "Two landing pages: an earlier ValidMVPs site and the Gotenderly home page",
      },
    ],
    seoTitle: "Gotenderly Marketplace Case Study | ValidMVPs",
    seoDescription:
      "Gotenderly was a tender marketplace built for a client in Qatar in 2025, in English and Arabic, with bidding and dashboards. It is no longer online.",
  },
  {
    slug: "nova-pet-festival",
    title: "Nova Pet Festival",
    headline: "Bilingual event platform for Qatar’s first international pet festival",
    client: "Qatar Pet Festival / Nova Paw Festival",
    year: "2025",
    category: "Events",
    industry: "Events",
    duration: "6 weeks",
    location: "The Pearl Island, Qatar",
    result: { value: "10K+", label: "expected visitors" },
    summary:
      "Full-stack event platform for Qatar’s first international pet festival: bilingual support, attendee registration, QR tickets, vendors, parking, and admin tools.",
    overview:
      "Nova Paw Festival is an international pet event with championship competitions, fashion shows, grooming battles, adoption zones, vet talks, live entertainment, and family experiences. ValidMVPs developed and deployed the event platform used for registration and operations.",
    challenge:
      "A first-edition international festival at The Pearl Island needed one system for tickets, vendors, parking, and staff — in English and Arabic — not a stack of spreadsheets.",
    solution:
      "We shipped a bilingual (EN/AR) full-stack platform with attendee registration, QR ticket generation, vendor management, parking management, and administrative tools.",
    services: [
      "Marketplace Development",
      "Product Design",
      "Full-Stack Engineering",
    ],
    metrics: [
      { label: "International competitions", value: "6" },
      { label: "Expected visitors", value: "10K+" },
      { label: "Festival days", value: "2" },
      { label: "Champion cups", value: "48" },
    ],
    highlights: [
      "Arabic / English language toggle",
      "WKU and WCF international judges",
      "Hosted at pet park, The Pearl Island, Qatar",
    ],
    images: [
      {
        src: "/images/work/nova-pet-festival.webp",
        alt: "Nova Paw Festival Qatar bilingual event website",
      },
    ],
    seoTitle: "Nova Pet Festival Qatar Case Study | ValidMVPs",
    seoDescription:
      "Bilingual event platform for Qatar Pet Festival at The Pearl Island: QR tickets, vendors, parking, and 10K+ expected visitors.",
  },
  {
    slug: "festigra",
    title: "Festigra",
    headline: "Event ticketing marketplace with an operations control deck",
    client: "Festigra",
    year: "2026",
    category: "Events",
    industry: "Ticketing",
    duration: "8 weeks",
    location: "Lahore, Karachi, Islamabad — Pakistan",
    summary:
      "Pakistan-based event ticketing platform for concerts, workshops, conferences, culture, and sports — plus an admin control deck for operations.",
    overview:
      "Festigra lets users discover, register, and buy tickets across Pakistani cities. The admin deck covers events, stories, tickets and orders, customers, providers, bookings, calendar, chat, finances, payouts, marketing, WhatsApp, an AI assistant, analytics, and reviews.",
    challenge:
      "Event discovery and ticketing in Pakistan were fragmented. Operators needed KYC, payouts, fraud alerts, and support in one place.",
    solution:
      "We built a marketplace plus an operations dashboard: users, events, revenue, bookings, pending KYC, payouts, support tickets, and fraud alerts, with role breakdowns for super admin, providers, organizers, and staff.",
    services: [
      "Marketplace Development",
      "Product Design",
      "Full-Stack Engineering",
    ],
    images: [
      {
        src: "/images/work/festigra.jpg",
        alt: "Festigra admin dashboard for event ticketing operations",
      },
    ],
    seoTitle: "Festigra Ticketing Platform Case Study | ValidMVPs",
    seoDescription:
      "ValidMVPs built Festigra, a Pakistan event ticketing marketplace with KYC, payouts, WhatsApp, and an AI assistant.",
  },
  {
    slug: "festigro",
    title: "Festigro",
    headline: "Festival management SaaS from planning through live operations",
    client: "Our own project",
    year: "2026",
    category: "SaaS",
    industry: "Events",
    duration: "Ongoing",
    summary:
      "Festival management SaaS for organizers: registrations, QR tickets, vendors, parking, multilingual support, and a centralized operations dashboard.",
    overview:
      "Festigro is a platform for creating and running large festivals from planning through execution. It includes attendee registration, QR-code ticketing, vendor and parking management, multilingual support, and admin control.",
    challenge:
      "Large festivals were run on spreadsheets and disconnected tools, which created registration bottlenecks and ticket-verification failures.",
    solution:
      "We built a complete festival-management SaaS with a monthly planner, KYC-verified profiles, role-based user management, and finance/growth tools (payouts, marketing) in one dashboard.",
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
    seoTitle: "Festigro Festival SaaS Case Study | ValidMVPs",
    seoDescription:
      "ValidMVPs built Festigro, a multilingual festival SaaS with QR tickets, vendors, parking, and a centralized dashboard.",
  },
  {
    slug: "fluent",
    title: "Fluent",
    headline: "AI chatbot builder trained on docs, FAQs, and a live site",
    client: "Anonymous",
    year: "2025",
    category: "AI SaaS",
    industry: "Customer support",
    duration: "6 weeks",
    summary:
      "AI-powered platform for businesses to create, customize, and deploy intelligent chatbots on their websites.",
    overview:
      "Fluent lets teams train a chatbot on documents, FAQs, and website links, set personality, and embed it with a single line of code. The builder includes agent setup, usage, workspace settings, credits, and billing.",
    challenge:
      "Businesses wanted automated support and on-site Q&A without standing up their own AI stack.",
    solution:
      "We delivered a chatbot creation platform with AI integrations, customizable workflows, website embedding, an onboarding flow (fetch content from a URL or set up manually), and a credits/usage/billing dashboard.",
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
      "Credits, usage, and projected cost in the billing view",
    ],
    images: [
      {
        src: "/images/work/fluent.jpg",
        alt: "Fluent AI chatbot marketing site and dashboard",
      },
      {
        src: "/images/work/fluent-builder.webp",
        alt: "Fluent agent builder, chat widget, and billing screens",
      },
    ],
    seoTitle: "Fluent AI Chatbot Builder Case Study | ValidMVPs",
    seoDescription:
      "ValidMVPs built Fluent, an AI chatbot builder with document training, embed code, usage metering, and billing.",
  },
  {
    slug: "pfp-avatars",
    title: "PfpAvatars",
    headline: "AI-powered personalized avatar generation SaaS",
    client: "PfpAvatars",
    year: "2025",
    category: "AI SaaS",
    industry: "AI",
    duration: "4 weeks",
    location: "Qatar",
    result: { value: "45%", label: "drop-off reduced in the processing flow" },
    summary:
      "AI-driven avatar product that turns a photo into a stylized profile picture, taken from an early idea to a production-ready platform.",
    overview:
      "PfpAvatars lets users generate personalized profile pictures from a single uploaded photo. We audited onboarding, generation behavior, and credit-based conversion, then rebuilt the product around a reliable create flow instead of a demo notebook.",
    challenge:
      "The AI pipeline had inconsistent inference times, credit usage had to stay accurate across services, and drop-off during processing was high.",
    solution:
      "We refined onboarding and style selection, introduced a clear credit model, and optimized the dashboard so generation felt fast and trustworthy even when inference lagged.",
    approach: [
      "Designed a conversion-focused avatar generation flow",
      "Implemented a credit system for usage and monetization",
      "Integrated auth, image storage, and AI generation workflows",
    ],
    metrics: [
      { value: "3.2x", label: "increase in successful avatar generations" },
      { value: "45%", label: "reduction in drop-off during processing" },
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
      "ValidMVPs took PfpAvatars from concept to a production AI avatar generator with scalable architecture.",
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
    slug: "orthodontics-align",
    title: "Orthodontics Align",
    headline: "Clinic booking and aligner manufacturing in one product",
    client: "Orthodontics Align",
    year: "2026",
    status: "In development",
    category: "Healthcare",
    industry: "Orthodontics",
    duration: "In development",
    summary:
      "Appointment and clinic platform for orthodontic practices, plus a manufacturing-facing site for premium dental aligners and 3D treatment planning.",
    overview:
      "A full appointment management system for schedules, patient bookings, consultations, and daily clinic operations. The public site covers high-precision aligner manufacturing, 3D treatment planning, and STL delivery.",
    challenge:
      "The clinic needed to replace manual scheduling, cut appointment conflicts, and let patients book without calling the front desk.",
    solution:
      "We are building booking flows, clinic workflows, an interactive calendar, recent-requests tables, and a marketing site with Book Now as the primary action.",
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
      "ValidMVPs is building Orthodontics Align: clinic booking, 3D treatment planning, and aligner manufacturing workflows.",
  },
  {
    slug: "courierdf",
    title: "CourierDF",
    headline: "Logistics marketplace for courier jobs, drivers, and companies",
    client: "CourierDF",
    year: "2025",
    category: "Logistics",
    industry: "Logistics",
    duration: "6 weeks",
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
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
