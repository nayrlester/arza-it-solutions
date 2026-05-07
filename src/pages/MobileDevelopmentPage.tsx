import { useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_BRAND } from "@/lib/constants";
import { getServiceBySlug } from "@/lib/service-pages";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  serviceSchema,
  webPageSchema,
} from "@/lib/seo";

const CANONICAL = "/services/mobile-development";
const SOURCE_SLUG = "mobile-app-development";

export default function MobileDevelopmentPage() {
  const service = getServiceBySlug(SOURCE_SLUG);

  const jsonLdSerialized = useMemo(
    () => {
      if (!service) return null;
      return serializeRouteJsonLd([
        webPageSchema({
          name: service.metaTitle,
          description: service.metaDescription,
          path: CANONICAL,
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "IT Services", path: "/services" },
          { name: "Mobile Development", path: CANONICAL },
        ]),
        serviceSchema({
          name: "Mobile development",
          description: service.summary,
          path: CANONICAL,
          serviceType: service.serviceType,
        }),
      ]);
    },
    [service],
  );

  if (!service) {
    return (
      <SiteLayout>
        <Seo
          title={`Page not found | ${SITE_BRAND}`}
          description="This page is temporarily unavailable. Browse all IT services on our site."
          canonicalPath="/services"
          noindex
        />
        <main className="container mx-auto px-4 pt-32 pb-24 md:px-6">
          <h1 className="text-2xl font-bold text-[#0c1e3c]">Page not found</h1>
          <p className="mt-4 text-slate-600">
            Content for this service is missing. Return to{" "}
            <Link href="/services" className="text-[#fe4c1c] hover:underline">
              IT services
            </Link>
            .
          </p>
        </main>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        canonicalPath={CANONICAL}
        jsonLdSerialized={jsonLdSerialized}
      />
      <main className="pt-28 md:pt-32">
        <div className="border-b border-slate-100 bg-[#f8fafc] py-10 md:py-12">
          <div className="container mx-auto px-4 md:px-6">
            <Breadcrumbs
              items={[
                { name: "IT Services", href: "/services" },
                { name: "Mobile Development", href: CANONICAL },
              ]}
            />
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-4xl">
              Mobile Development
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">{service.summary}</p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#fe4c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e54415]"
            >
              Free quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <article className="container mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-16">
          <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed">
            {service.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4 border-t border-slate-100 pt-10">
            <Link
              href="/services/web-development"
              className="text-sm font-bold text-[#0c1e3c] hover:text-[#fe4c1c]"
            >
              Web Development →
            </Link>
            <Link
              href="/services"
              className="text-sm font-bold text-slate-500 hover:text-[#fe4c1c]"
            >
              ← All IT Services
            </Link>
          </div>
        </article>
      </main>
    </SiteLayout>
  );
}
