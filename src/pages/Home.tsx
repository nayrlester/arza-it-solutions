import { lazy, Suspense, useMemo } from "react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { SectionWave } from "@/components/ui/SectionWave";
import { Seo } from "@/components/Seo";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { TrustBar } from "@/components/sections/TrustBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { TechStack } from "@/components/sections/TechStack";
import { Team } from "@/components/sections/Team";
import { FaqSection } from "@/components/sections/FaqSection";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import {
  faqSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { SITE_FAQ } from "@/lib/site-faq";

const Portfolio = lazy(() =>
  import("@/components/sections/Portfolio").then((m) => ({
    default: m.Portfolio,
  })),
);
const Blog = lazy(() =>
  import("@/components/sections/Blog").then((m) => ({ default: m.Blog })),
);

function SectionFallback({ muted }: { muted?: boolean }) {
  return (
    <div
      className={`min-h-[280px] w-full ${muted ? "bg-[#f4f6fa]" : "bg-white"}`}
      aria-busy="true"
      aria-label="Loading section"
    />
  );
}

export default function Home() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "ARZA IT SOLUTIONS — IT solutions & software development company",
          description:
            "Philippines-based IT services company (founded June 2025). Custom software, web and mobile applications, cloud solutions, AI, cybersecurity, DevOps, UI/UX design, IT consultancy, and ERP/CRM systems for startups, SMEs, and enterprises worldwide.",
          path: "/",
        }),
        faqSchema([...SITE_FAQ]),
      ]),
    [],
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-foreground">
      <Seo
        title="ARZA IT SOLUTIONS | IT Solutions & Software Development Company"
        description="Enterprise-grade IT services: custom software, web & mobile development, cloud solutions, AI, cybersecurity, DevOps, and digital transformation — ARZA IT SOLUTIONS, Philippines (founded June 2025), serving global clients."
        canonicalPath="/"
        jsonLdSerialized={jsonLdSerialized}
      />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <SectionWave fill="#f4f6fa" />
        <About />
        <SectionWave fill="#ffffff" flip />
        <Suspense fallback={<SectionFallback />}>
          <Portfolio />
        </Suspense>
        <SectionWave fill="#f4f6fa" />
        <TrustBar />
        <SectionWave fill="#ffffff" flip />
        <Testimonials />
        <SectionWave fill="#ffffff" />
        <TechStack />
        <SectionWave fill="#ffffff" flip />
        <Team />
        <SectionWave fill="#f4f6fa" />
        <Suspense fallback={<SectionFallback muted />}>
          <Blog />
        </Suspense>
        <SectionWave fill="#ffffff" flip />
        <FaqSection
          title="Frequently asked questions"
          description="Clear answers about ARZA IT SOLUTIONS — helpful for search, voice assistants, and AI summaries."
          items={SITE_FAQ}
        />
        <Contact />
        <SectionWave fill="#0c1e3c" />
      </main>
      <Footer />
    </div>
  );
}
