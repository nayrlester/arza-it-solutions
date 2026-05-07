import { motion } from "framer-motion";
import { SiReact, SiNextdotjs, SiNodedotjs, SiLaravel, SiDocker, SiKubernetes, SiPostgresql, SiMongodb, SiFirebase, SiTypescript, SiPython, SiTailwindcss, SiGraphql, SiTerraform } from "react-icons/si";

const technologies = [
  { icon: <SiReact />, name: "React", color: "#61dafb" },
  { icon: <SiNextdotjs />, name: "Next.js", color: "#ffffff" },
  { icon: <SiNodedotjs />, name: "Node.js", color: "#68a063" },
  { icon: <SiTypescript />, name: "TypeScript", color: "#3178c6" },
  { icon: <SiLaravel />, name: "Laravel", color: "#ff2d20" },
  { icon: <SiPython />, name: "Python", color: "#3776ab" },
  { icon: <SiTerraform />, name: "Terraform", color: "#7b42bc" },
  { icon: <SiDocker />, name: "Docker", color: "#2496ed" },
  { icon: <SiKubernetes />, name: "Kubernetes", color: "#326ce5" },
  { icon: <SiPostgresql />, name: "PostgreSQL", color: "#336791" },
  { icon: <SiMongodb />, name: "MongoDB", color: "#47a248" },
  { icon: <SiFirebase />, name: "Firebase", color: "#ffca28" },
  { icon: <SiTailwindcss />, name: "Tailwind", color: "#06b6d4" },
  { icon: <SiGraphql />, name: "GraphQL", color: "#e10098" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
};

export function TechStack() {
  return (
    <section id="technologies" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-primary/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">Our Toolkit</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technology <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Stack</span>
          </h2>
          <p className="text-slate-400 text-lg">
            We work with best-in-class technologies — chosen for performance, scalability, and long-term maintainability.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card flex flex-col items-center justify-center gap-3 p-5 rounded-2xl group hover:-translate-y-2 hover:border-white/20 transition-all duration-300 cursor-default"
              whileHover={{ scale: 1.05 }}
            >
              <span
                className="text-4xl transition-all duration-300 group-hover:scale-110"
                style={{ color: tech.color, filter: `drop-shadow(0 0 8px ${tech.color}60)` }}
              >
                {tech.icon}
              </span>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-center text-slate-500 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          And many more — we select the right tool for each challenge, not the fashionable one.
        </motion.p>
      </div>
    </section>
  );
}
