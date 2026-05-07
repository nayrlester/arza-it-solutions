import { useMemo } from "react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { TechStack } from "@/components/sections/TechStack";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function TechnologiesPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Technologies & engineering focus | ARZA IT SOLUTIONS",
          description:
            "How ARZA IT SOLUTIONS invests in web, mobile, and product engineering — mission, vision, delivery philosophy, and the tech trends we align with for clients worldwide.",
          path: "/technologies",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Technologies", path: "/technologies" },
        ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="Technologies | Web, Mobile & Product Engineering | ARZA IT SOLUTIONS"
        description="Explore ARZA IT SOLUTIONS technology focus: web and mobile development depth, UI/UX, and how we innovate with modern delivery practices for startups and enterprises."
        canonicalPath="/technologies"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "Technologies", href: "/technologies" }]}
          eyebrow="Engineering depth"
          backdropKey="tech"
          backdropSide="right"
          tone="white"
          title={
            <>
              Technologies that
              <br />
              match your roadmap
            </>
          }
          description={
            <>
              From squad shape to stack choices — how we stay current without
              chasing hype, and how we measure delivery in ways your leadership
              team can trust.
            </>
          }
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0c1e3c] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_32px_-16px_rgba(12,30,60,0.45)] transition-all duration-300 hover:bg-[#fe4c1c]"
          >
            IT services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0c1e3c] bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-[#0c1e3c] transition-all duration-300 hover:border-[#fe4c1c] hover:text-[#fe4c1c]"
          >
            Talk to us
          </Link>
        </InnerPageHero>
        <TechStack standalone />
      </main>
    </SiteLayout>
  );
}
