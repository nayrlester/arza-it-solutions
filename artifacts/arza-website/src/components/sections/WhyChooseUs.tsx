import { motion } from "framer-motion";
import { Zap, Layers, Headphones, Lock, Award, GitBranch } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Fast Delivery",
    description: "Rapid delivery cycles without sacrificing code quality. We ship production-ready systems in record time.",
    color: "from-yellow-400 to-orange-400",
    iconBg: "bg-amber-50",
    iconBorder: "border-amber-100",
    iconColor: "text-amber-500"
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Scalable Architecture",
    description: "Systems built to grow with your business. From startup MVP to enterprise scale — our architecture handles it.",
    color: "from-blue-400 to-cyan-400",
    iconBg: "bg-blue-50",
    iconBorder: "border-blue-100",
    iconColor: "text-blue-600"
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "Dedicated Support",
    description: "Round-the-clock support from engineers who built your system. No ticket queues — direct access.",
    color: "from-violet-400 to-purple-400",
    iconBg: "bg-violet-50",
    iconBorder: "border-violet-100",
    iconColor: "text-violet-600"
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Secure by Design",
    description: "Security isn't an afterthought. Every line of code is written with enterprise-grade protection in mind.",
    color: "from-emerald-400 to-teal-400",
    iconBg: "bg-emerald-50",
    iconBorder: "border-emerald-100",
    iconColor: "text-emerald-600"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Enterprise-Grade Solutions",
    description: "Delivering at the standards Fortune 500 companies expect — reliability, compliance, and peak performance.",
    color: "from-rose-400 to-pink-400",
    iconBg: "bg-rose-50",
    iconBorder: "border-rose-100",
    iconColor: "text-rose-500"
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Agile Development",
    description: "Iterative, transparent, and collaborative. You see progress every sprint — no black box development.",
    color: "from-amber-400 to-yellow-400",
    iconBg: "bg-orange-50",
    iconBorder: "border-orange-100",
    iconColor: "text-orange-500"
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

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Why Partner With Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            The ARZA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">Difference</span>
          </h2>
          <p className="text-slate-500 text-lg">
            Not just a vendor — a strategic technology partner. Here's what sets us apart from every other IT company you've worked with.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="light-card light-card-hover p-8 rounded-2xl group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"
                style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}
              />
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.iconBg} border ${feature.iconBorder} mb-6`}>
                <span className={feature.iconColor}>{feature.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
