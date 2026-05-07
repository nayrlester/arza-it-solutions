import { useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { getServiceBySlug } from "@/lib/service-pages";
import { serviceHrefFromCatalogSlug } from "@/lib/service-nav";

const INDUSTRIES = [
  {
    name: "Startups & high-growth teams",
    blurb:
      "MVPs, investor-ready demos, and maintainable foundations when you are proving product-market fit.",
    services: ["custom-software-development", "web-development-services", "it-consultancy"],
  },
  {
    name: "Small & medium enterprises",
    blurb:
      "Operational software, customer portals, and integrations that replace spreadsheets without enterprise bloat.",
    services: ["erp-crm-systems", "web-development-services", "cloud-solutions"],
  },
  {
    name: "Enterprises & regulated environments",
    blurb:
      "Structured delivery, documentation, and security-minded practices for teams with compliance stakeholders.",
    services: ["cybersecurity-services", "devops-services", "custom-software-development"],
  },
  {
    name: "Government & public-sector aligned",
    blurb:
      "Clear milestones and transparent communication for organizations that need accountable vendors.",
    services: ["it-consultancy", "cloud-solutions", "custom-software-development"],
  },
  {
    name: "E-commerce & digital commerce",
    blurb:
      "Performant storefronts, payment flows, and back-office tooling tuned for conversion and operations.",
    services: ["web-development-services", "mobile-app-development", "cloud-solutions"],
  },
  {
    name: "Technology & SaaS vendors",
    blurb:
      "Platform engineering, API design, and DevOps so your product team can scale releases safely.",
    services: ["devops-services", "ai-solutions", "web-development-services"],
  },
] as const;

export default function IndustriesPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Industries served by ARZA IT SOLUTIONS",
          description:
            "Industries and client segments served by ARZA IT SOLUTIONS: startups, SMEs, enterprises, government-aligned organizations, and international technology buyers.",
          path: "/industries",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="Industries Served | ARZA IT SOLUTIONS"
        description="ARZA IT SOLUTIONS serves startups, SMEs, enterprises, government organizations, and international clients with custom software, cloud, AI, and cybersecurity — from the Philippines worldwide."
        canonicalPath="/industries"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "Industries", href: "/industries" }]}
          eyebrow="Who we serve"
          backdropKey="trust"
          backdropSide="left"
          tone="muted"
          title={
            <>
              Industries &amp; client segments
            </>
          }
          description={
            <>
              We structure engagements around your operating reality —
              procurement rules, technical debt, and the pace your leadership
              team can absorb. Explore how we typically support each segment,
              then dive into the{" "}
              <Link
                href="/services"
                className="font-semibold text-[#fe4c1c] underline decoration-[#fe4c1c]/30 underline-offset-4 transition-colors hover:decoration-[#fe4c1c]"
              >
                services catalog
              </Link>{" "}
              for depth.
            </>
          }
        />

        <section className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-[#f8fafc] via-white to-[#f4f6fa] py-14 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(rgba(12,30,60,0.035) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="container relative mx-auto grid gap-6 px-4 md:gap-8 md:px-6 lg:grid-cols-2">
            {INDUSTRIES.map((ind, i) => (
              <motion.article
                key={ind.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.48, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_56px_-40px_rgba(12,30,60,0.35)] ring-1 ring-slate-100/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fe4c1c]/20 hover:shadow-[0_32px_64px_-36px_rgba(12,30,60,0.28)] md:p-8"
              >
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#fe4c1c] to-[#0c1e3c] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0c1e3c] to-[#132a52] text-sm font-extrabold tabular-nums text-white shadow-[0_8px_24px_-12px_rgba(12,30,60,0.5)] ring-2 ring-white/10"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-extrabold text-[#0c1e3c] md:text-xl">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-[0.9375rem]">
                      {ind.blurb}
                    </p>
                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Related services
                    </p>
                    <ul className="mt-2 space-y-2">
                      {ind.services.map((slug) => {
                        const svc = getServiceBySlug(slug);
                        return (
                          <li key={slug}>
                            <Link
                              href={serviceHrefFromCatalogSlug(slug)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
                            >
                              {svc?.h1 ?? slug}{" "}
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#0c1e3c] py-14 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(254,76,28,0.15), transparent 50%), radial-gradient(ellipse 60% 50% at 90% 80%, rgba(255,255,255,0.06), transparent 45%)",
            }}
          />
          <div className="container relative mx-auto px-4 text-center md:px-6">
            <motion.p
              className="text-sm font-medium text-white/80"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              Tell us about your sector, stack, and timeline.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-6"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#fe4c1c] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-[0_16px_40px_-12px_rgba(254,76,28,0.55)] transition-all duration-300 hover:bg-white hover:text-[#0c1e3c] hover:shadow-[0_20px_48px_-12px_rgba(255,255,255,0.35)]"
              >
                Discuss your industry context{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
