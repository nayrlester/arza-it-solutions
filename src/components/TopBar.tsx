import { Mail, Clock, Facebook, Linkedin, Instagram } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] border-b border-white/10 bg-[#0c1e3c] text-[13px] text-white/90">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 md:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/80">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 opacity-80" />
            <span className="hidden sm:inline">{SUPPORT_EMAIL}</span>
            <span className="sm:hidden">Email</span>
          </a>
          <span className="hidden h-3 w-px bg-white/20 md:block" aria-hidden />
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Clock className="h-3.5 w-3.5 shrink-0 opacity-80" />
            Mon - Sat: 8.00 am - 7.00 pm
          </span>
        </div>
        <div className="flex items-center gap-3">
          <p className="hidden text-white/70 lg:block">
            We are creative, ambitious and ready for challenges!
          </p>
          <a
            href="/contact"
            className="rounded-sm bg-[#fe4c1c] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e54415]"
          >
            Hire Us
          </a>
          <div className="hidden items-center gap-2 border-l border-white/15 pl-3 sm:flex">
            <a
              href="#"
              className="text-white/70 transition-colors hover:text-[#fe4c1c]"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-white/70 transition-colors hover:text-[#fe4c1c]"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-white/70 transition-colors hover:text-[#fe4c1c]"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
