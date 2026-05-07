import { useMemo } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, Clock } from "lucide-react";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getBlogPostBySlug } from "@/lib/blog-posts";
import {
  blogPostingSchema,
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";

export default function BlogArticlePage() {
  const [, params] = useRoute("/blog/:slug");
  const post = getBlogPostBySlug(params?.slug);
  const path = post ? `/blog/${post.slug}` : "/blog";

  const jsonLdSerialized = useMemo(() => {
    if (!post) return null;
    return serializeRouteJsonLd([
      webPageSchema({
        name: post.title,
        description: post.excerpt,
        path,
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
      ]),
      blogPostingSchema({
        path,
        headline: post.title,
        description: post.excerpt,
        datePublished: `${post.dateIso}T08:00:00+08:00`,
        imageUrl: post.coverImage,
        keywords: post.keywords,
        articleSection: post.category,
      }),
    ]);
  }, [post, path]);

  if (!post) {
    return (
      <SiteLayout>
        <Seo
          title="Article not found | ARZA IT SOLUTIONS"
          description="The requested article could not be found."
          canonicalPath="/blog"
          noindex
        />
        <main className="container mx-auto px-4 pt-32 pb-24 md:px-6">
          <h1 className="text-2xl font-bold text-[#0c1e3c]">Article not found</h1>
          <p className="mt-4 text-slate-600">
            <Link href="/blog" className="text-[#fe4c1c] hover:underline">
              Back to blog
            </Link>
          </p>
        </main>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <Seo
        title={`${post.title} | ARZA IT SOLUTIONS`}
        description={post.excerpt}
        canonicalPath={path}
        ogType="article"
        ogImage={post.coverImage}
        article={{
          publishedTime: `${post.dateIso}T08:00:00+08:00`,
          section: post.category,
          tags: post.keywords,
        }}
        jsonLdSerialized={jsonLdSerialized}
      />
      <main className="pt-28 md:pt-32">
        <article className="container mx-auto max-w-3xl px-4 pb-20 md:px-6">
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: post.title, href: path },
            ]}
          />
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0c1e3c] hover:text-[#fe4c1c]"
          >
            <ArrowLeft className="h-4 w-4" />
            All articles
          </Link>
          <p className="text-sm font-bold uppercase tracking-wider text-[#fe4c1c]">
            {post.category}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1e3c] md:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <time dateTime={post.dateIso}>{post.date}</time>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-[#fe4c1c]" />
              {post.readTime}
            </span>
          </div>
          <div className="relative mt-8 aspect-[2/1] overflow-hidden rounded-lg bg-slate-200">
            <img
              src={post.coverImage}
              alt=""
              className="h-full w-full object-cover"
              width={1200}
              height={630}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="prose prose-slate prose-lg mt-10 max-w-none prose-p:text-slate-600 prose-p:leading-relaxed">
            {post.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-12 rounded-lg border border-slate-200 bg-[#f8fafc] p-6">
            <h2 className="text-lg font-extrabold text-[#0c1e3c]">
              Work with ARZA IT SOLUTIONS
            </h2>
            <p className="mt-2 text-slate-600">
              Ready to apply these ideas on your roadmap? Our team builds custom
              software, web and mobile products, and cloud-ready platforms for
              startups and enterprises.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block font-bold text-[#fe4c1c] hover:underline"
            >
              Request a consultation →
            </Link>
          </div>
        </article>
      </main>
    </SiteLayout>
  );
}
