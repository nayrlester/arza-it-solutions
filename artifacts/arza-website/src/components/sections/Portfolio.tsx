import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "FinFlow Enterprise Platform",
    industry: "Fintech",
    description: "End-to-end financial management platform for a leading investment bank with real-time analytics.",
    metrics: ["40% ops reduction", "$2M cost saved", "99.99% uptime"],
    gradient: "from-blue-600 to-cyan-500",
    bgGlow: "rgba(37,99,235,0.15)"
  },
  {
    title: "MedCore Health Suite",
    industry: "Healthcare",
    description: "HIPAA-compliant telehealth platform serving 500K+ patients across 12 hospital networks.",
    metrics: ["3x patient throughput", "ISO 27001 certified", "500K+ users"],
    gradient: "from-emerald-500 to-teal-400",
    bgGlow: "rgba(16,185,129,0.15)"
  },
  {
    title: "GovTrack Public Portal",
    industry: "Government",
    description: "National digital services portal modernizing citizen interactions for a federal agency.",
    metrics: ["8M+ citizens served", "WCAG 2.1 AA", "99.9% availability"],
    gradient: "from-violet-600 to-purple-500",
    bgGlow: "rgba(124,58,237,0.15)"
  },
  {
    title: "RetailX Commerce Engine",
    industry: "E-Commerce",
    description: "Headless commerce platform processing 50K+ transactions per day with AI-powered recommendations.",
    metrics: ["28% revenue uplift", "50K+ daily orders", "Sub-100ms response"],
    gradient: "from-orange-500 to-rose-500",
    bgGlow: "rgba(249,115,22,0.15)"
  },
  {
    title: "LogiChain SCM Platform",
    industry: "Logistics",
    description: "Real-time supply chain intelligence platform tracking 1M+ shipments globally.",
    metrics: ["1M+ shipments", "32% on-time improvement", "15 countries"],
    gradient: "from-amber-500 to-yellow-400",
    bgGlow: "rgba(245,158,11,0.15)"
  },
  {
    title: "EduPulse Learning OS",
    industry: "EdTech",
    description: "AI-powered adaptive learning platform deployed across 200 universities worldwide.",
    metrics: ["200 universities", "2M+ learners", "43% completion rate up"],
    gradient: "from-pink-500 to-rose-400",
    bgGlow: "rgba(236,72,153,0.15)"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[600px] h-64 bg-violet-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A glimpse into the enterprise systems, platforms, and products we've built for clients across the globe.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div
                className="h-40 relative overflow-hidden"
                style={{ background: `radial-gradient(ellipse at center, ${project.bgGlow} 0%, transparent 70%)` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-20 blur-xl`} />
                  <div className={`absolute w-10 h-10 rounded-xl bg-gradient-to-br ${project.gradient} opacity-60`} />
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white`}>
                    {project.industry}
                  </span>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((metric, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
