import { motion } from "framer-motion";
import { Search, Map, Paintbrush, Code2, TestTube, Rocket, LifeBuoy } from "lucide-react";

const steps = [
  {
    icon: <Search className="w-6 h-6" />,
    number: "01",
    title: "Discovery",
    description: "Deep-dive into your business goals, technical constraints, and competitive landscape to define what success looks like.",
    color: "from-blue-400 to-cyan-400"
  },
  {
    icon: <Map className="w-6 h-6" />,
    number: "02",
    title: "Planning",
    description: "Architecture blueprints, project roadmaps, and resource allocation — everything mapped before a single line of code.",
    color: "from-violet-400 to-purple-400"
  },
  {
    icon: <Paintbrush className="w-6 h-6" />,
    number: "03",
    title: "Design",
    description: "UX research, wireframes, and high-fidelity prototypes validated with real users before engineering begins.",
    color: "from-pink-400 to-rose-400"
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    number: "04",
    title: "Development",
    description: "Agile sprints with weekly demos. Clean code, thorough documentation, full test coverage on every module.",
    color: "from-amber-400 to-orange-400"
  },
  {
    icon: <TestTube className="w-6 h-6" />,
    number: "05",
    title: "Testing",
    description: "Automated test suites, security audits, performance benchmarks, and UAT before any production deployment.",
    color: "from-emerald-400 to-teal-400"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    number: "06",
    title: "Deployment",
    description: "Zero-downtime deployments with full observability. CI/CD pipelines, rollback protocols, and live monitoring.",
    color: "from-blue-400 to-indigo-400"
  },
  {
    icon: <LifeBuoy className="w-6 h-6" />,
    number: "07",
    title: "Support",
    description: "Ongoing optimization, feature evolution, and 24/7 incident response. We're with you after the launch.",
    color: "from-cyan-400 to-sky-400"
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMEg0MFY0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">How We Work</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Process</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A rigorous, transparent methodology refined over hundreds of enterprise projects. No surprises — just results.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="glass-card p-6 rounded-2xl group hover:-translate-y-2 transition-all duration-300 h-full text-center lg:text-left">
                  <div className="flex flex-col items-center lg:items-start gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg relative z-10`}>
                      {step.icon}
                    </div>
                    <span className={`text-xs font-black tracking-widest bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
