import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { ArrowRight, Clock, BookOpen, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Troubleshooting Guides | BaixarReels",
  description:
    "Practical guides, technical deep-dives, and troubleshooting tutorials for downloading Instagram and Facebook Reels in 1080p MP4 without watermarks.",
  alternates: {
    canonical: "https://www.baixarreels.bond/en/blog",
    languages: {
      "pt-BR": "https://www.baixarreels.bond/blog",
      pt: "https://www.baixarreels.bond/blog",
      en: "https://www.baixarreels.bond/en/blog",
      "x-default": "https://www.baixarreels.bond/blog",
    },
  },
  openGraph: {
    title: "Blog & Troubleshooting Guides | BaixarReels",
    description:
      "Learn about Reels video codecs, fixing muted audio downloads, and saving 1080p Full HD MP4 files safely.",
    url: "https://www.baixarreels.bond/en/blog",
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishBlogIndexPage() {
  const sortedPosts = [...blogPosts]
    .filter((p) => p.lang === "en")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const featured = sortedPosts[0];
  const regularPosts = sortedPosts.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "https://www.baixarreels.bond/en" },
          { name: "Blog", url: "https://www.baixarreels.bond/en/blog" },
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f23]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141417] text-zinc-200 border border-[#27272a]">
            <BookOpen className="w-3.5 h-3.5 text-lime" />
            <span>Technical Guides &amp; Tutorials</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            BaixarReels Blog.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Engineering-backed guides, format specifications, and practical fixes for saving short-form video in original 1080p quality.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          {featured && (
            <div className="group rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] hover:border-lime/40 transition-all overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-7 relative aspect-video lg:aspect-auto overflow-hidden bg-zinc-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.coverImage}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-lime text-black font-mono font-bold text-[11px] tracking-tight shadow-md">
                      #01 • LATEST
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/90 text-[11px] font-mono text-zinc-200 border border-[#27272a]">
                      {featured.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                      <span className="text-lime font-semibold">{featured.category}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {featured.readingTime}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-lime transition-colors leading-snug">
                      <Link href={`/en/blog/${featured.slug}`}>{featured.title}</Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-4">
                      {featured.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1f1f1f] flex items-center justify-between">
                    <div className="text-xs font-mono text-zinc-400">
                      By <span className="text-zinc-200">{featured.author.name}</span>
                    </div>
                    <Link
                      href={`/en/blog/${featured.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-lime group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read full guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {regularPosts.length > 0 && (
            <div className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                More Guides
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post, index) => {
                  const postNumber = String(index + 2).padStart(2, "0");
                  return (
                    <article
                      key={post.slug}
                      className="group rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] hover:border-lime/40 hover:bg-[#0f140f]/40 transition-all overflow-hidden flex flex-col justify-between shadow-lg"
                    >
                      <div>
                        <div className="relative aspect-video overflow-hidden bg-zinc-950">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-lime/10 text-lime border border-lime/30 text-[10px] font-mono font-bold">
                              #{postNumber}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono text-zinc-300 border border-[#27272a]">
                              {post.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.readingTime}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-white group-hover:text-lime transition-colors line-clamp-2 leading-snug">
                            <Link href={`/en/blog/${post.slug}`}>{post.title}</Link>
                          </h3>

                          <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                            {post.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <Link
                          href={`/en/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-lime hover:underline"
                        >
                          <span>Read guide</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Downloader Banner */}
          <div className="p-6 sm:p-8 rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-lime">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Online Utility</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Need to save a Reel right now?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                Paste the link in our main downloader and save in 1080p Full HD MP4.
              </p>
            </div>
            <Link
              href="/en"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs font-mono transition-all shrink-0 shadow-[0_0_20px_rgba(167,244,50,0.2)]"
            >
              <span>Open Downloader</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
