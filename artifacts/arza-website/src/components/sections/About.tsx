import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Users, Award, Clock, Globe } from "lucide-react";

const highlights = [
  "Global talent pool of top-tier engineers",
  "Agile methodologies tailored for enterprise scale",
  "Uncompromising focus on security and performance",
  "Long-term strategic partnership approach",
];

const statsGrid = [
  { value: "2018", label: "Founded", icon: <Clock className="w-4 h-4" />, gradient: "from-blue-400 to-cyan-400" },
  { value: "200+", label: "Projects", icon: <Award className="w-4 h-4" />, gradient: "from-violet-400 to-fuchsia-400" },
  { value: "99%", label: "Retention", icon: <Users className="w-4 h-4" />, gradient: "from-emerald-400 to-teal-400" },
  { value: "15+", label: "Countries", icon: <Globe className="w-4 h-4" />, gradient: "from-orange-400 to-rose-400" },
];

export function About() {
  return (
    <section id="about" className="py-28 bg-card/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
              About ARZA
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Building the Future of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                Enterprise Technology
              </span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Since 2018, ARZA IT SOLUTIONS has been the strategic partner for ambitious enterprises and fast-growing startups. We combine Silicon Valley engineering standards with deep industry expertise to build systems that scale, perform, and dominate.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-slate-300 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-colors shadow-lg group"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glow orbs */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/30 rounded-full blur-[50px]" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-violet-600/20 rounded-full blur-[60px]" />

            {/* Main card */}
            <div className="relative glass-card rounded-3xl p-2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-violet-600/5" />

              {/* Grid of stats */}
              <div className="relative z-10 grid grid-cols-2 gap-2 mb-2">
                {statsGrid.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-2 group cursor-default"
                  >
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.gradient} bg-opacity-20 text-white/60 mb-1`}>
                      {stat.icon}
                    </div>
                    <span className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient}`}>
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom banner */}
              <motion.div
                className="relative z-10 glass-card rounded-2xl px-6 py-4 flex items-center justify-between"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-white font-semibold">Currently Accepting Projects</span>
                </div>
                <span className="text-xs text-slate-400 bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 px-2 py-1 rounded-full font-medium">Live</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
