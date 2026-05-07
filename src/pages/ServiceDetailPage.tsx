import { useMemo } from "react";
import { Link, useRoute } from "wouter";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  getRelatedServices,
  getServiceBySlug,
} from "@/lib/service-pages";
import { serviceHrefFromCatalogSlug } from "@/lib/service-nav";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  serviceSchema,
  webPageSchema,
} from "@/lib/seo";

export default function ServiceDetailPage() {
  const [, params] = useRoute("/services/:slug");
  const service = getServiceBySlug(params?.slug);

  const path = service ? `/services/${service.slug}` : "/services";

  const jsonLdSerialized = useMemo(() => {
    if (!service) return null;
    return serializeRouteJsonLd([
      webPageSchema({
        name: service.metaTitle,
        description: service.metaDescription,
        path,
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.h1, path },
      ]),
      serviceSchema({
        name: service.h1,
        description: service.summary,
        path,
        serviceType: service.serviceType,
      }),
    ]);
  }, [service, path]);

  if (!service) {
    return (
      <SiteLayout>
        <Seo
          title="Service not found | ARZA IT SOLUTIONS"
          description="The requested service page could not be found."
          canonicalPath="/services"
          noindex
        />
        <main className="container mx-auto px-4 pt-32 pb-24 md:px-6">
          <h1 className="text-2xl font-bold text-[#0c1e3c]">Page not found</h1>
          <p className="mt-4 text-slate-600">
            This service URL is not valid. Browse all{" "}
            <Link href="/services" className="text-[#fe4c1c] hover:underline">
              IT services
            </Link>
            .
          </p>
        </main>
      </SiteLayout>
    );
  }

  const related = getRelatedServices(service.relatedSlugs);

  return (
    <SiteLayout>
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        canonicalPath={path}
        jsonLdSerialized={jsonLdSerialized}
      />
      <main className="pt-28 md:pt-32">
        <article className="container mx-auto max-w-3xl px-4 pb-16 md:px-6">
          <Breadcrumbs
            items={[
              { name: "Services", href: "/services" },
              { name: service.h1, href: path },
            ]}
          />
          <p className="text-sm font-semibold tracking-wide text-[#fe4c1c]">
            Service
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1e3c] md:text-4xl">
            {service.h1}
          </h1>
          <p className="mt-5 text-lg font-medium leading-relaxed text-slate-700">
            {service.summary}
          </p>
          <div className="prose prose-slate mt-8 max-w-none prose-p:text-slate-600 prose-p:leading-relaxed">
            {service.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-slate-200 bg-[#f8fafc] p-6">
            <h2 className="text-lg font-extrabold text-[#0c1e3c]">
              Related capabilities
            </h2>
            <ul className="mt-4 space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={serviceHrefFromCatalogSlug(r.slug)}
                    className="inline-flex items-center gap-1 font-semibold text-[#0c1e3c] hover:text-[#fe4c1c]"
                  >
                    {r.h1} <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-sm bg-[#fe4c1c] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e54415]"
          >
            Discuss this service <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
      </main>
    </SiteLayout>
  );
}
