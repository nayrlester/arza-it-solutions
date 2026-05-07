import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    category: "AI & Automation",
    title: "How AI is Reshaping Enterprise Software Development in 2025",
    excerpt: "From automated code review to intelligent infrastructure scaling — AI isn't coming for developer jobs, it's amplifying them. Here's what we're seeing in production.",
    date: "April 28, 2025",
    readTime: "8 min read",
    gradient: "from-blue-500 to-cyan-400",
    tagBg: "bg-blue-50",
    tagColor: "text-blue-600",
    tagBorder: "border-blue-100"
  },
  {
    category: "Cloud Architecture",
    title: "Zero-Downtime Migration: Moving a 10-Year-Old Monolith to Microservices",
    excerpt: "A real case study from our client in financial services — how we decomposed 2M lines of code into 47 services without a single hour of downtime.",
    date: "April 15, 2025",
    readTime: "12 min read",
    gradient: "from-violet-500 to-purple-400",
    tagBg: "bg-violet-50",
    tagColor: "text-violet-600",
    tagBorder: "border-violet-100"
  },
  {
    category: "Cybersecurity",
    title: "The Enterprise Security Checklist Every CTO Should Run in 2025",
    excerpt: "Threat landscapes shift faster than most security policies. We've distilled 200+ enterprise audits into 15 non-negotiable security controls every organization needs.",
    date: "April 3, 2025",
    readTime: "10 min read",
    gradient: "from-emerald-500 to-teal-400",
    tagBg: "bg-emerald-50",
    tagColor: "text-emerald-600",
    tagBorder: "border-emerald-100"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Insights</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              From the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">Lab</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-xl">
              Hard-won knowledge from real enterprise projects — no fluff, no filler.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all group whitespace-nowrap">
            View all articles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {posts.map((post, index) => (
            <motion.article
              key={index}
              variants={itemVariants}
              className="light-card light-card-hover rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${post.gradient}`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${post.tagBg} ${post.tagColor} border ${post.tagBorder}`}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-3 leading-snug group-hover:text-blue-600 transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">{post.date}</span>
                  <span className="flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
