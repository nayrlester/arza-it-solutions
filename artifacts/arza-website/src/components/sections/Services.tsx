import { Code, Monitor, Smartphone, Cloud, Cpu, Shield, PenTool, Lightbulb, Server, Database } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "Custom Software",
    description: "Tailored enterprise solutions engineered for scale and long-term performance.",
    gradient: "from-blue-500 to-cyan-400",
    glow: "rgba(59,130,246,0.25)",
    accent: "border-blue-500/30",
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "Web Development",
    description: "High-performance web applications with modern, scalable architectures.",
    gradient: "from-violet-500 to-purple-400",
    glow: "rgba(124,58,237,0.25)",
    accent: "border-violet-500/30",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile App Dev",
    description: "Native and cross-platform experiences for iOS and Android.",
    gradient: "from-cyan-500 to-sky-400",
    glow: "rgba(6,182,212,0.25)",
    accent: "border-cyan-500/30",
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure, migrations, and managed services.",
    gradient: "from-sky-500 to-blue-400",
    glow: "rgba(14,165,233,0.25)",
    accent: "border-sky-500/30",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI & Automation",
    description: "Intelligent systems that automate workflows and surface actionable insights.",
    gradient: "from-indigo-500 to-violet-400",
    glow: "rgba(99,102,241,0.25)",
    accent: "border-indigo-500/30",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Cybersecurity",
    description: "Enterprise-grade protection for your infrastructure, data, and identities.",
    gradient: "from-emerald-500 to-teal-400",
    glow: "rgba(16,185,129,0.25)",
    accent: "border-emerald-500/30",
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "UI/UX Design",
    description: "Intuitive, premium interfaces that convert visitors into customers.",
    gradient: "from-pink-500 to-rose-400",
    glow: "rgba(236,72,153,0.25)",
    accent: "border-pink-500/30",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "IT Consultancy",
    description: "Strategic technology roadmaps that align with your business transformation goals.",
    gradient: "from-amber-500 to-yellow-400",
    glow: "rgba(245,158,11,0.25)",
    accent: "border-amber-500/30",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "DevOps",
    description: "Streamlined CI/CD pipelines, IaC, and infrastructure-as-code practices.",
    gradient: "from-teal-500 to-emerald-400",
    glow: "rgba(20,184,166,0.25)",
    accent: "border-teal-500/30",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "ERP/CRM Dev",
    description: "Integrated business management and customer relationship platforms.",
    gradient: "from-rose-500 to-pink-400",
    glow: "rgba(244,63,94,0.25)",
    accent: "border-rose-500/30",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Services() {
  return (
    <section id="services" className="py-28 bg-white relative overflow-hidden">
      {/* Subtle radial fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.06),transparent)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 text-blue-600 font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">
              Services
            </span>
          </h2>
          <p className="text-slate-500 text-lg">
            Comprehensive technology solutions engineered to accelerate your digital transformation and deliver measurable business results.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative group rounded-2xl p-6 cursor-default overflow-hidden border transition-all duration-300 hover:-translate-y-2 bg-white ${service.accent}`}
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              whileHover={{ boxShadow: `0 12px 40px -8px ${service.glow}, 0 4px 16px -4px rgba(0,0,0,0.08)` }}
            >
              {/* Hover gradient background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top left, ${service.glow}, transparent 70%)` }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-4 shadow-sm`}
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                >
                  {service.icon}
                </motion.div>

                <h3 className="text-sm font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
