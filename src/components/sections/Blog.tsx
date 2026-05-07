import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-posts";
import {
  ARTICLE_CARD_ACCENT_BAR_CLASS,
  ARTICLE_CARD_IMAGE_OVERLAY_CLASS,
} from "@/lib/brand-vision-surface";
import { staggerContainer, staggerItem } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SECTION_BG_IMAGES } from "@/lib/section-backgrounds";

const ease = [0.22, 1, 0.36, 1] as const;

const tagBg = "bg-[#0c1e3c]/[0.06]";
const tagColor = "text-[#0c1e3c]";
const tagBorder = "border-slate-200/80";

const cardShell =
  "rounded-2xl border border-slate-200/70 bg-white shadow-[0_20px_56px_-36px_rgba(12,30,60,0.28)] ring-1 ring-slate-100/70 transition-[box-shadow,border-color,transform] duration-500 ease-out";

function ArticleVisual({
  coverImage,
  featured,
  className = "",
}: {
  coverImage: string;
  featured: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-slate-200",
        featured ? "h-56 md:h-72 lg:h-[20rem]" : "h-36 sm:h-full sm:min-h-[180px]",
        className,
      )}
    >
      <div className="absolute inset-0 z-0 overflow-hidden transition-transform duration-[650ms] ease-out group-hover:scale-[1.04]">
        <img
          src={coverImage}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-[1]",
          ARTICLE_CARD_IMAGE_OVERLAY_CLASS,
        )}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.3]"
        style={{
          backgroundImage: `linear-gradient(rgba(12,30,60,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(12,30,60,0.06) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 right-0 z-[2]",
          ARTICLE_CARD_ACCENT_BAR_CLASS,
        )}
      />
    </div>
  );
}

export function Blog({ standalone = false }: { standalone?: boolean }) {
  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const rest = BLOG_POSTS.filter((p) => p.slug !== featured.slug);

  return (
    <section
      id="blog"
      className={`relative overflow-hidden ${
        standalone
          ? "bg-gradient-to-b from-[#f4f6fa] via-white to-[#f4f6fa] py-10 md:py-16"
          : "bg-gradient-to-b from-[#f4f6fa] via-[#f8fafc] to-[#f4f6fa] py-16 md:py-24"
      }`}
    >
      <SectionBackdrop
        tone="muted"
        image={SECTION_BG_IMAGES.blog}
        imageSide="left"
        visualWeight="layered"
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        {!standalone ? (
          <motion.div
            className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="max-w-2xl">
              <SectionEyebrow>Our recent news</SectionEyebrow>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c1e3c] md:text-[2.25rem]">
                Read Our Latest
                <br />
                News &amp; Insights
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Notes from a young studio — how we build, what we&apos;re
                learning, and ideas for teams shipping real products.
              </p>
            </div>
            <Link href="/blog">
              <motion.span
                className="group/btn inline-flex cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-xl border-2 border-[#0c1e3c] bg-[#0c1e3c] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-[0_14px_36px_-18px_rgba(12,30,60,0.45)] transition-colors duration-300 hover:border-[#fe4c1c] hover:bg-[#fe4c1c] md:self-auto"
                whileHover={{ x: 4, transition: { duration: 0.25, ease } }}
                whileTap={{ scale: 0.98 }}
              >
                All News
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </motion.span>
            </Link>
          </motion.div>
        ) : null}

        <motion.div
          className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-70px" }}
        >
          <motion.article
            variants={staggerItem}
            className={`group relative overflow-hidden ${cardShell} hover:border-[#fe4c1c]/20 hover:shadow-[0_32px_72px_-32px_rgba(12,30,60,0.32)] lg:col-span-2`}
            whileHover={{ y: -6, transition: { duration: 0.35, ease } }}
          >
            <Link
              href={`/blog/${featured.slug}`}
              className="relative block cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fe4c1c] focus-visible:ring-offset-2"
            >
              <div
                className="absolute left-0 top-0 z-20 h-full w-1.5 bg-gradient-to-b from-[#fe4c1c] to-[#0c1e3c] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              />
              <ArticleVisual coverImage={featured.coverImage} featured />
              <div className="relative p-7 md:p-9">
                <div className="absolute right-4 top-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:right-6 md:top-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100 bg-white/95 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4 text-slate-600" />
                  </div>
                </div>
                <span
                  className={`relative z-10 inline-flex rounded-lg border px-3 py-1.5 text-xs font-bold tracking-wider uppercase ${tagBg} ${tagColor} ${tagBorder}`}
                >
                  {featured.category}
                </span>
                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#0c1e3c] transition-colors duration-300 group-hover:text-[#fe4c1c] md:text-2xl md:leading-snug">
                  {featured.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {featured.date}
                    </span>
                    <span
                      className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline"
                      aria-hidden
                    />
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#fe4c1c]" />
                      {featured.readTime}
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0c1e3c] transition-all duration-300 group-hover:gap-2 group-hover:text-[#fe4c1c]">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.article>

          <div className="flex flex-col gap-6">
            {rest.map((post) => (
              <motion.article
                key={post.slug}
                variants={staggerItem}
                className={`group relative flex-1 overflow-hidden ${cardShell} hover:border-[#fe4c1c]/18 hover:shadow-[0_26px_60px_-30px_rgba(12,30,60,0.26)]`}
                whileHover={{ y: -5, transition: { duration: 0.32, ease } }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative flex min-h-0 flex-1 cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fe4c1c] focus-visible:ring-offset-2 sm:min-h-[180px] sm:flex-row"
                >
                  <div
                    className="absolute left-0 top-0 z-10 h-0 w-1.5 bg-gradient-to-b from-[#fe4c1c] to-[#0c1e3c] transition-all duration-500 group-hover:h-full"
                    aria-hidden
                  />
                  <div className="flex flex-col sm:min-h-[180px] sm:flex-row">
                    <div className="relative shrink-0 sm:w-[42%] sm:max-w-[220px] sm:self-stretch">
                      <ArticleVisual
                        coverImage={post.coverImage}
                        featured={false}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-center p-5 md:p-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${tagBg} ${tagColor} ${tagBorder}`}
                        >
                          {post.category}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-medium text-slate-400">
                          <Clock className="h-3 w-3 text-[#fe4c1c]" />
                          {post.readTime}
                        </div>
                      </div>
                      <h3 className="mb-2 text-base font-extrabold leading-snug text-[#0c1e3c] transition-colors duration-300 group-hover:text-[#fe4c1c]">
                        {post.title}
                      </h3>
                      <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-600 md:text-sm">
                        {post.excerpt}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
                        <span className="text-xs font-medium text-slate-500">
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-[#0c1e3c] transition-all duration-300 group-hover:gap-1.5 group-hover:text-[#fe4c1c]">
                          Learn more <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
