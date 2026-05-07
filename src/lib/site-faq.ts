/** Shared FAQs for humans + FAQPage schema (voice/AI-friendly Q&A). */
export const SITE_FAQ = [
  {
    question: "What does ARZA IT SOLUTIONS do?",
    answer:
      "ARZA IT SOLUTIONS is an information technology services company based in the Philippines. We deliver custom software development, web and mobile applications, cloud solutions, AI integrations, cybersecurity-minded delivery, DevOps, UI/UX design, IT consultancy, and ERP/CRM-related builds for startups, SMEs, enterprises, and international clients.",
  },
  {
    question: "Where is ARZA IT SOLUTIONS located?",
    answer:
      "Our office is in San Jose del Monte, Bulacan, Philippines. We work with clients locally and internationally using modern collaboration tools and clear communication rhythms.",
  },
  {
    question: "Do you work with startups and enterprises?",
    answer:
      "Yes. We scope engagements to match stage: lean MVPs and prototypes for early teams, and structured delivery with documentation and operational handover for larger organizations and government-adjacent projects where process clarity matters.",
  },
  {
    question: "How do we start a project with ARZA?",
    answer:
      "Begin with a short discovery call or written brief. We clarify goals, constraints, and timeline, then propose a phased plan with milestones. Contact us via the form on our contact page, email hello@arzaitsolutions.site, or call the number in the site header.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We choose stacks based on your maintainability needs, performance targets, and in-house skills. Common work includes modern web frameworks, mobile platforms, cloud providers, APIs, automation, and secure deployment pipelines — always with an eye on long-term operations.",
  },
] as const;

export const SERVICES_HUB_FAQ = [
  ...SITE_FAQ,
  {
    question: "Do you offer fixed-price or time-and-materials contracts?",
    answer:
      "Both, depending on clarity of scope. Well-bounded deliverables can be fixed-price; evolving product work often fits time-and-materials with capped milestones. We explain trade-offs upfront so procurement teams can decide confidently.",
  },
] as const;
