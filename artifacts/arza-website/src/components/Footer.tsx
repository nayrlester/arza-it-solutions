import { Linkedin, Twitter, Github, Youtube, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";

const quickLinks = ["Services", "About", "Technologies", "Portfolio", "Process", "Team", "Blog", "Contact"];
const serviceLinks = ["Custom Software", "Web Development", "Mobile Apps", "Cloud Solutions", "AI & Automation", "Cybersecurity", "UI/UX Design", "IT Consultancy"];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); setTimeout(() => setSubscribed(false), 3000); }
  };

  return (
    <footer className="bg-card/60 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="lg:col-span-1">
            <a href="#" className="inline-block text-2xl font-black tracking-tighter text-white mb-4">
              ARZA<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">IT</span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Building enterprise-grade digital systems that power the businesses of tomorrow. Silicon Valley precision, global reach.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                { icon: <Github className="w-4 h-4" />, label: "GitHub" },
                { icon: <Youtube className="w-4 h-4" />, label: "YouTube" }
              ].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary/20 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <a href="#services" className="text-slate-400 text-sm hover:text-white hover:pl-1 transition-all duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Get the latest on enterprise technology, case studies, and ARZA insights.
            </p>
            <form onSubmit={handleSubscribe} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  data-testid="input-newsletter"
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 text-sm"
                />
                <button
                  type="submit"
                  data-testid="button-newsletter-subscribe"
                  className="px-3 py-2.5 rounded-lg bg-gradient-to-r from-primary to-violet-600 text-white hover:opacity-90 transition-opacity flex items-center"
                >
                  {subscribed ? "✓" : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {[
                { icon: <Mail className="w-4 h-4" />, text: "hello@arzaitsolutions.com" },
                { icon: <Phone className="w-4 h-4" />, text: "+1 (555) 000-ARZA" },
                { icon: <MapPin className="w-4 h-4" />, text: "Dubai, UAE | London, UK" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                  <span className="text-primary flex-shrink-0">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} ARZA IT Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link, i) => (
              <a key={i} href="#" className="text-slate-500 hover:text-slate-300 transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
