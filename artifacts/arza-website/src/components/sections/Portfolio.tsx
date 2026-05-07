import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Globe, Star } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";

const mobileProjects = [
  {
    title: "BizHub Portal",
    subtitle: "bizHub",
    industry: "Business",
    type: "Mobile App",
    description: "A full-featured business service marketplace that connects customers with trusted local providers. Features promo reels, instant booking, rewards & deals, and a dedicated business promotion platform. Built for iOS and Android.",
    metrics: ["iOS & Android", "100+ Downloads", "Business & Services"],
    gradient: "from-violet-600 to-fuchsia-500",
    bgGlow: "rgba(124,58,237,0.2)",
    appStoreUrl: "https://apps.apple.com/us/app/bizhub-portal/id6749847447",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.bizHub.app",
    isRecent: true,
    rating: "5.0",
    category: "Business"
  }
];

const webProjects = [
  {
    title: "NayrLester Portfolio",
    industry: "Web Dev",
    type: "Website",
    description: "A modern React.js developer portfolio showcasing full-stack projects, technical skills, and professional experience. Clean, minimal design with smooth animations.",
    metrics: ["React.js", "Responsive", "Vercel"],
    gradient: "from-blue-600 to-cyan-500",
    bgGlow: "rgba(37,99,235,0.15)",
    projectUrl: "https://nayrlester-rectjs-portfolio.vercel.app",
    isRecent: true
  },
  {
    title: "ARZA IT Solutions Website",
    industry: "Corporate",
    type: "Website",
    description: "Enterprise-grade corporate website for ARZA IT Solutions featuring services, portfolio, team, and contact sections. Built with React, Vite, Tailwind CSS, and Framer Motion.",
    metrics: ["React + Vite", "Framer Motion", "Enterprise UI"],
    gradient: "from-emerald-500 to-teal-400",
    bgGlow: "rgba(16,185,129,0.15)",
    isRecent: true
  },
  {
    title: "FinFlow Enterprise Platform",
    industry: "Fintech",
    type: "Platform",
    description: "End-to-end financial management platform with real-time analytics, reporting dashboards, and automated workflows.",
    metrics: ["40% ops reduction", "$2M cost saved", "99.99% uptime"],
    gradient: "from-amber-500 to-orange-400",
    bgGlow: "rgba(245,158,11,0.15)"
  },
  {
    title: "MedCore Health Suite",
    industry: "Healthcare",
    type: "Platform",
    description: "HIPAA-compliant telehealth platform with patient management, appointment scheduling, and secure video consultations.",
    metrics: ["3x patient throughput", "ISO 27001 certified", "500K+ users"],
    gradient: "from-rose-500 to-pink-400",
    bgGlow: "rgba(244,63,94,0.15)"
  },
  {
    title: "RetailX Commerce Engine",
    industry: "E-Commerce",
    type: "Platform",
    description: "Headless commerce platform processing 50K+ transactions per day with AI-powered recommendations and inventory management.",
    metrics: ["28% revenue uplift", "50K+ daily orders", "Sub-100ms response"],
    gradient: "from-orange-500 to-rose-500",
    bgGlow: "rgba(249,115,22,0.15)"
  },
  {
    title: "GovTrack Public Portal",
    industry: "Government",
    type: "Portal",
    description: "National digital services portal modernizing citizen interactions for a federal agency with full WCAG 2.1 accessibility.",
    metrics: ["8M+ citizens served", "WCAG 2.1 AA", "99.9% availability"],
    gradient: "from-violet-600 to-purple-500",
    bgGlow: "rgba(124,58,237,0.15)"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
            A glimpse into the enterprise systems, platforms, and mobile apps we've built — from concept to production.
          </p>
        </motion.div>

        {/* Recent Mobile Apps — Featured */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Smartphone className="w-5 h-5 text-violet-400" />
            <h3 className="text-lg font-bold text-white">Recent Mobile Apps</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 font-semibold">Latest</span>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {mobileProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card rounded-2xl overflow-hidden group transition-all duration-300 relative"
                style={{ borderColor: "rgba(124,58,237,0.25)" }}
              >
                {/* Recent badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg">
                    <Star className="w-3 h-3 fill-white" /> Recent Project
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-0">
                  {/* Visual side */}
                  <div
                    className="h-56 md:h-auto relative overflow-hidden min-h-[220px]"
                    style={{ background: `radial-gradient(ellipse at center, ${project.bgGlow} 0%, transparent 70%)` }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-15 group-hover:opacity-25 transition-opacity duration-500`} />

                    {/* App icon representation */}
                    <div className="absolute inset-0 flex items-center justify-center gap-6">
                      <div className="flex flex-col items-center gap-2">
                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-2xl`}>
                          <span className="text-white font-black text-3xl">b</span>
                        </div>
                        <span className="text-white/60 text-xs font-medium">BizHub</span>
                      </div>
                      <div className="flex flex-col gap-3">
                        <div className="glass-card rounded-xl px-3 py-2 flex items-center gap-2 backdrop-blur-md">
                          <SiAppstore className="text-blue-400 text-base flex-shrink-0" />
                          <span className="text-xs text-white font-medium">App Store</span>
                        </div>
                        <div className="glass-card rounded-xl px-3 py-2 flex items-center gap-2 backdrop-blur-md">
                          <SiGoogleplay className="text-green-400 text-base flex-shrink-0" />
                          <span className="text-xs text-white font-medium">Google Play</span>
                        </div>
                        <div className="glass-card rounded-xl px-3 py-2 text-center">
                          <div className="text-amber-400 text-xs font-bold flex items-center justify-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400" /> {project.rating} Rating
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-4 left-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white`}>
                        {project.type}
                      </span>
                    </div>
                  </div>

                  {/* Info side */}
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-violet-400 font-semibold uppercase tracking-wider">{project.industry} App</span>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-1">{project.title}</h3>
                    <p className="text-slate-500 text-sm mb-3 font-medium">
                      Also available as: <span className="text-slate-300">"{project.subtitle}"</span> on Google Play
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.metrics.map((metric, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
                          {metric}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-appstore-bizhub"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg"
                      >
                        <SiAppstore className="text-base" />
                        App Store
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a
                        href={project.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-playstore-bizhub"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg"
                      >
                        <SiGoogleplay className="text-base" />
                        Google Play
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Web & Enterprise Projects */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Web & Enterprise Projects</h3>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {webProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 cursor-pointer relative"
              >
                {project.isRecent && (
                  <div className="absolute top-4 right-4 z-20">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/30 border border-primary/40 text-blue-300">New</span>
                  </div>
                )}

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
                  {"projectUrl" in project && project.projectUrl && (
                    <a
                      href={(project as { projectUrl: string }).projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </div>
                    </a>
                  )}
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
      </div>
    </section>
  );
}
