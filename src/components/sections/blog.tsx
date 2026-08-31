"use client";

import { motion } from "motion/react";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { SectionBackground } from "@/components/backgrounds/section-background"


const SectionHeader = ({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) => (
  <div className="mb-16 text-center">
    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#4285F4] bg-[#4285F4]/10 rounded-full">
      {badge}
    </span>
    <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl dark:text-[#E8ECEF] text-[#0F172A]">
      {title}
    </h2>
    <p className="max-w-2xl mx-auto text-lg dark:text-[#94A3B8] text-[#475569]">
      {subtitle}
    </p>
  </div>
);

export default function BlogSection() {
  return (
    <section id="blog" className="relative overflow-hidden bg-[var(--color-bg-deep)] py-24 lg:py-32">
      <SectionBackground variant="dots" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="BLOG"
          title="Thoughts & Insights"
          subtitle="Writing about cloud architecture, and technology strategy (This blog is still a work in progress, so the actual links will be up soon!)"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => {
            const isFeatured = index < 2;
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`flex flex-col p-6 h-full dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-xl transition-all ${
                  isFeatured ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full dark:bg-white/10 bg-black/10 dark:text-[#E8ECEF] text-[#0F172A]">
                    {post.category}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-bold dark:text-[#E8ECEF] text-[#0F172A] line-clamp-2">
                  {post.title}
                </h3>
                <p className="mb-6 flex-grow text-sm dark:text-[#94A3B8] text-[#475569] line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs dark:text-[#4285F4] text-[#4285F4]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 mt-auto border-t dark:border-white/10 border-black/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-[#4285F4]/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-[#4285F4]" />
                    </div>
                    <div className="flex flex-col text-xs dark:text-[#94A3B8] text-[#475569]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.publishedAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime} min read
                      </span>
                    </div>
                  </div>
                  <a
                    href={`/blog/${post.slug}`}
                    className="p-2 transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <ArrowRight className="w-4 h-4 dark:text-[#E8ECEF] text-[#0F172A]" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://medium.com/@adrianmyusup"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-colors border rounded-lg dark:text-[#E8ECEF] text-[#0F172A] dark:border-white/20 border-black/20 hover:bg-black/5 dark:hover:bg-white/10"
          >
            View All Articles
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
}
