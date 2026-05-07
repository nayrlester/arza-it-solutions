import { motion } from "framer-motion";
import { SiReact, SiNextdotjs, SiNodedotjs, SiLaravel, SiDocker, SiKubernetes, SiPostgresql, SiMongodb, SiFirebase, SiTypescript, SiPython, SiTailwindcss, SiGraphql, SiTerraform } from "react-icons/si";

const technologies = [
  { icon: <SiReact />, name: "React", color: "#61dafb" },
  { icon: <SiNextdotjs />, name: "Next.js", color: "#e2e8f0" },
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
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.7, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, type: "spring", stiffness: 200 } }
};

export function TechStack() {
  return (
    <section id="technologies" className="py-28 bg-card/30 relative overflow-hidden">
      {/* Glow at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-72 bg-primary/8 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/8 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            Our Toolkit
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technology{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
              Stack
            </span>
          </h2>
          <p className="text-slate-400 text-lg">
            Best-in-class technologies selected for performance, scalability, and long-term maintainability — not hype.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative glass-card flex flex-col items-center justify-center gap-3 p-5 rounded-2xl group cursor-default overflow-hidden"
              whileHover={{
                scale: 1.06,
                y: -4,
                boxShadow: `0 0 30px ${tech.color}30`,
                borderColor: `${tech.color}40`,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Hover glow background */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `radial-gradient(ellipse at center, ${tech.color}12, transparent 70%)` }}
              />

              <motion.span
                className="text-4xl relative z-10"
                style={{
                  color: tech.color,
                  filter: `drop-shadow(0 0 0px ${tech.color}00)`
                }}
                whileHover={{
                  filter: `drop-shadow(0 0 12px ${tech.color}90)`,
                  scale: 1.15,
                }}
                transition={{ duration: 0.2 }}
              >
                {tech.icon}
              </motion.span>

              <span className="text-xs font-semibold text-slate-400 group-hover:text-white transition-colors duration-200 relative z-10">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-center text-slate-500 text-sm mt-10 flex items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="w-8 h-px bg-white/10 block" />
          And many more — we select the right tool for each challenge, not the fashionable one.
          <span className="w-8 h-px bg-white/10 block" />
        </motion.p>
      </div>
    </section>
  );
}
