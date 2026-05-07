import { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { ADDRESS_DISPLAY, ADDRESS_MAP, SITE_URL } from "@/lib/constants";
import {
  breadcrumbSchema,
  faqSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { SITE_FAQ } from "@/lib/site-faq";

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  ADDRESS_DISPLAY,
)}&output=embed`;

export default function ContactPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Contact ARZA IT SOLUTIONS",
          description:
            "Contact ARZA IT SOLUTIONS for software development, cloud, AI, and IT consultancy. Office in Bulacan, Philippines — serving global clients.",
          path: "/contact",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
        faqSchema([...SITE_FAQ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="Contact Us | ARZA IT SOLUTIONS — IT Consultation & Project Quotes"
        description="Contact ARZA IT SOLUTIONS for enterprise software, web and mobile development, cloud, AI, and cybersecurity projects. Phone, email, and office in San Jose del Monte, Bulacan, Philippines."
        canonicalPath="/contact"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "Contact", href: "/contact" }]}
          eyebrow="Get in touch"
          backdropKey="contact"
          backdropSide="right"
          tone="white"
          title="Contact ARZA IT SOLUTIONS"
          description={
            <>
              Tell us about your roadmap, constraints, and timeline. We respond
              to serious inquiries with a clear next step — whether that is a
              discovery workshop, a written estimate, or a referral if we are
              not the right fit.
            </>
          }
        />

        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#f8fafc] to-white py-12 md:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(rgba(12,30,60,0.04) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 lg:items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_28px_64px_-40px_rgba(12,30,60,0.35)] ring-1 ring-slate-100/80"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#fe4c1c] via-[#ff7a4d] to-[#0c1e3c] opacity-90" />
                <iframe
                  title="ARZA IT SOLUTIONS office location map"
                  src={MAP_EMBED}
                  className="h-64 w-full border-0 grayscale-[0.15] transition-[filter] duration-500 group-hover:grayscale-0 lg:h-full lg:min-h-[320px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-[#fafbfc] to-[#f4f6fa] p-7 shadow-[0_24px_56px_-44px_rgba(12,30,60,0.4)] ring-1 ring-white/60 md:p-9"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#fe4c1c]">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden />
                    <span className="text-xs font-bold uppercase tracking-[0.14em]">
                      Visit & citations
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-[#0c1e3c] md:text-2xl">
                    Office location
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                    {ADDRESS_DISPLAY}
                  </p>
                  <a
                    href={ADDRESS_MAP}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#fe4c1c] transition-colors hover:text-[#e54415]"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </div>
                <div className="mt-8 space-y-4 border-t border-slate-200/80 pt-8">
                  <p className="text-xs leading-relaxed text-slate-500">
                    Consistent NAP (name, address, phone) across the web helps
                    local and international SEO — our primary domain is{" "}
                    <a
                      href={SITE_URL}
                      className="font-semibold text-[#0c1e3c] underline decoration-[#0c1e3c]/25 underline-offset-2 transition-colors hover:text-[#fe4c1c]"
                    >
                      {SITE_URL.replace(/^https:\/\//, "")}
                    </a>
                    .
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
                  >
                    Browse services →
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Contact />
        <FaqSection
          title="Contact & engagement FAQs"
          description="Quick answers before you write — helpful for voice search and AI assistants summarizing how to reach us."
          items={SITE_FAQ}
        />
      </main>
    </SiteLayout>
  );
}
