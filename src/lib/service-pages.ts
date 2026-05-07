export type ServicePageDef = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  serviceType: string;
  summary: string;
  paragraphs: string[];
  relatedSlugs: string[];
};

export const SERVICE_PAGES: ServicePageDef[] = [
  {
    slug: "custom-software-development",
    metaTitle:
      "Custom Software Development Company | ARZA IT SOLUTIONS",
    metaDescription:
      "End-to-end custom software for startups, SMEs, and enterprises. ARZA IT SOLUTIONS designs, builds, and ships reliable applications with clear ownership and measurable outcomes.",
    h1: "Custom software development",
    serviceType: "Custom Software Development",
    summary:
      "We engineer bespoke applications around your workflows — not generic templates — so your team gets software that fits how you operate.",
    paragraphs: [
      "Most off-the-shelf tools force process changes you did not ask for. We start from your constraints: integrations, compliance, uptime targets, and the reality of how people work day to day. That context shapes architecture, APIs, and release cadence from week one.",
      "Our squads blend product thinking with solid engineering practice: version control, automated checks, staging environments, and documentation you can hand to an internal team later. Whether you need a greenfield platform or a careful modernization path, we keep risk visible and decisions documented.",
      "Engagements are structured for clarity — scoped milestones, weekly demos where useful, and direct access to the engineers doing the work. If you are comparing a custom software development company for a serious build, we are happy to walk through approach, estimates, and a sensible rollout plan.",
    ],
    relatedSlugs: ["web-development-services", "cloud-solutions", "it-consultancy"],
  },
  {
    slug: "web-development-services",
    metaTitle: "Web Development Services | ARZA IT SOLUTIONS",
    metaDescription:
      "Modern web applications, portals, and platforms — performance-minded front ends, secure APIs, and cloud-ready deployments from ARZA IT SOLUTIONS.",
    h1: "Web development services",
    serviceType: "Web Development",
    summary:
      "Fast, accessible web experiences backed by maintainable code and deployment pipelines you can grow with.",
    paragraphs: [
      "We build web products that need to scale: multi-tenant SaaS, customer portals, internal operations tools, and marketing sites with real integration depth. Stacks are chosen for your roadmap — not our preferences — with an emphasis on long-term maintainability.",
      "Performance and Core Web Vitals are part of delivery, not an afterthought. We pay attention to rendering strategy, asset budgets, caching, and security headers so your site stays competitive in search and pleasant on mobile networks.",
      "From discovery and UI handoff through CI/CD and handover, you get predictable communication and engineering judgment on trade-offs. Pair web development services with our cloud and DevOps offerings when you want one partner across the full path to production.",
    ],
    relatedSlugs: [
      "custom-software-development",
      "ui-ux-design-services",
      "devops-services",
    ],
  },
  {
    slug: "mobile-app-development",
    metaTitle: "Mobile App Development | iOS & Android | ARZA IT SOLUTIONS",
    metaDescription:
      "Native-quality mobile apps for iOS and Android — ARZA IT SOLUTIONS delivers product builds, store readiness, and ongoing releases for startups and enterprises.",
    h1: "Mobile app development",
    serviceType: "Mobile Application Development",
    summary:
      "Ship apps your users trust: solid offline behavior where needed, thoughtful permissions, and release discipline.",
    paragraphs: [
      "Mobile users expect responsiveness, clarity, and respect for battery and data. We align on platform strategy early — native, cross-platform, or hybrid — based on your feature set, timeline, and in-house skills.",
      "We handle the full lifecycle: UX flows, implementation, test plans, store listings, and post-launch iteration. Security basics like transport encryption, secure storage patterns, and dependency hygiene are built in from the start.",
      "If you already have a web or API layer, we integrate cleanly. If you are starting fresh, we can design APIs alongside the app so you are not fighting mismatches at launch.",
    ],
    relatedSlugs: [
      "web-development-services",
      "cloud-solutions",
      "ui-ux-design-services",
    ],
  },
  {
    slug: "cloud-solutions",
    metaTitle: "Cloud Solutions & Infrastructure | ARZA IT SOLUTIONS",
    metaDescription:
      "Scalable cloud architecture, migrations, and cost-aware operations — ARZA IT SOLUTIONS helps teams run reliably on major cloud providers.",
    h1: "Cloud solutions",
    serviceType: "Cloud Computing Service",
    summary:
      "Design and run cloud environments that match your availability needs without surprise bills.",
    paragraphs: [
      "We work with common cloud providers to design accounts, networks, and services around least privilege and clear environments (development, staging, production). Migrations are planned with rollback paths and data integrity checks.",
      "Automation matters: infrastructure as code where appropriate, observability hooks, and runbooks your team can follow. We translate business SLOs into concrete monitoring and alerting so incidents are shorter and less confusing.",
      "Cloud solutions pair naturally with DevOps engagements when you want pipelines, secrets management, and release governance in one program.",
    ],
    relatedSlugs: ["devops-services", "cybersecurity-services", "custom-software-development"],
  },
  {
    slug: "ai-solutions",
    metaTitle: "AI Solutions & Automation | ARZA IT SOLUTIONS",
    metaDescription:
      "Practical AI integrations and automation — from copilots and retrieval workflows to process automation — grounded in security and measurable ROI.",
    h1: "AI solutions",
    serviceType: "Artificial Intelligence Service",
    summary:
      "We focus on AI that fits your data boundaries, compliance posture, and real workflows — not demos that fall apart in production.",
    paragraphs: [
      "Useful AI work starts with problem definition: what decision or task are we improving, and how will we measure success? We map data sources, consent, and retention requirements before touching models or vendors.",
      "Implementations may include retrieval-augmented workflows, internal assistants over approved documents, classification and routing, or integration with provider APIs — always with logging, access control, and human oversight where stakes are high.",
      "We stay vendor-aware but not vendor-captive: the goal is a solution your team can operate, extend, and reason about. If you need a roadmap workshop before a build, our IT consultancy practice can frame options and risks.",
    ],
    relatedSlugs: ["custom-software-development", "it-consultancy", "web-development-services"],
  },
  {
    slug: "cybersecurity-services",
    metaTitle: "Cybersecurity Services & Secure Delivery | ARZA IT SOLUTIONS",
    metaDescription:
      "Security-minded delivery, hardening guidance, and assessments aligned to your risk — ARZA IT SOLUTIONS helps teams ship with fewer weak points.",
    h1: "Cybersecurity services",
    serviceType: "Cybersecurity Service",
    summary:
      "Security is treated as a product requirement: threat modeling, dependency hygiene, and sensible controls across the stack.",
    paragraphs: [
      "We embed secure practices in development — dependency review, secrets handling, least-privilege access, and sensible authentication patterns. For existing systems, we can help prioritize fixes based on exposure and exploitability.",
      "Our cybersecurity services complement builds rather than replace dedicated auditors. For regulated contexts, we align with your compliance targets and partner with specialized firms when formal certification is required.",
      "Training and documentation help your internal team keep posture strong after launch. We prefer practical playbooks over checkbox exercises.",
    ],
    relatedSlugs: ["cloud-solutions", "devops-services", "erp-crm-systems"],
  },
  {
    slug: "devops-services",
    metaTitle: "DevOps Services & CI/CD | ARZA IT SOLUTIONS",
    metaDescription:
      "Pipelines, environments, and release engineering — ARZA IT SOLUTIONS improves delivery speed with guardrails your organization can trust.",
    h1: "DevOps services",
    serviceType: "DevOps Service",
    summary:
      "Automate the boring, risky parts of release so engineers spend time on product value.",
    paragraphs: [
      "We design CI/CD flows with clear promotion rules, artifact traceability, and secrets separation. Rollbacks and feature flags are considered before go-live, not during an outage.",
      "Observability hooks — logs, metrics, traces — are wired so on-call is feasible. We work with your existing toolchain where possible to avoid unnecessary churn.",
      "DevOps services integrate tightly with cloud solutions and application teams so environments do not drift and deployments stay repeatable.",
    ],
    relatedSlugs: ["cloud-solutions", "web-development-services", "custom-software-development"],
  },
  {
    slug: "ui-ux-design-services",
    metaTitle: "UI/UX Design Services | ARZA IT SOLUTIONS",
    metaDescription:
      "Product UX, design systems, and usable interfaces — ARZA IT SOLUTIONS connects research-backed design to engineering delivery.",
    h1: "UI/UX design services",
    serviceType: "User Interface Design",
    summary:
      "Design that survives contact with engineering: tokens, components, and flows developers can implement without guesswork.",
    paragraphs: [
      "We translate business goals into journeys users can complete without friction. Wireframes and prototypes are tested against realistic content states — empty, loading, error — so the shipped product does not surprise you.",
      "Design systems and handoff artifacts reduce rework. We collaborate closely with engineering on accessibility, motion, and responsive behavior so the live product matches intent.",
      "UI/UX design services pair with web and mobile builds when you want one accountable team from concept to store or production URL.",
    ],
    relatedSlugs: [
      "web-development-services",
      "mobile-app-development",
      "custom-software-development",
    ],
  },
  {
    slug: "it-consultancy",
    metaTitle: "IT Consultancy & Technology Advisory | ARZA IT SOLUTIONS",
    metaDescription:
      "Vendor-neutral technology advisory for architecture, roadmaps, and delivery — ARZA IT SOLUTIONS helps leaders make defensible IT decisions.",
    h1: "IT consultancy",
    serviceType: "Information Technology Consulting",
    summary:
      "Short, focused engagements to clarify direction before you commit headcount or capital.",
    paragraphs: [
      "We help stakeholders align on scope, platform choices, and sequencing. Workshops produce written recommendations you can take to finance, legal, or procurement without a sales-heavy appendix.",
      "Our perspective is shaped by hands-on delivery — we have shipped products, not only slideware. That keeps advice grounded in what teams can actually maintain.",
      "IT consultancy can stand alone or precede an implementation with ARZA so discovery insights carry straight into execution.",
    ],
    relatedSlugs: [
      "custom-software-development",
      "cloud-solutions",
      "erp-crm-systems",
    ],
  },
  {
    slug: "erp-crm-systems",
    metaTitle: "ERP & CRM Development | ARZA IT SOLUTIONS",
    metaDescription:
      "Custom ERP and CRM extensions, integrations, and tailored business systems — ARZA IT SOLUTIONS connects sales, operations, and finance data sensibly.",
    h1: "ERP & CRM systems",
    serviceType: "Enterprise Application Development",
    summary:
      "Make your system of record work for your process — integrations, custom modules, and reporting that leadership can trust.",
    paragraphs: [
      "Off-the-shelf ERP and CRM platforms rarely cover every edge case. We build extensions, middleware, and customer-facing portals that respect your master data rules and audit requirements.",
      "Integration work emphasizes idempotency, error visibility, and reconciliation — the unglamorous pieces that keep finance and operations calm when volume spikes.",
      "Whether you are on a named platform or need a greenfield operational tool, we scope honestly and document assumptions so Phase 2 is not a rewrite.",
    ],
    relatedSlugs: ["it-consultancy", "custom-software-development", "web-development-services"],
  },
];

export function getServiceBySlug(slug: string | undefined) {
  if (!slug) return undefined;
  return SERVICE_PAGES.find((p) => p.slug === slug);
}

export function getRelatedServices(slugs: string[]) {
  return slugs
    .map((s) => getServiceBySlug(s))
    .filter(Boolean) as ServicePageDef[];
}
