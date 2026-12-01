export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: "Why don't investors fund Lovable or Replit prototypes?",
    a: "Seed diligence checks scalable architecture, multi-tenancy, security, and full code ownership. Prototyping tools fail those audits. We export and harden the app so you keep the product and pass the review."
  },
  {
    q: "How is a 4-week MVP different from a $50k agency contract?",
    a: "We scope the smallest investor-ready slice: auth, data model, one core workflow, and a clean UI. Bloated retainers pad weeks with unused features. Fractional CTO scoping happens before a line of production code."
  },
  {
    q: "How much does Lovable export cost?",
    a: "Lovable export starts at $1,499 for GitHub, Next.js cleanup, and a Vercel or AWS deploy. Production hardening with Supabase RLS is $2,999. See our Lovable Export page for full details."
  },
  {
    q: "How fast can you build a production-ready MVP?",
    a: "We specialize in speed. Depending on complexity, we deliver functional, investor-ready MVPs with core features like authentication, dashboards, and APIs in as little as 4 to 8 weeks."
  },
  {
    q: "Can you help migrate a Replit prototype to production?",
    a: "Yes. We specialize in taking rough prototypes or 'vibe-coded' apps from Replit and converting them into structured, production-ready systems using the MERN stack and professional deployment pipelines."
  },
  {
    q: "What is the best tech stack for a SaaS MVP in 2026?",
    a: "For 2026, we recommend a battle-tested and scalable stack like MERN (MongoDB, Express, React, Node) or PostgreSQL with Next.js. This ensures your product is ready for both rapid iteration and investor due diligence."
  },
  {
    q: "Is the final MVP investor-ready and scalable?",
    a: "Absolutely. We prioritize clean code, professional UI/UX, and scalable architecture (like multi-tenancy and secure auth) so that your MVP serves as a credible foundation for your Seed or Series A round."
  },
  {
    q: "Do you specialize in Agentic AI and LLM integrations?",
    a: "Yes! We specialize in incorporating AI-driven features like multi-agent workflows, RAG systems, and intelligent automation into MVPs to give your product a technical moat in the current market."
  },
  {
    q: "How do you handle feature prioritization for a 4-week launch?",
    a: "We use a strictly prioritized delivery model, focusing on the core value proposition first. This allows us to launch a functional product quickly while maintaining a clear roadmap for future scaling."
  },
  {
    q: "Why do some pages mention $15,000 or more when MVPs start at $3,999?",
    a: "$3,999 is the fixed price for a focused production MVP: one core workflow, auth, payments, and a clean UI. Larger builds, such as multi-tenant SaaS, fintech controls, Gulf compliance work, or in-Kingdom hosting, are scoped separately and typically cost $15,000 to $40,000. Either way you get a fixed quote before work starts.",
  },
  {
    q: "Are there any recurring agency retainers or hidden costs?",
    a: "Never. All ValidMVPs engagements are 100% fixed-price with clearly scoped deliverables. You own the GitHub repository and cloud accounts outright with zero lock-in."
  }
];
