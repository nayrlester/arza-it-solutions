import { useMemo } from "react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { About } from "@/components/sections/About";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { COMPANY_ELEVATOR, SITE_URL } from "@/lib/constants";
import { Link } from "wouter";
import { ArrowRight, Shield, FileText, Users } from "lucide-react";

const VALUE_CARDS = [
  {
    icon: Users,
    title: "Direct access",
    body: "You work with the people shipping your product — no opaque black box.",
  },
  {
    icon: Shield,
    title: "Security-minded delivery",
    body: "Sensible defaults for auth, secrets, and dependencies from day one.",
  },
  {
    icon: FileText,
    title: "Documentation",
    body: "Handover-ready notes so your internal team can operate what we build.",
  },
] as const;

export default function AboutPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "About ARZA IT SOLUTIONS",
          description:
            "Learn how ARZA IT SOLUTIONS delivers product-minded engineering from the Philippines for startups, SMEs, and global enterprises.",
          path: "/about",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="About Us | ARZA IT SOLUTIONS — IT & Software Development Company"
        description={`${COMPANY_ELEVATOR} Discover our mission, how we work with international clients, and why teams choose us for web, mobile, cloud, and AI delivery.`}
        canonicalPath="/about"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "About", href: "/about" }]}
          eyebrow="Our story"
          backdropKey="about"
          backdropSide="left"
          tone="muted"
          title="About ARZA IT SOLUTIONS"
          description={
            <>
              We are an IT solutions company built for teams that need honest
              estimates, senior execution, and software that still makes sense
              after launch — serving startups, SMEs, enterprises, and
              public-sector partners who expect global standards.
            </>
          }
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0c1e3c] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_32px_-16px_rgba(12,30,60,0.45)] transition-all duration-300 hover:bg-[#fe4c1c] hover:shadow-[0_14px_36px_-14px_rgba(254,76,28,0.4)]"
          >
            Explore services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0c1e3c] bg-white/80 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-[#0c1e3c] backdrop-blur-sm transition-all duration-300 hover:border-[#fe4c1c] hover:text-[#fe4c1c]"
          >
            Talk to us
          </Link>
        </InnerPageHero>
        <About />
        <section className="relative overflow-hidden border-t border-slate-100 bg-white py-16 md:py-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.4]"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(rgba(12,30,60,0.04) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="container relative mx-auto max-w-5xl px-4 md:px-6">
            <motion.div
              className="mx-auto max-w-2xl text-center"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="text-2xl font-extrabold text-[#0c1e3c] md:text-3xl">
                How we show up for clients
              </h2>
              <p className="mt-3 text-slate-600">
                Principles you can expect on every engagement — from discovery
                through handover.
              </p>
            </motion.div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {VALUE_CARDS.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-[#fafbfc] p-6 shadow-[0_20px_50px_-38px_rgba(12,30,60,0.28)] ring-1 ring-slate-100/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fe4c1c]/25 hover:shadow-[0_28px_56px_-32px_rgba(12,30,60,0.22)] md:p-7"
                  >
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#fe4c1c]/[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0c1e3c] text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-[#0c1e3c]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.body}
                    </p>
                  </motion.article>
                );
              })}
            </div>
            <p className="mt-12 text-center text-sm text-slate-500">
              Official site:{" "}
              <a
                href={SITE_URL}
                className="font-semibold text-[#fe4c1c] transition-colors hover:underline"
              >
                {SITE_URL.replace(/^https:\/\//, "")}
              </a>
            </p>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
