import { SITE_URL } from "@/lib/constants";

/** Absolute URL including optional Vite `base` (subpath deploys). */
export function absoluteUrl(path: string): string {
  const base = import.meta.env.BASE_URL ?? "/";
  const normalizedBase =
    base === "/" ? "" : (base.endsWith("/") ? base.slice(0, -1) : base);
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedBase}${normalizedPath}`;
}

export const OG_IMAGE_DEFAULT = `${SITE_URL}/arza-logo.jpg` as const;

export const ORG_ID = `${SITE_URL}/#organization` as const;

export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(input.path)}#webpage`,
    url: absoluteUrl(input.path),
    name: input.name,
    description: input.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
}) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}#service`,
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: absoluteUrl(input.path),
    provider: { "@id": ORG_ID },
    areaServed: input.areaServed ?? [
      "Philippines",
      "Southeast Asia",
      "Worldwide",
    ],
  };
}

export function faqSchema(
  items: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function blogPostingSchema(input: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  imageUrl: string;
  keywords?: string[];
  articleSection?: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    headline: input.headline,
    description: input.description,
    image: input.imageUrl,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@id": ORG_ID },
    publisher: {
      "@id": ORG_ID,
      name: "ARZA IT SOLUTIONS",
      logo: { "@type": "ImageObject", url: OG_IMAGE_DEFAULT },
    },
    keywords: input.keywords?.join(", "),
    articleSection: input.articleSection,
    url,
  };
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

/** String for `<Seo jsonLdSerialized={...} />` (wrap with useMemo in the page). */
export function serializeRouteJsonLd(
  data: Record<string, unknown> | Record<string, unknown>[],
) {
  return JSON.stringify(
    Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : data,
  );
}
