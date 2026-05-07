import { motion } from "framer-motion";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  BRAND_ORANGE,
  VISION_CARD_BODY_SCRIM_CLASS,
  VISION_CARD_OVERLAY_CLASS,
} from "@/lib/brand-vision-surface";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";

const ease = [0.22, 1, 0.36, 1] as const;

const bars = [
  { label: "Mobile development", pct: 70 },
  { label: "Web development", pct: 90 },
  { label: "UI/UX design", pct: 60 },
];

/** Grid order: top-left Mission, top-right Vision, bottom-left Philosophy, bottom-right Strategy */
const visionCards = [
  {
    id: "mission",
    label: "Our Mission",
    text: "Deliver enterprise-grade software with clarity, speed, and accountability — so our clients can focus on their customers, not their backlog.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "vision",
    label: "Our Vision",
    text: "To be the technology partner teams call when the stakes are high and the delivery window is non-negotiable.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "philosophy",
    label: "Our Philosophy",
    text: "Great products come from tight feedback loops, honest estimates, and engineers who treat your roadmap as their own.",
    image:
      "https://images.unsplash.com/photo-1600880262125-1296ad7d62a3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "strategy",
    label: "Our Strategy",
    text: "Invest in people and repeatable delivery practices — then measure everything that matters to uptime, security, and velocity.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

export function TechStack({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="technologies"
      className={`relative overflow-hidden ${
        standalone
          ? "bg-gradient-to-b from-white via-[#fafbfc] to-white py-10 md:py-16"
          : "bg-white py-16 md:py-24"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(rgba(12,30,60,0.035) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <SectionBackdrop
        tone="white"
        image={SECTION_BG_IMAGES.tech}
        imageSide="right"
        visualWeight="layered"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease }}
            className="lg:pt-4"
          >
            <SectionEyebrow>Technology index</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-neutral-900 md:text-[2.25rem] md:leading-[1.15]">
              Improve and Innovate
              <br />
              with the Tech Trends
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600">
              We plug in as your product engineering partner — focused squads,
              clear communication, and delivery shaped around your roadmap.
            </p>

            <div className="mt-10 space-y-8">
              {bars.map((b, i) => (
                <motion.div
                  key={b.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + i * 0.09,
                    ease,
                  }}
                >
                  <div className="mb-2 flex justify-between gap-4">
                    <span className="text-sm font-bold uppercase tracking-wide text-neutral-900">
                      {b.label}
                    </span>
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: BRAND_ORANGE }}
                    >
                      {b.pct}%
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-neutral-200/90 shadow-inner">
                    <motion.div
                      className="h-full rounded-full shadow-[0_0_20px_rgba(254,76,28,0.35)]"
                      style={{ backgroundColor: BRAND_ORANGE }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.pct}%` }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{
                        duration: 1.2,
                        delay: 0.15 + i * 0.12,
                        ease,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative lg:-mt-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {visionCards.map((card) => (
                <motion.article
                  key={card.id}
                  variants={cardItemVariants}
                  tabIndex={0}
                  className="group relative aspect-[1.05] min-h-[168px] overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-[0_20px_50px_-34px_rgba(12,30,60,0.28)] outline-none ring-slate-100/80 ring-offset-2 ring-offset-white transition-[box-shadow,transform] duration-500 ease-out hover:border-[#fe4c1c]/25 hover:shadow-[0_28px_60px_-30px_rgba(12,30,60,0.35)] focus-visible:ring-2 focus-visible:ring-[#fe4c1c] sm:min-h-[188px] md:aspect-square md:min-h-[210px]"
                  whileHover={{ y: -6, transition: { duration: 0.35, ease } }}
                  whileTap={{ scale: 0.99 }}
                  aria-label={`${card.label}: ${card.text}`}
                >
                  <div
                    className="absolute right-0 top-0 z-20 h-0 w-0 border-l-[40px] border-t-[40px] border-l-transparent sm:border-l-[44px] sm:border-t-[44px]"
                    style={{ borderTopColor: BRAND_ORANGE }}
                    aria-hidden
                  />

                  <div className="absolute inset-0 z-0 overflow-hidden transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-focus-within:scale-110">
                    <img
                      src={card.image}
                      alt=""
                      className="h-full w-full object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 group-focus-within:grayscale-0"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div
                    className={`absolute inset-0 z-[1] ${VISION_CARD_OVERLAY_CLASS}`}
                  />

                  <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center p-4 text-center">
                    <h3 className="text-lg font-extrabold leading-snug text-white drop-shadow-md transition-transform duration-500 group-hover:-translate-y-0.5 group-focus-within:-translate-y-0.5 sm:text-xl md:text-2xl">
                      {card.label}
                    </h3>
                  </div>

                  <div
                    className={`absolute inset-x-0 bottom-0 z-[3] translate-y-full p-4 pt-14 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 ${VISION_CARD_BODY_SCRIM_CLASS}`}
                  >
                    <p className="text-left text-xs leading-relaxed text-white/95 sm:text-sm">
                      {card.text}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
