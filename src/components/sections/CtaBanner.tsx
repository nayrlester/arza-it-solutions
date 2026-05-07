import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, CheckCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const perks = [
  "No long-term obligation to start",
  "Response within one business day",
  "Discovery call with a lead engineer",
];

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-[hsl(222_45%_6%)]" />
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-50" />
      <div className="noise-overlay opacity-[0.035]" aria-hidden />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Next step
            </p>
            <h2 className="font-display mt-4 text-[2.1rem] font-normal leading-[1.12] tracking-tight text-white md:text-[2.75rem]">
              Tell us what needs to be true in twelve months — we will work backward from there.
            </h2>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <p className="text-sm leading-relaxed text-slate-400 md:text-base">
              Whether you are validating an idea or replacing a system that
              cannot fail, we start with a focused conversation and a clear
              written summary — no generic proposal deck.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-slate-900"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <motion.a
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/12 px-6 text-sm font-semibold text-slate-200 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
              >
                <CalendarDays className="h-4 w-4 opacity-80" />
                Schedule a call
              </motion.a>
            </div>
            <ul className="mt-8 space-y-2 text-sm text-slate-500">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <CheckCircle className="h-3.5 w-3.5 shrink-0 text-emerald-500/90" />
                  {perk}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
