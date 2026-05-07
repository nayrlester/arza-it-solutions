import { lazy, Suspense, useMemo } from "react";
import { motion } from "framer-motion";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { InnerPageHero } from "@/components/InnerPageHero";
import { BLOG_POSTS } from "@/lib/blog-posts";
import {
  absoluteUrl,
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";

const Blog = lazy(() =>
  import("@/components/sections/Blog").then((m) => ({ default: m.Blog })),
);

const TOPIC_CHIPS = [
  "Software development",
  "AI & automation",
  "Cloud computing",
  "Cybersecurity",
  "Startup technology",
  "Digital transformation",
  "Mobile development",
  "Web trends",
] as const;

function BlogSkeleton() {
  return (
    <div
      className="relative min-h-[360px] w-full overflow-hidden bg-gradient-to-b from-[#f4f6fa] via-white to-[#f4f6fa] py-12 md:py-16"
      aria-busy="true"
      aria-label="Loading blog"
    >
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-md lg:col-span-2">
            <div className="h-56 animate-pulse bg-gradient-to-br from-slate-200 to-slate-100 md:h-72 lg:h-80" />
            <div className="space-y-4 p-7 md:p-9">
              <div className="h-4 w-24 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-8 w-4/5 max-w-md animate-pulse rounded-lg bg-slate-200" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-md"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="h-36 w-full animate-pulse bg-slate-200/90 sm:h-auto sm:w-[42%]" />
                  <div className="flex flex-1 flex-col justify-center gap-3 p-5">
                    <div className="h-3 w-20 animate-pulse rounded bg-slate-200" />
                    <div className="h-5 w-full animate-pulse rounded bg-slate-200" />
                    <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage() {
  const jsonLdSerialized = useMemo(() => {
    const itemList = {
      "@type": "ItemList",
      name: "ARZA IT SOLUTIONS insights",
      itemListElement: BLOG_POSTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: absoluteUrl(`/blog/${p.slug}`),
      })),
    };
    return serializeRouteJsonLd([
      webPageSchema({
        name: "Blog — software, AI, cloud & digital transformation",
        description:
          "Practical articles on software development, AI, cloud, cybersecurity, and digital transformation from ARZA IT SOLUTIONS.",
        path: "/blog",
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
      itemList as unknown as Record<string, unknown>,
    ]);
  }, []);

  return (
    <SiteLayout>
      <Seo
        title="Blog | Software Development, AI, Cloud & IT Insights | ARZA IT SOLUTIONS"
        description="Expert articles on custom software, web and mobile development, AI automation, cloud architecture, cybersecurity, and digital transformation — written for founders and technology leaders."
        canonicalPath="/blog"
        jsonLdSerialized={jsonLdSerialized}
      />
      <main>
        <InnerPageHero
          crumbs={[{ name: "Blog", href: "/blog" }]}
          eyebrow="Insights & news"
          backdropKey="blog"
          backdropSide="left"
          tone="muted"
          title={
            <>
              Ideas for teams
              <br className="hidden sm:block" />
              <span className="sm:pl-2">shipping real products</span>
            </>
          }
          description={
            <>
              Practical notes on engineering, cloud, security, and product —
              written for founders and technology leaders who care about
              execution, not buzzwords.
            </>
          }
        >
          <motion.div
            className="flex w-full max-w-3xl flex-wrap gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {TOPIC_CHIPS.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 shadow-sm backdrop-blur-sm md:text-xs"
              >
                {topic}
              </span>
            ))}
          </motion.div>
        </InnerPageHero>
        <Suspense fallback={<BlogSkeleton />}>
          <Blog standalone />
        </Suspense>
      </main>
    </SiteLayout>
  );
}
