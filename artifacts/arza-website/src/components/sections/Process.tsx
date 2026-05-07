import { motion } from "framer-motion";
import { Search, Map, Paintbrush, Code2, TestTube, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  { icon: <Search className="w-5 h-5" />, number: "01", title: "Discovery", description: "Deep-dive into your business goals, technical constraints, and landscape to define success.", color: "from-blue-400 to-cyan-400", glow: "rgba(59,130,246,0.3)" },
  { icon: <Map className="w-5 h-5" />, number: "02", title: "Planning", description: "Architecture blueprints, roadmaps, and resource allocation — mapped before code.", color: "from-violet-400 to-purple-400", glow: "rgba(124,58,237,0.3)" },
  { icon: <Paintbrush className="w-5 h-5" />, number: "03", title: "Design", description: "UX research, wireframes, and high-fidelity prototypes validated with real users.", color: "from-pink-400 to-rose-400", glow: "rgba(236,72,153,0.3)" },
  { icon: <Code2 className="w-5 h-5" />, number: "04", title: "Development", description: "Agile sprints with weekly demos. Clean code, thorough docs, full test coverage.", color: "from-amber-400 to-orange-400", glow: "rgba(245,158,11,0.3)" },
  { icon: <TestTube className="w-5 h-5" />, number: "05", title: "Testing", description: "Automated suites, security audits, performance benchmarks, and UAT.", color: "from-emerald-400 to-teal-400", glow: "rgba(16,185,129,0.3)" },
  { icon: <Rocket className="w-5 h-5" />, number: "06", title: "Deployment", description: "Zero-downtime deployments with full observability and rollback protocols.", color: "from-blue-400 to-indigo-400", glow: "rgba(99,102,241,0.3)" },
  { icon: <LifeBuoy className="w-5 h-5" />, number: "07", title: "Support", description: "Ongoing optimization, feature evolution, and 24/7 incident response post-launch.", color: "from-cyan-400 to-sky-400", glow: "rgba(6,182,212,0.3)" },
];

export function Process() {
  return (
    <section id="process" className="py-28 bg-card/30 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMEg0MFY0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            How We Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Process</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A rigorous, transparent methodology refined over hundreds of enterprise projects. No surprises — just results.
          </p>
        </motion.div>

        {/* Timeline connector on desktop */}
        <div className="relative">
          <div className="hidden lg:block absolute top-[38px] left-[7%] right-[7%] h-px">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400/60 via-violet-400/60 to-cyan-400/60"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-5">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                viewport={{ once: true }}
                className="relative"
              >
                <motion.div
                  className="glass-card p-5 rounded-2xl group hover:-translate-y-3 transition-all duration-300 h-full text-center lg:text-left relative overflow-hidden cursor-default"
                  whileHover={{
                    boxShadow: `0 0 30px ${step.glow}`,
                    borderColor: "rgba(255,255,255,0.15)"
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at top, ${step.glow}, transparent 70%)` }}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-col items-center lg:items-start gap-2 mb-4">
                      <motion.div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}
                        whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                      >
                        {step.icon}
                      </motion.div>
                      <span className={`text-xs font-black tracking-widest bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
