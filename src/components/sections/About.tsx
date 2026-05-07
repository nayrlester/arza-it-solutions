import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";
import { COMPANY_FOUNDED, COMPANY_ELEVATOR } from "@/lib/constants";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f4f6fa] py-16 md:py-24"
    >
      <SectionBackdrop
        tone="muted"
        image={SECTION_BG_IMAGES.about}
        imageSide="left"
        visualWeight="layered"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionEyebrow>Who we are</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1e3c] md:text-[2.25rem]">
              What we actually do
            </h2>
            <h3 className="mt-8 text-xl font-bold text-[#0c1e3c]">
              Product-minded engineering from Bulacan
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {COMPANY_ELEVATOR}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From discovery and UX through deployment and handover, we focus on
              maintainable systems — web platforms, mobile apps, APIs, and cloud
              infrastructure — for teams that want quality without a massive
              vendor roster.
            </p>
            <motion.a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#fe4c1c] transition-colors hover:text-[#e54415]"
              whileHover={{ x: 4 }}
            >
              Learn more
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-gradient-to-br from-[#0c1e3c] to-[#132a52] shadow-[0_24px_64px_-20px_rgba(12,30,60,0.45)]"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-center p-8 text-white md:p-12">
              <SectionEyebrow>Our services</SectionEyebrow>
              <p className="mt-4 font-display text-2xl font-normal leading-snug md:text-3xl">
                Since {COMPANY_FOUNDED}, we&apos;ve aimed to be the team you call
                when you need honest estimates, clean code, and a partner who
                grows with your roadmap.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
