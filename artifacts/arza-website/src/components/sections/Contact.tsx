import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";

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

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-card/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/15 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-violet-600/15 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Together</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Tell us about your project and we'll respond within 24 hours with a tailored proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@arzaitsolutions.com", color: "from-blue-400 to-cyan-400" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+1 (555) 000-ARZA", color: "from-violet-400 to-purple-400" },
                  { icon: <MapPin className="w-5 h-5" />, label: "Office", value: "Innovation Tower, Tech District, Dubai, UAE", color: "from-emerald-400 to-teal-400" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">{item.label}</div>
                      <div className="text-slate-200 font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                  { icon: <Github className="w-4 h-4" />, label: "GitHub" },
                  { icon: <Youtube className="w-4 h-4" />, label: "YouTube" }
                ].map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={item.label}
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 transition-all duration-200"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-semibold text-sm">Currently accepting projects</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                We have limited capacity for new enterprise engagements this quarter. Reach out now to secure your spot.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300" htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    data-testid="input-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-300" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    data-testid="input-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300" htmlFor="contact-service">Service Interested In</label>
                <select
                  id="contact-service"
                  data-testid="select-service"
                  value={formState.service}
                  onChange={(e) => setFormState(s => ({ ...s, service: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 transition-all text-sm appearance-none"
                  style={{ colorScheme: "dark" }}
                >
                  <option value="" className="bg-card text-slate-300">Select a service...</option>
                  {services.map((s, i) => (
                    <option key={i} value={s} className="bg-card text-white">{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300" htmlFor="contact-message">Project Details</label>
                <textarea
                  id="contact-message"
                  data-testid="textarea-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-all text-sm resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-primary to-violet-600 hover:opacity-90 border-0 text-white font-semibold shadow-[0_0_20px_rgba(37,99,235,0.3)] group"
                data-testid="button-submit"
              >
                {submitted ? "Message Sent!" : (
                  <>
                    Send Message
                    <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
