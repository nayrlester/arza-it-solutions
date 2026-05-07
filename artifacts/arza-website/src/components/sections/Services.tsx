import { Code, Monitor, Smartphone, Cloud, Cpu, Shield, PenTool, Lightbulb, Server, Database } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { icon: <Code className="w-7 h-7 text-blue-600" />, title: "Custom Software", description: "Tailored enterprise solutions engineered for scale and performance.", bg: "bg-blue-50", border: "border-blue-100" },
  { icon: <Monitor className="w-7 h-7 text-violet-600" />, title: "Web Development", description: "High-performance web applications with modern architectures.", bg: "bg-violet-50", border: "border-violet-100" },
  { icon: <Smartphone className="w-7 h-7 text-cyan-600" />, title: "Mobile App Dev", description: "Native and cross-platform experiences for iOS and Android.", bg: "bg-cyan-50", border: "border-cyan-100" },
  { icon: <Cloud className="w-7 h-7 text-sky-600" />, title: "Cloud Solutions", description: "Scalable cloud infrastructure and migration services.", bg: "bg-sky-50", border: "border-sky-100" },
  { icon: <Cpu className="w-7 h-7 text-indigo-600" />, title: "AI & Automation", description: "Intelligent systems to automate workflows and drive insights.", bg: "bg-indigo-50", border: "border-indigo-100" },
  { icon: <Shield className="w-7 h-7 text-emerald-600" />, title: "Cybersecurity", description: "Enterprise-grade protection for your digital assets.", bg: "bg-emerald-50", border: "border-emerald-100" },
  { icon: <PenTool className="w-7 h-7 text-pink-600" />, title: "UI/UX Design", description: "Intuitive, premium interfaces that drive user engagement.", bg: "bg-pink-50", border: "border-pink-100" },
  { icon: <Lightbulb className="w-7 h-7 text-amber-600" />, title: "IT Consultancy", description: "Strategic technology planning for business transformation.", bg: "bg-amber-50", border: "border-amber-100" },
  { icon: <Server className="w-7 h-7 text-teal-600" />, title: "DevOps", description: "Streamlined deployment pipelines and infrastructure management.", bg: "bg-teal-50", border: "border-teal-100" },
  { icon: <Database className="w-7 h-7 text-rose-600" />, title: "ERP/CRM Dev", description: "Integrated business management and customer relationship tools.", bg: "bg-rose-50", border: "border-rose-100" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-slate-500 text-lg">Comprehensive technology solutions designed to accelerate your digital transformation and drive measurable business results.</p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="light-card light-card-hover p-6 rounded-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default"
            >
              <div className={`mb-4 p-3 rounded-xl ${service.bg} border ${service.border} inline-block`}>
                {service.icon}
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
