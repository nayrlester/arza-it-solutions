import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github, Youtube, CheckCircle } from "lucide-react";

const services = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "AI & Automation",
  "Cybersecurity",
  "UI/UX Design",
  "IT Consultancy",
  "DevOps & Infrastructure",
  "ERP/CRM Development"
];

const contactDetails = [
  { icon: <Mail className="w-4 h-4" />, label: "Email", value: "hello@arzaitsolutions.com", gradient: "from-blue-400 to-cyan-400" },
  { icon: <Phone className="w-4 h-4" />, label: "Phone", value: "+1 (555) 000-ARZA", gradient: "from-violet-400 to-purple-400" },
  { icon: <MapPin className="w-4 h-4" />, label: "Office", value: "Innovation Tower, Tech District, Dubai, UAE", gradient: "from-emerald-400 to-teal-400" },
];

const socials = [
  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
  { icon: <Github className="w-4 h-4" />, label: "GitHub" },
  { icon: <Youtube className="w-4 h-4" />, label: "YouTube" },
];

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 bg-card/30 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-violet-600/12 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
              Together
            </span>
          </h2>
          <p className="text-slate-400 text-lg">
            Tell us about your project and we'll respond within 24 hours with a tailored proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">

          {/* Left side info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-4">
              {contactDetails.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 glass-card p-4 rounded-2xl group hover:-translate-y-0.5 transition-transform duration-200 cursor-default"
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">{item.label}</div>
                    <div className="text-slate-200 font-medium text-sm">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Follow Us</p>
              <div className="flex gap-2.5">
                {socials.map((item, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    aria-label={item.label}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all duration-200"
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <motion.div
              className="glass-card rounded-2xl p-5 relative overflow-hidden"
              whileHover={{ scale: 1.01 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-2">
                  <motion.span
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2.5 h-2.5 rounded-full bg-emerald-400 block"
                  />
                  <span className="text-emerald-400 font-semibold text-sm">Currently accepting projects</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Limited capacity for new enterprise engagements this quarter. Reach out now to secure your spot.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5 relative overflow-hidden">
              {/* Top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider" htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    data-testid="input-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary/60 focus:bg-primary/5 focus:ring-2 focus:ring-primary/10 transition-all duration-200 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    data-testid="input-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary/60 focus:bg-primary/5 focus:ring-2 focus:ring-primary/10 transition-all duration-200 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider" htmlFor="contact-service">Service Interested In</label>
                <select
                  id="contact-service"
                  data-testid="select-service"
                  value={formState.service}
                  onChange={(e) => setFormState(s => ({ ...s, service: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200 text-sm appearance-none"
                  style={{ colorScheme: "dark" }}
                >
                  <option value="" className="bg-card text-slate-400">Select a service...</option>
                  {services.map((s, i) => (
                    <option key={i} value={s} className="bg-card text-white">{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider" htmlFor="contact-message">Project Details</label>
                <textarea
                  id="contact-message"
                  data-testid="textarea-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary/60 focus:bg-primary/5 focus:ring-2 focus:ring-primary/10 transition-all duration-200 text-sm resize-none"
                />
              </div>

              <motion.button
                type="submit"
                data-testid="button-submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-13 py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_25px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]"
                style={{ background: submitted ? "linear-gradient(135deg, #10b981, #059669)" : "linear-gradient(135deg, #2563eb, #7c3aed)" }}
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message Sent — We'll be in touch!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
