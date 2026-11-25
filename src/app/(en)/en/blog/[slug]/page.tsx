import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog-posts";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import { BlogPostContent } from "@/components/blog-post-content";
import { TableOfContents, TOCItem } from "@/components/table-of-contents";
import { ShareButtons } from "@/components/share-buttons";
import { FontResizer } from "@/components/font-resizer";
import { Downloader } from "@/components/downloader";

interface EnglishBlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateStaticParams() {
  return blogPosts
    .filter((post) => post.lang === "en")
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({
  params,
}: EnglishBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && p.lang === "en");
  if (!post) return { title: "Article Not Found | BaixarReels" };

  const pageTitle = post.metaTitle || `${post.title} | BaixarReels`;
  const pageDescription = post.metaDescription || post.description;
  const baseUrl = "https://www.baixarreels.bond";

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `${baseUrl}/en/blog/${post.slug}`,
      ...(post.alternateSlug
        ? {
            languages: {
              "pt-BR": `${baseUrl}/blog/${post.alternateSlug}`,
              pt: `${baseUrl}/blog/${post.alternateSlug}`,
              en: `${baseUrl}/en/blog/${post.slug}`,
            },
          }
        : {}),
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `${baseUrl}/en/blog/${post.slug}`,
      type: "article",
      locale: "en_US",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

const englishPostTocs: Record<string, TOCItem[]> = {
  "instagram-reel-download-button-missing-how-to-save": [
    { id: "missing-button-summary", title: "Why Is the Instagram Reel Download Button Missing?" },
    { id: "quick-diagnostic-table", title: "Troubleshooting Matrix: Error vs. Exact Fix" },
    { id: "six-reasons-explained", title: "How to Save Public Reels Cleanly in 1080p MP4" },
    { id: "faq-missing-button", title: "Frequently Asked Questions" },
  ],
  "how-to-download-instagram-reel-cover-thumbnail-hd": [
    { id: "cover-direct-answer", title: "How Do You Download an Instagram Reel Cover Photo in HD?" },
    { id: "cover-steps", title: "3-Step Guide to Saving Clean Reel Thumbnails" },
    { id: "faq-cover", title: "Frequently Asked Questions" },
  ],
  "how-to-download-facebook-reels-fb-watch-share-links": [
    { id: "fb-links-answer", title: "How to Download Facebook Reels (/share/r/, Watch & fb.watch)" },
    { id: "supported-fb-formats", title: "All 5 Supported Facebook URL Patterns" },
    { id: "faq-fb-en", title: "Frequently Asked Questions" },
  ],
  "why-downloaded-instagram-reels-have-no-audio": [
    { id: "root-causes-muted-reels", title: "Why Do Downloaded Instagram Reels Lose Audio?" },
    { id: "dash-split-streams", title: "1. Split DASH Video & Audio Streams" },
    { id: "copyrighted-music-restrictions", title: "2. Licensed Music & Regional Audio Locks" },
    { id: "ios-safari-playback-fix", title: "3. iPhone / QuickTime Audio Playback Bugs" },
    { id: "how-to-download-with-audio", title: "How to Download Reels With Full Stereo Audio" },
    { id: "faq-no-audio", title: "Frequently Asked Questions" },
  ],
  "download-reels-instagram-guide": [
    { id: "how-to-download-reels-1080p", title: "How Do You Download Reels from Instagram in 1080p Full HD?" },
    { id: "why-instagram-mutes-audio", title: "Why Does Instagram Mute Audio on Downloaded Reels and How Do You Fix It?" },
    { id: "technical-specs-bitrates-codecs", title: "Technical Video Specs: Bitrates, Codecs, and Resolution" },
    { id: "is-it-safe-to-use-downloaders", title: "Is It Safe to Use Instagram Reel Downloaders?" },
    { id: "legal-rules-copyright-fair-use", title: "What Are the Legal Rules for Downloading and Reposting Instagram Reels?" },
    { id: "iphone-android-file-management", title: "Step-by-Step Guide for iPhone and Android File Management" },
    { id: "frequently-asked-questions", title: "Frequently Asked Questions (FAQ)" },
  ],
};

export default async function EnglishBlogPostPage({ params }: EnglishBlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && p.lang === "en");

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.lang === "en" && p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en",
    articleSection: post.category,
    isAccessibleForFree: true,
    ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-answer", "h1", "h2"],
    },
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: "https://www.baixarreels.bond/sobre",
    },
    publisher: {
      "@type": "Organization",
      name: "BaixarReels",
      logo: {
        "@type": "ImageObject",
        url: "https://www.baixarreels.bond/logo-square.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.baixarreels.bond/en/blog/${post.slug}`,
    },
  };

  const breadcrumbItems = [
    { name: "Home", url: "https://www.baixarreels.bond/en" },
    { name: "Blog", url: "https://www.baixarreels.bond/en/blog" },
    { name: post.title, url: `https://www.baixarreels.bond/en/blog/${post.slug}` },
  ];

  const tocItems = englishPostTocs[post.slug] || [];

  return (
    <article className="min-h-screen bg-black text-white selection:bg-lime selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbStructuredData items={breadcrumbItems} />

      {/* Hero Header */}
      <header className="relative border-b border-[#1f1f23] overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <Link
              href="/en/blog"
              className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0c0c0c] hover:bg-[#141417] border border-[#1f1f23] hover:border-lime/40 text-zinc-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-lime group-hover:-translate-x-1 transition-transform" />
              <span>All Articles</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141417] text-zinc-200 border border-[#27272a]">
                <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                <span className="text-lime font-semibold">{post.category}</span>
              </span>
              <FontResizer targetSelector="article" lang="en" />
            </div>
          </div>

          <div className="w-full space-y-4">
            <h1 className="w-full text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              {post.title}
            </h1>
            <p className="w-full text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed font-normal">
              {post.description}
            </p>
          </div>

          <div className="pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-sm shadow-inner shrink-0">
                BR
              </div>
              <div className="space-y-0.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <span>{post.author.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime" aria-label="Verified author" />
                </div>
                <div className="text-[11px] font-mono text-zinc-400 flex flex-wrap items-center gap-2">
                  <span>{post.author.role}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-zinc-400" />
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  </span>
                  {post.updatedAt && post.updatedAt !== post.publishedAt && (
                    <>
                      <span>·</span>
                      <span className="text-zinc-300">
                        Updated: <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                      </span>
                    </>
                  )}
                  <span>·</span>
                  <span className="flex items-center gap-1 text-lime">
                    <Clock className="w-3 h-3" />
                    {post.readingTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <ShareButtons
                title={post.title}
                url={`https://www.baixarreels.bond/en/blog/${post.slug}`}
                lang="en"
              />
            </div>
          </div>

          <div className="relative pt-4">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none rounded-3xl" />
            <div className="rounded-3xl border border-[#1f1f23] overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-zinc-950 relative shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/90 text-[10px] sm:text-xs font-mono font-semibold text-lime border border-[#27272a] shadow-lg">
                OFFICIAL GUIDE · FULL HD 1080P
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <main className="lg:col-span-8 space-y-12 min-w-0">
              {tocItems.length > 0 && (
                <div className="lg:hidden">
                  <TableOfContents items={tocItems} lang="en" />
                </div>
              )}

              <div className="prose-container">
                <BlogPostContent slug={post.slug} />
              </div>

              <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#1f1f23] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-sm font-bold text-white">Found this guide helpful?</div>
                  <div className="text-xs text-zinc-400">Share it with fellow creators and editors:</div>
                </div>
                <ShareButtons
                  title={post.title}
                  url={`https://www.baixarreels.bond/en/blog/${post.slug}`}
                  lang="en"
                />
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row gap-5 items-start shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-lg shrink-0 shadow-inner">
                  BR
                </div>
                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-white font-mono">{post.author.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#141414] border border-[#27272a] text-lime font-mono">
                      {post.author.role}
                    </span>
                  </div>
                  <p className="text-zinc-400">
                    Written by software engineers and media workflow specialists focused on fast, privacy-respecting web utilities. Learn more on our{" "}
                    <Link href="/sobre" className="text-lime hover:underline font-mono">
                      About Us
                    </Link>{" "}
                    page.
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-9 rounded-3xl border border-[#1f1f23] bg-gradient-to-b from-[#0c0c0c] to-[#080808] space-y-6 shadow-2xl relative overflow-hidden">
                <div className="space-y-2 text-center sm:text-left relative z-10">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-lime">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Try It Now</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Download any Reel in Full HD 1080p
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
                    Paste your Instagram or Facebook link below to save the clean MP4 with original stereo audio.
                  </p>
                </div>

                <div className="relative z-10">
                  <Downloader
                    lang="en"
                    placeholderText="Paste Instagram or Facebook Reel URL..."
                    buttonText="Download MP4 Video"
                    pasteText="Paste"
                  />
                </div>
              </div>
            </main>

            <aside className="hidden lg:block lg:col-span-4 space-y-6 sticky top-24 self-start">
              {tocItems.length > 0 && (
                <div className="shadow-2xl">
                  <TableOfContents items={tocItems} lang="en" />
                </div>
              )}

              <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f23] space-y-3.5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono font-bold text-white flex items-center gap-2 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-lime" />
                    <span>Quick Tool</span>
                  </div>
                  <span className="text-[10px] font-mono text-lime bg-lime/10 px-2 py-0.5 rounded-full border border-lime/20">
                    FREE
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Want to save a Reel right away? Open our main downloader console:
                </p>
                <Link
                  href="/en"
                  className="w-full h-10 rounded-xl bg-lime hover:bg-[#bbf758] text-black font-bold text-xs font-mono flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
                >
                  <span>Open Downloader</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>

              <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 shadow-xl text-xs font-mono">
                <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-lime" />
                  <span>Privacy &amp; Safety</span>
                </div>
                <ul className="space-y-2 text-zinc-400 text-[11px]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>No password or account login</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Zero watermarks added</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Direct CDN media stream</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>No permanent video storage</span>
                  </li>
                </ul>
              </div>

              {relatedPosts.length > 0 && (
                <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 shadow-xl">
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5 text-lime" />
                    <span>More Articles</span>
                  </div>
                  <div className="space-y-3">
                    {relatedPosts.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/en/blog/${rel.slug}`}
                        className="block p-3 rounded-xl bg-[#141414] hover:bg-[#1a1a1a] border border-[#27272a] hover:border-lime/40 transition-all space-y-1 group"
                      >
                        <div className="text-[10px] font-mono text-lime">
                          {rel.category} · {rel.readingTime}
                        </div>
                        <div className="text-xs font-semibold text-zinc-200 group-hover:text-white line-clamp-2 leading-snug">
                          {rel.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
