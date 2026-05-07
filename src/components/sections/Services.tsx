import { motion } from "framer-motion";
import { Link } from "wouter";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";
import { IT_SERVICES_GRID } from "@/lib/it-services-grid";

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <SectionBackdrop
        tone="white"
        image={SECTION_BG_IMAGES.services}
        imageSide="right"
      />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-wide text-[#fe4c1c]">
            // our services
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1e3c] md:text-[2.25rem]">
            We Offer a Wide
            <br />
            Variety of IT Services
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IT_SERVICES_GRID.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-sm border border-slate-100 bg-white p-8 text-left shadow-[0_12px_40px_-28px_rgba(12,30,60,0.14)] transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[#fe4c1c]/35 hover:shadow-[0_20px_48px_-24px_rgba(12,30,60,0.2)]"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f4f6fa] text-[#fe4c1c] shadow-sm ring-1 ring-slate-100/80 transition-transform group-hover:scale-105">
                    <Icon className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0c1e3c] transition-colors group-hover:text-[#fe4c1c]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {s.description}
                  </p>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            href="/services"
            className="text-sm font-bold uppercase tracking-wide text-[#0c1e3c] underline-offset-4 transition-colors hover:text-[#fe4c1c] hover:underline"
          >
            View all IT services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
