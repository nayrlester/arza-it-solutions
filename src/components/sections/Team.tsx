import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { COMPANY_FOUNDED } from "@/lib/constants";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

/** Stock photography only — not sourced from social profile CDNs. */
const team = [
  {
    id: "ceo",
    name: "Airol Grace S. Bulot",
    role: "Owner & CEO",
    linkedin: "https://www.linkedin.com/in/airol-grace-bulot-429530173/",
    photo:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=82",
  },
  {
    id: "cto",
    name: "Ryan Lester Bulot",
    role: "Chief Technology Officer",
    linkedin: "https://www.linkedin.com/in/nayrlester2903/",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=82",
  },
  {
    id: "marketing",
    name: "Kristine Diane Aquino",
    role: "Lead Marketing & SMM",
    linkedin: "https://www.linkedin.com/in/kristine-diane-aquino-021b76293/",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=82",
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="relative overflow-hidden bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center md:mb-16"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow centered>Our leadership</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-[2.25rem] md:leading-tight">
            Our Leadership Team
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            We help businesses elevate their value through custom software
            development, product design, quality delivery, and consultancy — the
            same discipline we apply for clients since {COMPANY_FOUNDED}.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-8">
          {team.map((member, i) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="text-center"
            >
              <div className="relative mx-auto aspect-[4/5] max-w-[280px] overflow-hidden rounded-2xl bg-slate-100 shadow-[0_20px_50px_-36px_rgba(12,30,60,0.22)] ring-1 ring-slate-200/80 sm:max-w-none">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.05]" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-neutral-900 md:mt-6 md:text-xl">
                {member.name}
              </h3>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 md:text-xs">
                {member.role}
              </p>
              <motion.a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0c1e3c] hover:text-[#fe4c1c]"
                whileHover={{ y: -1 }}
                aria-label={`${member.name} on LinkedIn`}
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </motion.a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
