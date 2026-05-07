import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Globe, Star } from "lucide-react";
import { SiAppstore, SiGoogleplay, SiPhp, SiBootstrap, SiReact, SiMongodb, SiStripe, SiGraphql, SiNodedotjs, SiPostgresql, SiMysql, SiAngular, SiRubyonrails, SiHtml5, SiCss, SiTypescript } from "react-icons/si";

const techIconMap: Record<string, React.ReactNode> = {
  "PHP": <SiPhp className="text-indigo-400" />,
  "Bootstrap": <SiBootstrap className="text-violet-400" />,
  "HTML5": <SiHtml5 className="text-orange-400" />,
  "CSS3": <SiCss className="text-blue-400" />,
  "React.js": <SiReact className="text-cyan-400" />,
  "MongoDB": <SiMongodb className="text-green-400" />,
  "Stripe": <SiStripe className="text-blue-500" />,
  "GraphQL": <SiGraphql className="text-pink-400" />,
  "Node.js": <SiNodedotjs className="text-green-500" />,
  "Adonis.js": <SiNodedotjs className="text-teal-400" />,
  "PostgreSQL": <SiPostgresql className="text-sky-400" />,
  "ROR": <SiRubyonrails className="text-red-500" />,
  "MySql": <SiMysql className="text-orange-500" />,
  "Angular.js": <SiAngular className="text-red-400" />,
  "TypeScript": <SiTypescript className="text-blue-400" />,
};

// Workaround: SiAdonis does not exist in react-icons, mapped to SiNodedotjs above

const portfolioProjects = [
  {
    title: "HSN Service",
    description: "A web application built with PHP and Bootstrap.",
    tech: ["PHP", "Bootstrap", "HTML5", "CSS3"],
    gradient: "from-indigo-600 to-blue-500",
    bgGlow: "rgba(99,102,241,0.18)",
    initial: "HSN",
    bgColor: "#111827",
  },
  {
    title: "Hello-Coach",
    description: "A coaching platform promise to deliver quality coaching.",
    tech: ["React.js", "MongoDB", "Stripe", "GraphQL", "Node.js"],
    gradient: "from-cyan-500 to-teal-400",
    bgGlow: "rgba(6,182,212,0.18)",
    initial: "HC",
    bgColor: "#0891b2",
  },
  {
    title: "Frethan Ecommerce",
    description: "An e-commerce platform with advanced direct chat to supplier.",
    tech: ["Adonis.js", "Node.js", "PostgreSQL", "React.js"],
    gradient: "from-amber-500 to-yellow-400",
    bgGlow: "rgba(245,158,11,0.18)",
    initial: "FE",
    bgColor: "#1e293b",
  },
  {
    title: "Burmart Ecommerce",
    description: "An e-commerce platform with advanced filtering and search capabilities.",
    tech: ["ROR", "HTML5", "CSS3", "MySql"],
    gradient: "from-red-500 to-orange-400",
    bgGlow: "rgba(239,68,68,0.18)",
    initial: "BM",
    bgColor: "#1f1f1f",
  },
  {
    title: "TRAQS PH",
    description: "A modern web application built with Angular.js, TypeScript and Node.js.",
    tech: ["Angular.js", "HTML5", "CSS3", "MySql", "Node.js"],
    gradient: "from-rose-500 to-red-400",
    bgGlow: "rgba(244,63,94,0.18)",
    initial: "TQ",
    bgColor: "#0f172a",
  },
  {
    title: "Cushyfy",
    description: "A modern web application built with Angular.js, TypeScript and Node.js.",
    tech: ["Angular.js", "HTML5", "CSS3", "MySql", "Node.js"],
    gradient: "from-emerald-500 to-green-400",
    bgGlow: "rgba(16,185,129,0.18)",
    initial: "CY",
    bgColor: "#f0f4f8",
  },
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
            From mobile apps to enterprise platforms — a look at what we've shipped for clients and as our own products.
          </p>
        </motion.div>

        {/* Recent Mobile Apps — Featured */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Smartphone className="w-5 h-5 text-violet-400" />
            <h3 className="text-lg font-bold text-white">Recent Mobile Apps</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 font-semibold">Latest</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl overflow-hidden group transition-all duration-300 relative"
            style={{ borderColor: "rgba(124,58,237,0.25)" }}
          >
            <div className="absolute top-4 right-4 z-20">
              <span className="flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg">
                <Star className="w-3 h-3 fill-white" /> Recent Project
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-0">
              {/* Visual side */}
              <div
                className="h-56 md:h-auto relative overflow-hidden min-h-[220px]"
                style={{ background: "radial-gradient(ellipse at center, rgba(124,58,237,0.2) 0%, transparent 70%)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-fuchsia-500 opacity-15 group-hover:opacity-25 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-2xl">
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
                        <Star className="w-3 h-3 fill-amber-400" /> 5.0 Rating
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white">
                    Mobile App
                  </span>
                </div>
              </div>

              {/* Info side */}
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-violet-400 font-semibold uppercase tracking-wider">Business App</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-1">BizHub Portal</h3>
                <p className="text-slate-500 text-sm mb-3 font-medium">
                  Also available as: <span className="text-slate-300">"bizHub"</span> on Google Play
                </p>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  A full-featured business service marketplace that connects customers with trusted local providers. Features promo reels, instant booking, rewards & deals, and a dedicated business promotion platform. Built for iOS and Android.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {["iOS & Android", "100+ Downloads", "Business & Services"].map((m, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">{m}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/us/app/bizhub-portal/id6749847447"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg"
                  >
                    <SiAppstore className="text-base" />
                    App Store
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.bizHub.app"
                    target="_blank"
                    rel="noopener noreferrer"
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
        </div>

        {/* Web Projects */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Web Projects</h3>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div
                  className="h-44 relative overflow-hidden flex items-center justify-center"
                  style={{ background: `radial-gradient(ellipse at center, ${project.bgGlow} 0%, transparent 70%)` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

                  {/* Project logo placeholder with initials */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-xl z-10`}>
                    <span className="text-white font-black text-xl tracking-tight">{project.initial}</span>
                  </div>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.description}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium"
                      >
                        {techIconMap[tech] && <span className="text-sm">{techIconMap[tech]}</span>}
                        {tech}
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
