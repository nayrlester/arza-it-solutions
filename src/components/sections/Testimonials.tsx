import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";

const testimonials = [
  {
    name: "Product lead",
    role: "B2B services, Metro Manila",
    content:
      "Clear scoping calls, realistic milestones, and fast iteration. As a young company ourselves, ARZA matched our pace — we always knew what was shipping next.",
    rating: 5,
  },
  {
    name: "Founder",
    role: "Early-stage SaaS",
    content:
      "We needed an MVP without enterprise paperwork. The team was direct about trade-offs, stuck to the estimate, and handed off clean documentation.",
    rating: 5,
  },
  {
    name: "Operations manager",
    role: "Regional retail brand",
    content:
      "Good async communication and sensible defaults on security. They treated our internal tools like a product, not a one-off script.",
    rating: 5,
  },
  {
    name: "Engineering contractor",
    role: "US-based consultancy",
    content:
      "Paired well with our stack. ARZA picked up an existing codebase, fixed production issues, and documented what changed — exactly what we asked for.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      <SectionBackdrop
        tone="white"
        image={SECTION_BG_IMAGES.testimonials}
        imageSide="right"
        visualWeight="layered"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center md:mb-14"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow centered>Partner feedback</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1e3c] md:text-[2.25rem]">
            What early partners
            <br />
            say about working with us
          </h2>
          <p className="mt-4 text-sm text-slate-500">
            ARZA launched in June 2025 — these reflect first engagements and
            collaboration styles we aim to repeat.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.article
              key={`${t.name}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative overflow-hidden rounded-sm border border-slate-100 bg-white p-8 shadow-[0_16px_48px_-28px_rgba(12,30,60,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_56px_-24px_rgba(12,30,60,0.28)]"
            >
              <Quote className="pointer-events-none absolute right-4 top-4 h-10 w-10 text-[#0c1e3c]/[0.06]" />
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-[#fe4c1c] text-[#fe4c1c]"
                  />
                ))}
              </div>
              <p className="relative z-10 text-sm italic leading-relaxed text-slate-700 md:text-base">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-base font-bold text-[#0c1e3c]">{t.name}</p>
                <p className="mt-0.5 text-sm text-slate-500">{t.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
