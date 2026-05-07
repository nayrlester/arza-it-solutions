import { motion } from "framer-motion";
import { ArrowRight, Clock, ArrowUpRight } from "lucide-react";

const posts = [
  {
    category: "AI & Automation",
    title: "How AI is Reshaping Enterprise Software Development in 2025",
    excerpt: "From automated code review to intelligent infrastructure scaling — AI isn't replacing developers, it's amplifying them. Here's what we're seeing in production at scale.",
    date: "April 28, 2025",
    readTime: "8 min read",
    gradient: "from-blue-500 to-cyan-400",
    tagBg: "bg-blue-50",
    tagColor: "text-blue-600",
    tagBorder: "border-blue-100",
    featured: true,
  },
  {
    category: "Cloud Architecture",
    title: "Zero-Downtime Migration: Moving a 10-Year-Old Monolith to Microservices",
    excerpt: "A real case study — how we decomposed 2M lines of code into 47 services without a single hour of downtime.",
    date: "April 15, 2025",
    readTime: "12 min read",
    gradient: "from-violet-500 to-purple-400",
    tagBg: "bg-violet-50",
    tagColor: "text-violet-600",
    tagBorder: "border-violet-100",
    featured: false,
  },
  {
    category: "Cybersecurity",
    title: "The Enterprise Security Checklist Every CTO Should Run in 2025",
    excerpt: "15 non-negotiable security controls distilled from 200+ enterprise audits every organization needs.",
    date: "April 3, 2025",
    readTime: "10 min read",
    gradient: "from-emerald-500 to-teal-400",
    tagBg: "bg-emerald-50",
    tagColor: "text-emerald-600",
    tagBorder: "border-emerald-100",
    featured: false,
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } }
};

export function Blog() {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_100%,rgba(37,99,235,0.05),transparent)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="inline-flex items-center gap-2 text-blue-600 font-semibold tracking-wider uppercase text-sm mb-4 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
              Insights
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              From the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">
                Lab
              </span>
            </h2>
            <p className="text-slate-500 text-lg max-w-xl">
              Hard-won knowledge from real enterprise projects — no fluff, no filler.
            </p>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-2 text-blue-600 font-semibold text-sm whitespace-nowrap group"
            whileHover={{ x: 3 }}
          >
            View all articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Featured (larger) article */}
          <motion.article
            variants={itemVariants}
            className="lg:col-span-2 group relative rounded-2xl overflow-hidden light-card light-card-hover cursor-pointer hover:-translate-y-1.5 transition-all duration-300"
          >
            {/* Top gradient bar */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${featured.gradient}`} />

            {/* Mini visual banner */}
            <div
              className="h-48 relative overflow-hidden flex items-end p-6"
              style={{ background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/80 to-violet-100/60" />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-9 h-9 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </div>
              </div>
              <span className={`relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${featured.tagBg} ${featured.tagColor} border ${featured.tagBorder}`}>
                {featured.category}
              </span>
            </div>

            <div className="p-7">
              <h3 className="text-xl font-bold text-slate-800 mb-3 leading-snug group-hover:text-blue-600 transition-colors duration-300">
                {featured.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {featured.readTime}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </motion.article>

          {/* Remaining articles */}
          <div className="flex flex-col gap-5">
            {rest.map((post, index) => (
              <motion.article
                key={index}
                variants={itemVariants}
                className="group relative rounded-2xl overflow-hidden light-card light-card-hover cursor-pointer hover:-translate-y-1.5 transition-all duration-300 flex-1"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${post.gradient}`} />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${post.tagBg} ${post.tagColor} border ${post.tagBorder}`}>
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 mb-2 leading-snug group-hover:text-blue-600 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-slate-400">{post.date}</span>
                    <span className="flex items-center gap-1 text-blue-600 text-xs font-semibold group-hover:gap-1.5 transition-all">
                      Read more <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
