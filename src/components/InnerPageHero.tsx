import { motion } from "framer-motion";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";

export type InnerPageHeroBackdropKey = keyof typeof SECTION_BG_IMAGES;

type InnerPageHeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  backdropKey?: InnerPageHeroBackdropKey;
  backdropSide?: "left" | "right";
  tone?: "white" | "muted";
  /** Extra classes on the outer section */
  className?: string;
};

export function InnerPageHero({
  crumbs,
  eyebrow,
  title,
  description,
  children,
  backdropKey,
  backdropSide = "right",
  tone = "muted",
  className = "",
}: InnerPageHeroProps) {
  const image = backdropKey ? SECTION_BG_IMAGES[backdropKey] : undefined;
  const surface = tone === "white" ? "bg-white" : "bg-[#f4f6fa]";

  return (
    <section
      className={`relative overflow-hidden border-b border-slate-200/60 pt-28 pb-12 md:pt-32 md:pb-16 ${surface} ${className}`}
    >
      <SectionBackdrop tone={tone} image={image} imageSide={backdropSide} />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <Breadcrumbs items={crumbs} />
          <div className="flex items-center gap-3">
            <span
              className="h-1 w-9 rounded-full bg-[#fe4c1c] shadow-[0_0_20px_rgba(254,76,28,0.35)]"
              aria-hidden
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#fe4c1c] md:text-xs md:tracking-[0.14em]">
              {eyebrow}
            </p>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-[#0c1e3c] md:text-4xl md:leading-[1.12] lg:text-[2.65rem]">
            {title}
          </h1>
          {description ? (
            <div className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg md:leading-relaxed">
              {description}
            </div>
          ) : null}
          {children ? (
            <div className="mt-8 flex w-full max-w-full flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 md:gap-4">
              {children}
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
