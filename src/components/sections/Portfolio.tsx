import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

/** Engitech portfolio grid — https://wpdemo.archiwp.com/engitech/portfolio-grid/ */
type PortfolioFilter = "all" | "design" | "development" | "ideas" | "technology";

const FILTER_TABS: { id: PortfolioFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "ideas", label: "Ideas" },
  { id: "technology", label: "Technology" },
];

type GridProject = {
  id: string;
  title: string;
  categoryLine: string;
  filters: Exclude<PortfolioFilter, "all">[];
  image: string;
  /** Hero tile: spans 2 columns on lg when filter is "all" */
  featuredWide?: boolean;
  /** Public product / company site (opens in new tab) */
  projectUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
};

const gridProjects: GridProject[] = [
  {
    id: "bizhub",
    title: "BizHub Portal",
    categoryLine: "Development / Ideas",
    filters: ["development", "ideas", "technology"],
    featuredWide: true,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=960&q=82",
    appStoreUrl:
      "https://apps.apple.com/us/app/bizhub-portal/id6749847447",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bizHub.app",
  },
  {
    id: "hsn",
    title: "HSN Service Platform",
    categoryLine: "Development / Technology",
    filters: ["development", "technology"],
    projectUrl: "https://www.hsnservice.com/",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "hello-coach",
    title: "Hello-Coach",
    categoryLine: "Design / Development",
    filters: ["design", "development", "ideas"],
    projectUrl: "https://hello-coach.com/",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "frethan",
    title: "Frethan Ecommerce",
    categoryLine: "Design / Ideas",
    filters: ["design", "ideas", "development"],
    projectUrl: "https://www.frethan.com/",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "burmart",
    title: "Burmart Ecommerce",
    categoryLine: "Development / Ideas",
    filters: ["development", "ideas"],
    projectUrl: "https://www.burmart.com/",
    image:
      "https://images.unsplash.com/photo-1604719314766-9043a6ef944f?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "traqs",
    title: "TRAQS PH",
    categoryLine: "Technology / Development",
    filters: ["technology", "development"],
    projectUrl: "https://traqs.ph/",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "cushyfy",
    title: "Cushyfy",
    categoryLine: "Design / Development",
    filters: ["design", "development"],
    projectUrl: "https://cushyfy.com/",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "analytics",
    title: "Operations analytics suite",
    categoryLine: "Ideas / Technology",
    filters: ["ideas", "technology"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=960&q=82",
  },
  {
    id: "integration",
    title: "API & integration layer",
    categoryLine: "Technology / Development",
    filters: ["technology", "development"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=960&q=82",
  },
];

const IMG_FALLBACK =
  "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=960&q=82";

const easeOut = [0.22, 1, 0.36, 1] as const;

function CategoryLine({ line }: { line: string }) {
  const parts = line.split(" / ").filter(Boolean);
  return (
    <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 md:mt-3 md:text-xs">
      {parts.map((part, i) => (
        <span key={part}>
          {i > 0 ? <span className="text-slate-300"> / </span> : null}
          <span className="text-slate-600">{part}</span>
        </span>
      ))}
    </p>
  );
}

function ProjectImage({
  src,
  alt,
  wide,
}: {
  src: string;
  alt: string;
  wide: boolean;
}) {
  const [uri, setUri] = useState(src);
  return (
    <img
      src={uri}
      alt={alt}
      onError={() => setUri(IMG_FALLBACK)}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
        wide ? "md:object-[center_35%]" : ""
      }`}
      width={960}
      height={720}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Portfolio({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<PortfolioFilter>("all");

  const visible = useMemo(() => {
    if (filter === "all") return gridProjects;
    return gridProjects.filter((p) => p.filters.includes(filter));
  }, [filter]);

  return (
    <section
      id="portfolio"
      className={`relative overflow-hidden ${
        standalone
          ? "bg-gradient-to-b from-[#f8fafc] via-white to-[#fafbfc] py-10 md:py-14"
          : "bg-gradient-to-b from-white via-[#fafbfc] to-white py-16 md:py-24"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(rgba(12,30,60,0.035) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        {!standalone ? (
          <>
            <nav
              className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-slate-400"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="transition-colors duration-200 hover:text-[#fe4c1c]"
              >
                Home
              </Link>
              <span className="text-slate-200" aria-hidden>
                /
              </span>
              <span className="font-medium text-[#0c1e3c]">Portfolio</span>
            </nav>

            <motion.div
              className="mx-auto mb-12 max-w-3xl text-center md:mb-14"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: easeOut }}
            >
              <SectionEyebrow centered>Latest case studies</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-neutral-900 md:text-[2.35rem] md:leading-[1.12]">
                Introduce Our Projects
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                Software development is a tool to reach business goals — but there
                is no way to get worthwhile results without cooperation and trust
                between your team and ours. Work we&apos;ve shipped since ARZA
                launched in June 2025.
              </p>
            </motion.div>
          </>
        ) : null}

        <motion.div
          className="mb-10 md:mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: easeOut }}
        >
          <div className="flex justify-center border-b border-slate-200/80">
            <ul
              className="flex flex-wrap justify-center gap-x-1 gap-y-1"
              role="tablist"
              aria-label="Filter portfolio"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <li key={tab.id} className="relative">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`relative px-4 py-3.5 text-sm font-semibold transition-colors duration-300 md:px-5 md:py-4 ${
                        active
                          ? "text-[#fe4c1c]"
                          : "text-neutral-800 hover:text-[#fe4c1c]"
                      }`}
                    >
                      {tab.label}
                      {active ? (
                        <motion.span
                          layoutId="portfolio-filter-underline"
                          className="absolute bottom-0 left-3 right-3 h-[3px] rounded-full bg-[#fe4c1c] shadow-[0_0_12px_rgba(254,76,28,0.35)]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          aria-hidden
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: easeOut }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8"
          >
            {visible.map((project, index) => {
              const wide = filter === "all" && !!project.featuredWide;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  transition={{
                    duration: 0.45,
                    ease: easeOut,
                    delay: index * 0.04,
                    layout: { duration: 0.4, ease: easeOut },
                  }}
                  className={`group text-center ${
                    wide ? "sm:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <motion.div
                    className="relative mx-auto max-w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-24px_rgba(12,30,60,0.2)] ring-1 ring-slate-100/80 transition-[box-shadow,border-color] duration-500 ease-out hover:border-[#fe4c1c]/20 hover:shadow-[0_28px_56px_-28px_rgba(12,30,60,0.28)]"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                  >
                    <div
                      className={`relative overflow-hidden bg-slate-100 ${
                        wide ? "aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.2/1]" : "aspect-[4/3]"
                      }`}
                    >
                      {project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fe4c1c]"
                          aria-label={`Visit ${project.title} website`}
                        />
                      ) : null}
                      <ProjectImage
                        src={project.image}
                        alt={project.title}
                        wide={wide}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1e3c]/55 via-[#0c1e3c]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.06]" />

                      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[5] flex translate-y-2 items-center justify-between opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:bottom-4 md:left-4 md:right-4">
                        <span className="truncate text-left text-xs font-bold uppercase tracking-wider text-white drop-shadow-md md:text-sm">
                          {project.projectUrl ? "Visit site" : "View project"}
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/95 text-[#0c1e3c] shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </span>
                      </div>

                      <div
                        className={`absolute right-2 top-2 z-20 flex gap-1.5 opacity-0 transition-all duration-300 group-hover:opacity-100 md:right-3 md:top-3 ${
                          project.projectUrl &&
                          !project.appStoreUrl &&
                          !project.playStoreUrl
                            ? "pointer-events-none"
                            : "group-hover:pointer-events-auto"
                        }`}
                      >
                        {project.appStoreUrl ? (
                          <a
                            href={project.appStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-[#0c1e3c] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#fe4c1c] hover:text-white"
                            aria-label="App Store"
                          >
                            <SiAppstore className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {project.playStoreUrl ? (
                          <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-[#0c1e3c] shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#fe4c1c] hover:text-white"
                            aria-label="Google Play"
                          >
                            <SiGoogleplay className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {!project.appStoreUrl && !project.playStoreUrl ? (
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-slate-600 shadow-md backdrop-blur-sm"
                            aria-hidden
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>

                  {project.projectUrl ? (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/title mt-5 block md:mt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe4c1c] focus-visible:ring-offset-2"
                    >
                      <h3 className="text-lg font-bold leading-snug text-neutral-900 transition-colors duration-300 group-hover/title:text-[#fe4c1c] md:text-xl">
                        {project.title}
                      </h3>
                    </a>
                  ) : (
                    <h3 className="mt-5 text-lg font-bold leading-snug text-neutral-900 transition-colors duration-300 group-hover:text-[#fe4c1c] md:mt-6 md:text-xl">
                      {project.title}
                    </h3>
                  )}
                  <CategoryLine line={project.categoryLine} />
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
