import { Linkedin, Twitter, Github, Youtube, Mail, Phone, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const quickLinks = ["Services", "About", "Technologies", "Portfolio", "Process", "Team", "Blog", "Contact"];
const serviceLinks = ["Custom Software", "Web Development", "Mobile Apps", "Cloud Solutions", "AI & Automation", "Cybersecurity", "UI/UX Design", "IT Consultancy"];

const socials = [
  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
  { icon: <Github className="w-4 h-4" />, label: "GitHub" },
  { icon: <Youtube className="w-4 h-4" />, label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); setTimeout(() => setSubscribed(false), 3000); }
  };

  return (
    <footer className="relative overflow-hidden bg-[hsl(215_60%_4%)]">
      {/* Top gradient separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-primary/6 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-64 bg-violet-600/5 blur-[100px] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMEg0MFY0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDE1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 py-18 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <motion.a
              href="#"
              className="inline-block text-2xl font-black tracking-tighter text-white mb-4"
              whileHover={{ scale: 1.03 }}
            >
              ARZA<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">IT</span>
            </motion.a>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Building enterprise-grade digital systems that power the businesses of tomorrow. Silicon Valley precision, global reach.
            </p>
            <div className="flex gap-2.5 mb-8">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href="#"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-500 hover:text-white hover:bg-primary/20 transition-all duration-200"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <motion.span
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 block"
              />
              <span className="text-emerald-400 text-xs font-semibold">All Systems Operational</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-500 text-sm hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <a href="#services" className="text-slate-500 text-sm hover:text-white transition-colors duration-200 flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-violet-400" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-wider">Stay Updated</h4>
            <p className="text-slate-500 text-sm mb-4 leading-relaxed">
              Enterprise technology insights, case studies, and ARZA updates — delivered monthly.
            </p>
            <form onSubmit={handleSubscribe} className="mb-7">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  data-testid="input-newsletter"
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                />
                <motion.button
                  type="submit"
                  data-testid="button-newsletter-subscribe"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3.5 py-2.5 rounded-xl text-white hover:opacity-90 transition-opacity flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}
                >
                  {subscribed ? "✓" : <ArrowRight className="w-4 h-4" />}
                </motion.button>
              </div>
            </form>

            <div className="space-y-3">
              {[
                { icon: <Mail className="w-3.5 h-3.5" />, text: "hello@arzaitsolutions.com" },
                { icon: <Phone className="w-3.5 h-3.5" />, text: "+1 (555) 000-ARZA" },
                { icon: <MapPin className="w-3.5 h-3.5" />, text: "Dubai, UAE · London, UK" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-500 text-xs">
                  <span className="text-primary flex-shrink-0">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} ARZA IT Solutions. All rights reserved. Built with precision in the Philippines.
          </p>
          <div className="flex gap-5 text-xs">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link, i) => (
              <a key={i} href="#" className="text-slate-600 hover:text-slate-400 transition-colors flex items-center gap-1 group">
                {link}
                <ArrowUpRight className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
