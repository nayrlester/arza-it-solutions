import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";
import { COMPANY_FOUNDED, COMPANY_FOUNDED_YEAR } from "@/lib/constants";

export function TrustBar() {
  return (
    <section
      id="trust"
      className="relative overflow-hidden bg-[#f4f6fa] py-16 md:py-20"
      aria-label="Why ARZA"
    >
      <SectionBackdrop
        tone="muted"
        image={SECTION_BG_IMAGES.trust}
        imageSide="left"
        visualWeight="layered"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow centered>Why work with us</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0c1e3c] md:text-[2.25rem]">
            Startup focus,
            <br />
            serious delivery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            We&apos;re early-stage by design — that means direct access to
            decision-makers and zero fluff between your goals and the codebase.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="flex flex-col rounded-sm border border-slate-100 bg-white p-8 shadow-[0_16px_48px_-32px_rgba(12,30,60,0.18)] md:flex-row md:items-center md:gap-8"
          >
            <div className="text-5xl font-extrabold leading-none text-[#fe4c1c] md:text-6xl">
              {COMPANY_FOUNDED_YEAR}
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Founded {COMPANY_FOUNDED}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                ARZA started in {COMPANY_FOUNDED} in Bulacan, Philippines. We&apos;re
                building our reputation one release at a time — with clear
                scopes, honest timelines, and code you can own.
              </p>
              <a
                href="/about"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#0c1e3c] hover:text-[#fe4c1c]"
              >
                Our story
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col rounded-sm border border-slate-100 bg-white p-8 shadow-[0_16px_48px_-32px_rgba(12,30,60,0.18)] md:flex-row md:items-center md:gap-8"
          >
            <div className="text-5xl font-extrabold text-[#fe4c1c] md:text-6xl">
              100%
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Attention on your build
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Small team by choice: you work with the people actually
                designing and implementing your product — not an endless account
                ladder.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#0c1e3c] hover:text-[#fe4c1c]"
              >
                Start a conversation
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
