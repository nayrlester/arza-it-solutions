import { useMemo } from "react";
import { Link } from "wouter";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  breadcrumbSchema,
  faqSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { COMPANY_FOUNDED } from "@/lib/constants";
import { FaqSection } from "@/components/sections/FaqSection";

const CAREERS_FAQ = [
  {
    question: "Is ARZA IT SOLUTIONS hiring?",
    answer:
      "We are a growing startup and periodically add engineers, designers, and delivery leads when client demand and team capacity align. We prioritize senior contributors who are comfortable with ownership and direct client communication.",
  },
  {
    question: "How do I apply?",
    answer:
      "Send a concise note and portfolio or GitHub link to hello@arzaitsolutions.site with the role you are interested in. We read every message; if there is a fit, we will suggest a short introductory call.",
  },
  {
    question: "Do you offer remote roles?",
    answer:
      "Many engagements are hybrid or remote-friendly depending on role and client needs. We are explicit about expectations during the interview process.",
  },
] as const;

export default function CareersPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Careers at ARZA IT SOLUTIONS",
          description:
            "Careers and hiring information for ARZA IT SOLUTIONS — Philippines-based IT services startup founded in June 2025.",
          path: "/careers",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]),
        faqSchema([...CAREERS_FAQ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="Careers | ARZA IT SOLUTIONS — IT & Software Jobs"
        description="Join ARZA IT SOLUTIONS: careers in software engineering, product design, and technology delivery. Honest startup culture founded June 2025 in the Philippines with global client work."
        canonicalPath="/careers"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main className="pt-28 md:pt-32">
        <div className="container mx-auto max-w-3xl px-4 pb-16 md:px-6">
          <Breadcrumbs items={[{ name: "Careers", href: "/careers" }]} />
          <p className="text-sm font-semibold tracking-wide text-[#fe4c1c]">
            // careers
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1e3c] md:text-4xl">
            Build with a senior, product-minded team
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            ARZA IT SOLUTIONS was founded in {COMPANY_FOUNDED}. We are deliberate
            about staying small enough that quality stays high — and ambitious
            enough that the work touches real businesses across startups, SMEs,
            and enterprises.
          </p>
          <h2 className="mt-12 text-xl font-extrabold text-[#0c1e3c]">
            What we value
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
            <li>Clear writing and documented decisions</li>
            <li>Security and maintainability as default habits</li>
            <li>Respect for client time and budgets</li>
            <li>Curiosity about new tools without hype-driven rewrites</li>
          </ul>
          <h2 className="mt-12 text-xl font-extrabold text-[#0c1e3c]">
            Interested?
          </h2>
          <p className="mt-4 text-slate-600">
            We do not publish inflated headcount numbers. When we open a role, we
            want the right person more than we want volume. Reach out via our{" "}
            <Link href="/contact" className="font-semibold text-[#fe4c1c] hover:underline">
              contact page
            </Link>{" "}
            or email{" "}
            <a
              href="mailto:hello@arzaitsolutions.site"
              className="font-semibold text-[#0c1e3c] hover:underline"
            >
              hello@arzaitsolutions.site
            </a>
            .
          </p>
        </div>
        <FaqSection
          eyebrow="// hiring"
          title="Careers FAQ"
          items={CAREERS_FAQ}
        />
      </main>
    </SiteLayout>
  );
}
