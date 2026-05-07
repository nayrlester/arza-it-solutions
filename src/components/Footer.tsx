import {
  Linkedin,
  Twitter,
  Github,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ARZA_LOGO } from "@/lib/branding";
import { SUPPORT_EMAIL, PHONE_DISPLAY, COMPANY_ELEVATOR } from "@/lib/constants";

const serviceCol = [
  "Web Development",
  "Mobile Development",
  "On-Demand Apps",
  "Dedicated Team",
  "iOS & Android",
];

const learnCol = [
  { label: "All services", href: "/services" },
  { label: "Technologies", href: "/technologies" },
  { label: "Portfolio & case studies", href: "/portfolio" },
  { label: "Industries we serve", href: "/industries" },
  { label: "Blog & insights", href: "/blog" },
  { label: "IT consultation", href: "/contact" },
];

const companyCol = [
  { label: "About us", href: "/about" },
  { label: "Contact & quotes", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Blog & news", href: "/blog" },
  { label: "XML sitemap", href: "/sitemap.xml" },
];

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
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative -mt-px overflow-hidden bg-[#0c1e3c] text-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

      <div className="container relative z-10 mx-auto px-4 py-14 pb-8 md:px-6 md:py-16">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <motion.a href="/" className="mb-4 inline-block" whileHover={{ scale: 1.02 }}>
              <img
                src={ARZA_LOGO}
                alt="ARZA IT SOLUTIONS"
                className="h-10 w-auto max-w-[200px] object-contain object-left"
                width={200}
                height={44}
                decoding="async"
              />
              <span className="sr-only">ARZA IT SOLUTIONS</span>
            </motion.a>
            <p className="mb-6 text-sm leading-relaxed text-white/65">
              {COMPANY_ELEVATOR}
            </p>
            <div className="flex gap-2">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href="#"
                  aria-label={s.label}
                  whileHover={{ y: -2 }}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/70 transition-colors hover:border-[#fe4c1c] hover:text-[#fe4c1c]"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceCol.map((link) => (
                <li key={link}>
                  <a
                    href="/services"
                    className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#fe4c1c]"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Learn
            </h4>
            <ul className="space-y-2.5">
              {learnCol.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#fe4c1c]"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="mb-8 space-y-2.5">
              {companyCol.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#fe4c1c]"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 -translate-x-1" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
              Subscribe
            </h4>
            <p className="mb-3 text-sm text-white/65">
              Follow our newsletter to stay updated about agency.
            </p>
            <form onSubmit={handleSubscribe}>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  data-testid="input-newsletter"
                  className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#fe4c1c] focus:outline-none focus:ring-1 focus:ring-[#fe4c1c]/40"
                />
                <motion.button
                  type="submit"
                  data-testid="button-newsletter-subscribe"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="shrink-0 rounded-md bg-[#fe4c1c] px-3.5 py-2.5 text-white transition-opacity hover:opacity-90"
                >
                  {subscribed ? "✓" : <ArrowRight className="h-4 w-4" />}
                </motion.button>
              </div>
            </form>
            <div className="mt-6 space-y-2 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs text-white/55">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#fe4c1c]" />
                {SUPPORT_EMAIL}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/55">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#fe4c1c]" />
                {PHONE_DISPLAY}
              </div>
              <div className="flex items-start gap-2 text-xs text-white/55">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fe4c1c]" />
                B8 L12 Kelsey Hills Muzon, San Jose del Monte, Bulacan,
                Philippines
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-center text-xs text-white/45 md:text-left">
            &copy; {new Date().getFullYear()} ARZA IT Solutions. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-5 text-xs">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
            ].map((item) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-1 text-white/45 transition-colors hover:text-white/80"
                >
                  {item.label}
                  <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-white/45 hover:text-white/80"
                >
                  {item.label}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
