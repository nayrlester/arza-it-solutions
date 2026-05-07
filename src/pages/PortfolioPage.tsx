import { lazy, Suspense, useMemo } from "react";
import { Link } from "wouter";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";

const Portfolio = lazy(() =>
  import("@/components/sections/Portfolio").then((m) => ({
    default: m.Portfolio,
  })),
);

function PortfolioSkeleton() {
  return (
    <div
      className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#fafbfc] px-4 py-14 md:px-6 md:py-20"
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(rgba(12,30,60,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container relative mx-auto">
        <div className="mb-10 flex flex-wrap justify-center gap-2 border-b border-slate-200/80 pb-4">
          {["All", "Design", "Development", "Ideas", "Technology"].map(
            (label) => (
              <div
                key={label}
                className="h-10 w-[4.5rem] animate-pulse rounded-lg bg-slate-200/80 md:w-24"
              />
            ),
          )}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_12px_40px_-24px_rgba(12,30,60,0.15)] ${
                i === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`animate-pulse bg-gradient-to-br from-slate-200 to-slate-100 ${
                  i === 0
                    ? "aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.2/1]"
                    : "aspect-[4/3]"
                }`}
              />
              <div className="space-y-3 px-4 py-5">
                <div className="mx-auto h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="mx-auto h-3 w-1/2 animate-pulse rounded bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Portfolio & case studies",
          description:
            "Selected projects and case studies from ARZA IT SOLUTIONS — web, mobile, cloud, and product engineering work for modern enterprises.",
          path: "/portfolio",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ]),
      ]),
    [],
  );

  return (
    <SiteLayout>
      <Seo
        title="Portfolio & Case Studies | ARZA IT SOLUTIONS"
        description="Explore ARZA IT SOLUTIONS project work: enterprise software, web and mobile applications, and cloud-ready platforms — with filters by design, development, and technology."
        canonicalPath="/portfolio"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "Portfolio", href: "/portfolio" }]}
          eyebrow="Proof of delivery"
          backdropKey="portfolio"
          backdropSide="right"
          tone="muted"
          title={
            <>
              Portfolio &amp; case studies
            </>
          }
          description={
            <>
              A snapshot of how we approach product builds — from UX through
              deployment. For a tailored scope on your next initiative,{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#fe4c1c] underline decoration-[#fe4c1c]/30 underline-offset-4 transition-colors hover:decoration-[#fe4c1c]"
              >
                start a conversation
              </Link>{" "}
              or review our{" "}
              <Link
                href="/services"
                className="font-semibold text-[#0c1e3c] underline decoration-[#0c1e3c]/25 underline-offset-4 transition-colors hover:text-[#fe4c1c] hover:decoration-[#fe4c1c]/40"
              >
                full service catalog
              </Link>
              .
            </>
          }
        />
        <Suspense fallback={<PortfolioSkeleton />}>
          <Portfolio standalone />
        </Suspense>
      </main>
    </SiteLayout>
  );
}
