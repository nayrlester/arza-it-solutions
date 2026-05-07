import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

const team = [
  {
    name: "Ahmed Razaq",
    role: "Founder & CEO",
    bio: "20+ years leading technology transformations for Fortune 500 companies across three continents.",
    initial: "AR",
    gradient: "from-blue-500 to-cyan-400",
    ring: "rgba(59,130,246,0.4)",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Fatima Zahra",
    role: "Chief Technology Officer",
    bio: "Former AWS Principal Engineer. Architect of distributed systems serving 100M+ users globally.",
    initial: "FZ",
    gradient: "from-violet-500 to-purple-400",
    ring: "rgba(124,58,237,0.4)",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Khalid Hassan",
    role: "Head of Engineering",
    bio: "Full-stack engineer and team builder. Led engineering at three successful startup exits.",
    initial: "KH",
    gradient: "from-emerald-500 to-teal-400",
    ring: "rgba(16,185,129,0.4)",
    social: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Nadia Benali",
    role: "VP of Product Design",
    bio: "Ex-Google Design Lead. Obsessed with the intersection of enterprise utility and consumer-grade beauty.",
    initial: "NB",
    gradient: "from-rose-500 to-pink-400",
    ring: "rgba(244,63,94,0.4)",
    social: { linkedin: "#", twitter: "#", github: "#" }
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, type: "spring", stiffness: 100 } }
};

export function Team() {
  return (
    <section id="team" className="py-28 bg-card/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            The People
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Leadership{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
              Team
            </span>
          </h2>
          <p className="text-slate-400 text-lg">
            Industry veterans and engineering leaders who've built, shipped, and scaled at the highest level.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative glass-card rounded-2xl p-7 group cursor-default overflow-hidden text-center"
              whileHover={{
                y: -6,
                boxShadow: `0 20px 60px -15px ${member.ring}`,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at top, ${member.ring}, transparent 65%)` }}
              />

              <div className="relative z-10">
                {/* Avatar with animated gradient ring */}
                <div className="relative inline-block mb-5">
                  <motion.div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-black text-2xl shadow-xl`}
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {member.initial}
                  </motion.div>
                  {/* Online indicator */}
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-card" />
                </div>

                <h3 className="text-base font-bold text-white mb-1">{member.name}</h3>
                <p className={`text-xs font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-3`}>
                  {member.role}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{member.bio}</p>

                {/* Social links — always visible, just dimmer until hover */}
                <div className="flex items-center justify-center gap-2">
                  {[
                    { icon: <Linkedin className="w-3.5 h-3.5" />, href: member.social.linkedin },
                    { icon: <Twitter className="w-3.5 h-3.5" />, href: member.social.twitter },
                    { icon: <Github className="w-3.5 h-3.5" />, href: member.social.github },
                  ].map((s, i) => (
                    <motion.a
                      key={i}
                      href={s.href}
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-slate-500 hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all duration-200"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {s.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
