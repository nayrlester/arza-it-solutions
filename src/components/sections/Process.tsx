import { motion } from "framer-motion";
import {
  Search,
  Map,
  Paintbrush,
  Code2,
  TestTube,
  Rocket,
  LifeBuoy,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description:
      "We align on outcomes, constraints, and risk — technical and organizational — before naming a stack.",
  },
  {
    icon: Map,
    title: "Planning",
    description:
      "Architecture sketches, sequencing, and explicit trade-offs so leadership can approve with confidence.",
  },
  {
    icon: Paintbrush,
    title: "Design",
    description:
      "Prototypes and UX validated with the people who will actually operate the system day to day.",
  },
  {
    icon: Code2,
    title: "Build",
    description:
      "Incremental delivery with reviews, tests, and documentation that survive handover.",
  },
  {
    icon: TestTube,
    title: "Hardening",
    description:
      "Performance, security, and failure drills — evidence-backed, not checkbox compliance.",
  },
  {
    icon: Rocket,
    title: "Release",
    description:
      "Controlled go-live with observability, rollback paths, and on-call readiness.",
  },
  {
    icon: LifeBuoy,
    title: "Evolve",
    description:
      "Iteration, tuning, and new capability without eroding the foundation you launched with.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[hsl(222_40%_6.5%)] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[min(720px,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Process
            </p>
            <h2 className="font-display mt-4 text-3xl font-normal leading-tight text-white md:text-[2.25rem]">
              A straight line from intent to production — with room to learn as we go.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-500">
              No black-box phases. You see working software early, and each step
              produces artifacts your own teams can reuse.
            </p>
          </motion.div>

          <div className="relative lg:col-span-8">
            <div
              className="absolute left-[0.65rem] top-2 bottom-2 w-px bg-white/[0.08] md:left-4"
              aria-hidden
            />
            <ol className="relative space-y-10 md:space-y-12">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.li
                    key={step.title}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative pl-12 md:pl-16"
                  >
                    <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[hsl(222_38%_8%)] text-slate-300 md:top-0 md:h-9 md:w-9">
                      <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-xs tabular-nums text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
