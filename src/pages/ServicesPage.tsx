import { useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { IT_SERVICES_GRID } from "@/lib/it-services-grid";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { SERVICES_HUB_FAQ } from "@/lib/site-faq";

/** Engitech IT Services — https://wpdemo.archiwp.com/engitech/it-services/ */
export default function ServicesPage() {
  const jsonLdSerialized = useMemo(() => {
    const itemList = {
      "@type": "ItemList",
      name: "ARZA IT Services",
      itemListElement: IT_SERVICES_GRID.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.title,
        url: absoluteUrl(s.href),
      })),
    };
    return serializeRouteJsonLd([
      webPageSchema({
        name: "IT Services — Web, Mobile, QA, Design & More",
        description:
          "ARZA IT SOLUTIONS IT services: web development, mobile apps, QA, IT consultancy, UI/UX, and dedicated teams — aligned with how we scope and deliver since June 2025.",
        path: "/services",
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "IT Services", path: "/services" },
      ]),
      itemList as unknown as Record<string, unknown>,
      faqSchema([...SERVICES_HUB_FAQ]),
    ]);
  }, []);

  return (
    <SiteLayout>
      <Seo
        title="IT Services | Web & Mobile Development | ARZA IT SOLUTIONS"
        description="IT services modeled on enterprise agency patterns: web development, mobile development, QA & testing, IT consultancy, UI/UX design, and dedicated product teams — free quote and consultation."
        canonicalPath="/services"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main className="pt-28 md:pt-32">
        <div className="border-b border-slate-100 bg-white pb-12 pt-6 md:pb-16 md:pt-8">
          <div className="container mx-auto px-4 md:px-6">
            <Breadcrumbs items={[{ name: "IT Services", href: "/services" }]} />
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-4xl lg:text-[2.75rem] lg:leading-tight">
              IT Services
            </h1>
          </div>
        </div>

        <div className="bg-white py-14 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-sm font-semibold tracking-[0.12em] text-[#fe4c1c]">
                // our services
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-neutral-900 md:text-[2.25rem]">
                We Offer a Wide
                <br />
                Variety of IT Services
              </h2>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-sm border-2 border-[#0c1e3c] bg-[#0c1e3c] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:border-[#fe4c1c] hover:bg-[#fe4c1c]"
              >
                Free quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {IT_SERVICES_GRID.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.article
                    key={s.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <Link
                      href={s.href}
                      className="group flex h-full flex-col rounded-sm border border-slate-100 bg-white p-8 text-left shadow-[0_12px_40px_-28px_rgba(12,30,60,0.14)] transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[#fe4c1c]/30 hover:shadow-[0_20px_48px_-24px_rgba(12,30,60,0.18)]"
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f6fa] text-[#fe4c1c] shadow-sm ring-1 ring-slate-100/80 transition-transform group-hover:scale-105">
                        <Icon className="h-7 w-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-lg font-bold text-[#0c1e3c] transition-colors group-hover:text-[#fe4c1c]">
                        {s.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {s.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#0c1e3c] transition-all group-hover:gap-2 group-hover:text-[#fe4c1c]">
                        Learn more <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        <section className="bg-[#0c1e3c] py-14 text-white md:py-16">
          <div className="container mx-auto px-4 text-center md:px-6">
            <p className="text-sm font-semibold tracking-[0.12em] text-[#fe4c1c]">
              // Drop us a line — we are here to answer your questions
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold leading-tight md:text-3xl">
              NEED A CONSULTATION?
            </h2>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#fe4c1c] px-8 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e54415]"
            >
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 text-center md:px-6">
          <p className="text-slate-600">
            Prefer a deeper technical scope? Explore our{" "}
            <Link href="/portfolio" className="font-semibold text-[#fe4c1c] hover:underline">
              portfolio
            </Link>{" "}
            or{" "}
            <Link href="/blog" className="font-semibold text-[#0c1e3c] hover:underline">
              engineering notes
            </Link>
            .
          </p>
        </div>

        <FaqSection
          title="Frequently asked questions"
          description="Straight answers for procurement teams, founders, and technical leads."
          items={SERVICES_HUB_FAQ}
        />
      </main>
    </SiteLayout>
  );
}
