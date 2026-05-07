import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

const team = [
  {
    name: "Ahmed Razaq",
    role: "Founder & CEO",
    bio: "20+ years leading technology transformations for Fortune 500 companies across three continents.",
    initial: "AR",
    gradient: "from-blue-500 to-cyan-400",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Fatima Zahra",
    role: "Chief Technology Officer",
    bio: "Former AWS Principal Engineer. Architect of distributed systems serving 100M+ users globally.",
    initial: "FZ",
    gradient: "from-violet-500 to-purple-400",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Khalid Hassan",
    role: "Head of Engineering",
    bio: "Full-stack engineer and team builder. Led engineering at three successful startup exits.",
    initial: "KH",
    gradient: "from-emerald-500 to-teal-400",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Nadia Benali",
    role: "VP of Product Design",
    bio: "Ex-Google Design Lead. Obsessed with the intersection of enterprise utility and consumer-grade beauty.",
    initial: "NB",
    gradient: "from-rose-500 to-pink-400",
    social: { linkedin: "#", twitter: "#", github: "#" }
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Team() {
  return (
    <section id="team" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">The People</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Leadership <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Team</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Industry veterans and engineering leaders who've built, shipped, and scaled at the highest level.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 group hover:-translate-y-2 transition-all duration-300 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

              <div className="relative z-10">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-black text-2xl mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {member.initial}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-3`}>
                  {member.role}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{member.bio}</p>
                <div className="flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href={member.social.linkedin} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href={member.social.twitter} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href={member.social.github} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
