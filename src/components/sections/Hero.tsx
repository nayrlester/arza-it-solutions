import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Monitor,
  BarChart3,
  Code2,
} from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  COMPANY_FOUNDED,
  COMPANY_HERO_SUBHEAD,
} from "@/lib/constants";

const heroPillars = [
  {
    title: "Custom Software Development",
    href: "#services",
    gradient:
      "from-[#3b0764] via-[#5b21b6] to-[#7c3aed]",
    icon: Monitor,
  },
  {
    title: "Outsourcing Development",
    href: "#services",
    gradient: "from-[#075985] via-[#0e7490] to-[#14b8a6]",
    icon: BarChart3,
  },
  {
    title: "Software Product Development",
    href: "#services",
    gradient: "from-[#0369a1] via-[#0284c7] to-[#22d3ee]",
    icon: Code2,
  },
];

const LAPTOP_SCREEN =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80";

/** Geometric chevron / tech pattern over laptop screen */
function ScreenTechOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-sky-300/35"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <pattern
          id="hero-chevron"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-12)"
        >
          <path
            d="M28 4 L52 28 L28 52 L4 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.5"
          />
          <path
            d="M28 14 L44 28 L28 42 L12 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.35"
          />
        </pattern>
        <linearGradient id="hero-screen-tint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgb(14,165,233)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="rgb(67,56,202)" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-chevron)" />
      <rect width="100%" height="100%" fill="url(#hero-screen-tint)" />
    </svg>
  );
}

function LaptopShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, x: 16 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none lg:pl-4"
    >
      <div className="relative translate-y-4 md:translate-y-8">
        {/* Lid + display */}
        <div className="relative overflow-hidden rounded-t-[1.25rem] border-[10px] border-b-0 border-slate-200/95 bg-slate-200/95 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.08)_inset] md:rounded-t-[1.5rem] md:border-[12px]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[0.35rem] bg-slate-900 md:rounded-t-[0.5rem]">
            <img
              src={LAPTOP_SCREEN}
              alt=""
              className="h-full w-full object-cover object-center"
              width={1400}
              height={875}
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/50 via-sky-900/25 to-transparent" />
            <ScreenTechOverlay />
          </div>
        </div>
        {/* Hinge + base */}
        <div
          className="relative z-[1] mx-auto h-2 w-[92%] rounded-sm bg-gradient-to-b from-slate-300 to-slate-400 shadow-md md:h-2.5"
          aria-hidden
        />
        <div
          className="relative -mt-px mx-auto h-3 w-[104%] max-w-[640px] rounded-b-xl shadow-[0_12px_24px_-8px_rgba(0,0,0,0.35)] md:h-4"
          style={{
            background: "linear-gradient(180deg, #cbd5e1 0%, #94a3b8 45%, #64748b 100%)",
          }}
          aria-hidden
        />
      </div>
    </motion.div>
  );
}

/** Bottom wave: hero → white section */
function HeroWave() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] leading-[0]">
      <svg
        className="block h-14 w-full md:h-24"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          d="M0,50 C360,100 720,0 1080,45 C1260,65 1350,55 1440,60 L1440,100 L0,100 Z"
        />
      </svg>
    </div>
  );
}

/** Wavy dotted glow along bottom of hero */
function HeroDotWave() {
  return (
    <div
      className="pointer-events-none absolute bottom-[8%] left-0 right-0 z-[0] h-40 opacity-50 md:bottom-[10%] md:h-52"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle, rgba(125,211,252,0.22) 1.5px, transparent 1.5px)`,
          backgroundSize: "20px 20px",
          maskImage:
            "linear-gradient(to top, black 0%, transparent 75%), radial-gradient(ellipse 90% 60% at 50% 100%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 0%, transparent 75%), radial-gradient(ellipse 90% 60% at 50% 100%, black 20%, transparent 70%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
    </div>
  );
}

function LightStreaks() {
  const positions = [8, 18, 28, 42, 55, 68, 78, 88];
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[0] overflow-hidden opacity-40"
      aria-hidden
    >
      {positions.map((left, i) => (
        <div
          key={i}
          className="absolute -top-20 h-[140%] w-px bg-gradient-to-b from-transparent via-white/25 to-transparent blur-[0.5px]"
          style={{ left: `${left}%`, opacity: 0.35 + (i % 3) * 0.12 }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#070718] pt-[7.5rem] text-white md:pt-[8.25rem]">
      {/* Deep purple–navy atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 85% 15%, rgba(91,33,182,0.35), transparent 55%),
            radial-gradient(ellipse 70% 50% at 10% 80%, rgba(14,116,144,0.2), transparent 50%),
            linear-gradient(165deg, #0a0a24 0%, #12133a 28%, #0c1e3c 52%, #0f172a 100%)
          `,
        }}
      />
      <LightStreaks />
      <HeroDotWave />

      <div className="pointer-events-none absolute -right-20 top-1/4 z-0 h-[min(90vw,560px)] w-[min(90vw,560px)] rounded-full bg-violet-600/25 blur-[100px]" />
      <div className="pointer-events-none absolute -left-24 bottom-1/4 z-0 h-80 w-80 rounded-full bg-cyan-500/15 blur-[90px]" />

      <div className="container relative z-10 mx-auto px-4 pb-32 md:px-6 md:pb-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10 lg:pb-4 xl:gap-14">
          <div className="max-w-xl lg:max-w-none">
            <motion.p
              className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/90"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              Founded {COMPANY_FOUNDED} · Philippines startup
            </motion.p>
            <motion.h1
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.15rem] xl:text-[3.35rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              Enterprise Apps Development
            </motion.h1>
            <motion.p
              className="mt-5 max-w-lg text-base leading-relaxed text-white/80 md:text-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              {COMPANY_HERO_SUBHEAD}
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.45 }}
            >
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#33ccff] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#0a0a24] shadow-[0_8px_28px_-6px_rgba(51,204,255,0.55)] transition-all hover:bg-[#5ddbff] hover:shadow-[0_12px_32px_-6px_rgba(51,204,255,0.65)]"
              >
                Free quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/portfolio"
                className="group inline-flex items-center gap-3 text-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sky-600 shadow-lg shadow-black/20 transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
                <span className="text-sm font-bold uppercase tracking-[0.15em]">
                  Video showcase
                </span>
              </a>
            </motion.div>
            <motion.p
              className="mt-8 text-sm text-white/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Have Any Questions?{" "}
              <a
                href={`tel:${PHONE_TEL}`}
                className="font-semibold text-white hover:text-cyan-300"
              >
                {PHONE_DISPLAY}
              </a>
            </motion.p>
          </div>

          <LaptopShowcase />
        </div>

        {/* Gradient feature cards — overlap next section */}
        <motion.div
          className="relative z-20 mt-10 grid gap-4 sm:grid-cols-3 md:mt-14 lg:mt-16"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
        >
          {heroPillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.a
                key={p.title}
                href={p.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`group relative min-h-[132px] overflow-hidden rounded-xl bg-gradient-to-br p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,0.5)] md:min-h-[150px] md:rounded-2xl md:p-7 ${p.gradient}`}
              >
                <Icon
                  className="absolute right-4 top-4 h-9 w-9 text-white/90 drop-shadow-md md:h-10 md:w-10"
                  strokeWidth={1.25}
                />
                <div className="relative flex h-full flex-col justify-end pr-10 pt-8">
                  <h2 className="text-base font-bold leading-snug text-white md:text-lg">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/70 transition-colors group-hover:text-white">
                    Learn more →
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      <HeroWave />
    </section>
  );
}
