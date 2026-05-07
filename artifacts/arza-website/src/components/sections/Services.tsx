import { Code, Monitor, Smartphone, Cloud, Cpu, Shield, PenTool, Lightbulb, Server, Database } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Code className="w-8 h-8 text-blue-400" />,
    title: "Custom Software",
    description: "Tailored enterprise solutions engineered for scale and performance."
  },
  {
    icon: <Monitor className="w-8 h-8 text-violet-400" />,
    title: "Web Development",
    description: "High-performance web applications with modern architectures."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-cyan-400" />,
    title: "Mobile App Dev",
    description: "Native and cross-platform experiences for iOS and Android."
  },
  {
    icon: <Cloud className="w-8 h-8 text-blue-400" />,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services."
  },
  {
    icon: <Cpu className="w-8 h-8 text-violet-400" />,
    title: "AI & Automation",
    description: "Intelligent systems to automate workflows and drive insights."
  },
  {
    icon: <Shield className="w-8 h-8 text-cyan-400" />,
    title: "Cybersecurity",
    description: "Enterprise-grade protection for your digital assets."
  },
  {
    icon: <PenTool className="w-8 h-8 text-blue-400" />,
    title: "UI/UX Design",
    description: "Intuitive, premium interfaces that drive user engagement."
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-violet-400" />,
    title: "IT Consultancy",
    description: "Strategic technology planning for business transformation."
  },
  {
    icon: <Server className="w-8 h-8 text-cyan-400" />,
    title: "DevOps",
    description: "Streamlined deployment pipelines and infrastructure management."
  },
  {
    icon: <Database className="w-8 h-8 text-blue-400" />,
    title: "ERP/CRM Dev",
    description: "Integrated business management and customer relationship tools."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-slate-400 text-lg">Comprehensive technology solutions designed to accelerate your digital transformation and drive measurable business results.</p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6 rounded-xl hover:-translate-y-2 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="mb-4 p-3 rounded-lg bg-white/5 inline-block group-hover:bg-primary/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
