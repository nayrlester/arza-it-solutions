import { useEffect } from "react";
import { SITE_BRAND } from "@/lib/constants";
import { absoluteUrl, OG_IMAGE_DEFAULT } from "@/lib/seo";

export type SeoProps = {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogType?: "website" | "article";
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
  };
  /** Pass stable serialized JSON-LD (e.g. useMemo + JSON.stringify) to avoid effect churn. */
  jsonLdSerialized?: string | null;
  noindex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function removeCanonicalLink() {
  document.querySelector('link[rel="canonical"]')?.remove();
}

function removeArticleMetas() {
  document
    .querySelectorAll('meta[property^="article:"]')
    .forEach((el) => el.remove());
}

export function Seo({
  title,
  description,
  canonicalPath,
  ogImage = OG_IMAGE_DEFAULT,
  ogType = "website",
  article,
  jsonLdSerialized = null,
  noindex = false,
}: SeoProps) {
  const articleTagKey =
    article?.tags?.length
      ? [...article.tags].sort((a, b) => a.localeCompare(b)).join("\u001e")
      : "";

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    );

    if (noindex) {
      removeCanonicalLink();
    } else {
      upsertLink("canonical", absoluteUrl(canonicalPath));
    }

    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", absoluteUrl(canonicalPath));
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:site_name", SITE_BRAND);
    upsertMeta("property", "og:locale", "en_US");

    removeArticleMetas();
    if (article) {
      if (article.publishedTime) {
        upsertMeta(
          "property",
          "article:published_time",
          article.publishedTime,
        );
      }
      if (article.modifiedTime) {
        upsertMeta("property", "article:modified_time", article.modifiedTime);
      }
      if (article.section) {
        upsertMeta("property", "article:section", article.section);
      }
      if (article.tags?.length) {
        upsertMeta("property", "article:tag", article.tags.join(", "));
      }
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    const prev = document.getElementById("seo-route-jsonld");
    prev?.remove();

    if (jsonLdSerialized) {
      const script = document.createElement("script");
      script.id = "seo-route-jsonld";
      script.type = "application/ld+json";
      script.text = jsonLdSerialized;
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById("seo-route-jsonld")?.remove();
    };
  }, [
    title,
    description,
    canonicalPath,
    ogImage,
    ogType,
    noindex,
    jsonLdSerialized,
    article?.publishedTime,
    article?.modifiedTime,
    article?.section,
    articleTagKey,
  ]);

  return null;
}
