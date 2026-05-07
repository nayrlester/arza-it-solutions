import { motion } from "framer-motion";
import { Zap, Layers, Headphones, Lock, Award, GitBranch } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Velocity without recklessness",
    description:
      "Short cycles and frequent releases — with tests, observability, and rollback paths that make speed sustainable.",
  },
  {
    icon: Layers,
    title: "Architecture you can evolve",
    description:
      "We design boundaries and interfaces so you are not trapped in the first version when the business changes.",
  },
  {
    icon: Headphones,
    title: "Engineers on the line",
    description:
      "You work with the people doing the work — clear escalation, no bait-and-switch account layer.",
  },
  {
    icon: Lock,
    title: "Security as a habit",
    description:
      "Threat modeling, dependency hygiene, and access patterns that stand up when someone actually reviews them.",
  },
  {
    icon: Award,
    title: "Enterprise-grade bar",
    description:
      "Performance budgets, SLOs, and documentation that help your internal teams adopt what we ship.",
  },
  {
    icon: GitBranch,
    title: "Transparent execution",
    description:
      "Demos you can invite your leadership to — progress measured in working software, not vanity metrics.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#e8eaef] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,hsl(199_35%_92%/0.4)_50%,transparent_100%)]" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mb-14 max-w-2xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Why teams stay
          </p>
          <h2 className="font-display mt-4 text-3xl font-normal leading-tight tracking-tight text-slate-900 md:text-[2.35rem]">
            The difference is how we behave when the roadmap compresses and the stakes go up.
          </h2>
        </motion.div>

        <div className="space-y-0 divide-y divide-slate-200/90">
          {features.map((f, index) => {
            const Icon = f.icon;
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid gap-6 py-10 md:grid-cols-12 md:items-center md:gap-10 md:py-12"
              >
                <div
                  className={`flex items-start gap-4 md:col-span-5 ${reverse ? "md:order-2 md:justify-end" : ""}`}
                >
                  <span className="font-display text-3xl tabular-nums text-slate-300 md:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </div>
                <div className={`md:col-span-7 ${reverse ? "md:order-1" : ""}`}>
                  <h3 className="text-lg font-semibold text-slate-900 md:text-xl">
                    {f.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
                    {f.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
