import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import { HEADER_SERVICE_LINKS } from "@/lib/service-nav";

function NavWordmark({ variant }: { variant: "light" | "dark" }) {
  const base =
    "select-none text-xl font-extrabold tracking-tight sm:text-2xl md:text-[1.7rem] leading-none";
  if (variant === "light") {
    return (
      <span className={base}>
        <span className="text-[#0c1e3c]">ARZA</span>
        <span className="text-[#fe4c1c]">IT</span>
      </span>
    );
  }
  return (
    <span className={base}>
      <span className="text-white">ARZA</span>
      <span className="text-[#fe4c1c]">IT</span>
    </span>
  );
}

const serviceNavItems = [...HEADER_SERVICE_LINKS];

export function Navbar() {
  const [loc] = useLocation();
  const isHome = loc === "/" || loc === "";
  const isLegal = /^\/(terms|privacy|cookies)(\/|$)/.test(loc);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/services", dropdown: true as const },
    { name: "About", href: "/about", dropdown: false as const },
    { name: "Technologies", href: "/technologies", dropdown: false as const },
    { name: "Projects", href: "/portfolio", dropdown: false as const },
    { name: "Industries", href: "/industries", dropdown: false as const },
    { name: "Team", href: "/#team", dropdown: false as const },
    { name: "Blog", href: "/blog", dropdown: false as const },
    { name: "Contact", href: "/contact", dropdown: false as const },
  ];

  if (isLegal) {
    return (
      <LegalNavbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeLink={activeLink}
        setActiveLink={setActiveLink}
        navLinks={navLinks}
      />
    );
  }

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isHome ? "top-10 md:top-11" : "top-0"
      } ${
        isScrolled
          ? "border-b border-slate-200/90 bg-white/95 py-2 shadow-sm backdrop-blur-md"
          : "border-b border-slate-200/80 bg-white py-3 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/">
            <motion.div
              className="flex cursor-pointer items-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <NavWordmark variant="light" />
              <span className="sr-only">ARZAIT</span>
            </motion.div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) =>
              link.dropdown ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
                      onMouseEnter={() => setActiveLink(link.name)}
                      onMouseLeave={() => setActiveLink("")}
                    >
                      {link.name}
                      <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="w-[260px] border-slate-200 bg-white text-slate-800 shadow-lg"
                  >
                    {serviceNavItems.map((s) => (
                      <DropdownMenuItem key={s.name} asChild>
                        <a
                          href={s.href}
                          className="cursor-pointer focus:bg-slate-100"
                        >
                          {s.name}
                        </a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setActiveLink(link.name)}
                  onMouseLeave={() => setActiveLink("")}
                  className="group relative px-3 py-2 text-sm font-semibold text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
                >
                  {link.name}
                  <motion.span
                    className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-[#fe4c1c]"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{
                      scaleX: activeLink === link.name ? 1 : 0,
                      opacity: activeLink === link.name ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                </a>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`tel:${PHONE_TEL}`}
              className="text-sm font-bold text-[#0c1e3c] hover:text-[#fe4c1c]"
            >
              {PHONE_DISPLAY}
            </a>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#fe4c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#e54415]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              free quote
              <ChevronRight className="h-3.5 w-3.5" />
            </motion.a>
          </div>

          <motion.button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0c1e3c] lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.92 }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="px-4 py-4">
              <nav className="flex flex-col gap-1">
                {serviceNavItems.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {link.name}
                  </motion.a>
                ))}
                {navLinks
                  .filter((l) => !l.dropdown)
                  .map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: (serviceNavItems.length + i) * 0.03,
                      }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0c1e3c] hover:bg-slate-50"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                <motion.a
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-sm bg-[#fe4c1c] py-3 text-sm font-bold uppercase tracking-wide text-white"
                >
                  free quote
                  <ChevronRight className="h-4 w-4" />
                </motion.a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LegalNavbar({
  isScrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeLink,
  setActiveLink,
  navLinks,
}: {
  isScrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  activeLink: string;
  setActiveLink: (v: string) => void;
  navLinks: {
    name: string;
    href: string;
    dropdown: boolean;
  }[];
}) {
  const serviceLinksLocal = [...HEADER_SERVICE_LINKS];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-white/[0.06] bg-[hsl(222_48%_5%/0.88)] py-2 shadow-md backdrop-blur-xl"
          : "border-b border-transparent bg-[hsl(222_48%_6%/0.95)] py-3 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <motion.div
              className="flex cursor-pointer items-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <NavWordmark variant="dark" />
              <span className="sr-only">ARZAIT</span>
            </motion.div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) =>
              link.dropdown ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      {link.name}
                      <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="w-[260px] border-white/10 bg-[hsl(222_40%_8%/0.96)] text-slate-200 backdrop-blur-xl"
                  >
                    {serviceLinksLocal.map((s) => (
                      <DropdownMenuItem key={s.name} asChild>
                        <a
                          href={s.href}
                          className="cursor-pointer focus:bg-white/10 focus:text-white"
                        >
                          {s.name}
                        </a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setActiveLink(link.name)}
                  onMouseLeave={() => setActiveLink("")}
                  className="group relative px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                >
                  {link.name}
                  <motion.span
                    className="absolute bottom-1 left-3 right-3 h-px rounded-full bg-[#fe4c1c]/90"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{
                      scaleX: activeLink === link.name ? 1 : 0,
                      opacity: activeLink === link.name ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                </a>
              ),
            )}
          </nav>

          <div className="hidden lg:flex">
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
              whileHover={{ scale: 1.02 }}
            >
              Contact
              <ChevronRight className="h-3.5 w-3.5" />
            </motion.a>
          </div>

          <motion.button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.92 }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/10 bg-[hsl(222_48%_5%/0.98)] lg:hidden"
          >
            <div className="px-4 py-4">
              <nav className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm text-slate-300"
                >
                  Home
                </Link>
                {serviceLinksLocal.map((l) => (
                  <a
                    key={l.name}
                    href={l.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm text-slate-300"
                  >
                    {l.name}
                  </a>
                ))}
                <a
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 rounded-lg bg-white py-3 text-center text-sm font-semibold text-slate-900"
                >
                  Contact
                </a>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
