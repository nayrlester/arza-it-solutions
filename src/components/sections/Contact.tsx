import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Twitter,
  Github,
  Youtube,
  CheckCircle,
} from "lucide-react";
import { SUPPORT_EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";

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
  "ERP/CRM Development",
];

const contactDetails = [
  { icon: <Mail className="w-4 h-4" />, label: "Email", value: SUPPORT_EMAIL },
  {
    icon: <Phone className="w-4 h-4" />,
    label: "Phone",
    value: PHONE_DISPLAY,
    tel: PHONE_TEL,
  },
  {
    icon: <MapPin className="w-4 h-4" />,
    label: "Office",
    value:
      "B8 L12 Kelsey Hills Muzon, San Jose del Monte, Bulacan, Philippines",
  },
];

const socials = [
  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
  { icon: <Github className="w-4 h-4" />, label: "GitHub" },
  { icon: <Youtube className="w-4 h-4" />, label: "YouTube" },
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", service: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      <SectionBackdrop
        tone="white"
        image={SECTION_BG_IMAGES.contact}
        imageSide="right"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mb-12 max-w-2xl text-center md:mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#fe4c1c] md:text-sm md:tracking-[0.12em]">
            Let&apos;s talk
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1e3c] md:text-[2.25rem]">
            Have Any
            <br />
            Questions?
          </h2>
          <p className="mt-4 text-slate-600">
            Reach out for a free quote — we respond within one business day.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8 lg:col-span-2"
          >
            <div className="space-y-4">
              {contactDetails.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex cursor-default items-start gap-4 rounded-sm border border-slate-100 bg-white p-4 shadow-[0_8px_28px_-20px_rgba(12,30,60,0.12)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-18px_rgba(12,30,60,0.16)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fe4c1c] text-white shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </div>
                    {"tel" in item && item.tel ? (
                      <a
                        href={`tel:${item.tel}`}
                        className="mt-1 block text-sm font-semibold text-[#0c1e3c] hover:text-[#fe4c1c]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="mt-1 text-sm font-semibold text-[#0c1e3c]">
                        {item.label === "Email" ? (
                          <a
                            href={`mailto:${item.value}`}
                            className="hover:text-[#fe4c1c]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                Follow Us
              </p>
              <div className="flex gap-2.5">
                {socials.map((item, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    aria-label={item.label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors duration-200 hover:border-[#fe4c1c] hover:text-[#fe4c1c]"
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              className="relative overflow-hidden rounded-sm border border-slate-100 bg-[#f4f6fa] p-5"
              whileHover={{ y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
            >
              <div className="relative z-10">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="block h-2 w-2 rounded-full bg-emerald-500/90" />
                  <span className="text-sm font-semibold text-emerald-600">
                    Currently accepting projects
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  We&apos;re a startup: we take a limited number of concurrent
                  builds so every engagement gets senior attention. Say hello and
                  we&apos;ll reply within one business day.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="relative space-y-5 overflow-hidden rounded-sm border border-slate-100 bg-white p-8 shadow-[0_20px_56px_-28px_rgba(12,30,60,0.2)]"
            >
              <div className="absolute left-0 right-0 top-0 h-1 bg-[#fe4c1c]" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-xs font-bold uppercase tracking-wider text-slate-600"
                    htmlFor="contact-name"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    data-testid="input-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="John Smith"
                    className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-[#fe4c1c] focus:outline-none focus:ring-2 focus:ring-[#fe4c1c]/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-xs font-bold uppercase tracking-wider text-slate-600"
                    htmlFor="contact-email"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    data-testid="input-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="john@company.com"
                    className="w-full rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-[#fe4c1c] focus:outline-none focus:ring-2 focus:ring-[#fe4c1c]/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="text-xs font-bold uppercase tracking-wider text-slate-600"
                  htmlFor="contact-service"
                >
                  Service Interested In
                </label>
                <select
                  id="contact-service"
                  data-testid="select-service"
                  value={formState.service}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, service: e.target.value }))
                  }
                  className="w-full appearance-none rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 transition-all duration-200 focus:border-[#fe4c1c] focus:outline-none focus:ring-2 focus:ring-[#fe4c1c]/20"
                >
                  <option value="">Select a service...</option>
                  {services.map((s, i) => (
                    <option key={i} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="text-xs font-bold uppercase tracking-wider text-slate-600"
                  htmlFor="contact-message"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  data-testid="textarea-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="w-full resize-none rounded-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 focus:border-[#fe4c1c] focus:outline-none focus:ring-2 focus:ring-[#fe4c1c]/20"
                />
              </div>

              <motion.button
                type="submit"
                data-testid="button-submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex h-13 w-full items-center justify-center gap-2 rounded-sm py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-200"
                style={{
                  background: submitted ? "#059669" : "#fe4c1c",
                }}
              >
                {submitted ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message Sent — We&apos;ll be in touch!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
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
