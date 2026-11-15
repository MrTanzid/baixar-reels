import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { FacebookIcon } from "@/components/icons";
import { Clock, Calendar, Smartphone, Monitor, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Download Facebook Reels on Mobile & PC (2026 Guide) | BaixarReels",
  description:
    "Learn how to download Facebook Reels and videos on iPhone, Android, and PC in HD MP4 without watermarks. Step-by-step tutorial for /reel/, /share/r/, and fb.watch links.",
  keywords: [
    "how to download facebook reels",
    "how to save facebook reels",
    "download facebook reels on iphone",
    "how to download fb reels on android",
    "facebook video to mp4 online",
    "fb.watch downloader tutorial",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/en/how-to-download-facebook-reels",
    languages: {
      "pt-BR": "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
      "pt": "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
      "en": "https://www.baixarreels.bond/en/how-to-download-facebook-reels",
      "x-default": "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
    },
  },
  openGraph: {
    title: "How to Download Facebook Reels on Mobile & PC (2026 Guide)",
    description:
      "Step-by-step tutorial on downloading Facebook Reels and videos in original HD MP4 without watermarks.",
    url: "https://www.baixarreels.bond/en/how-to-download-facebook-reels",
    locale: "en_US",
    type: "article",
  },
};

const guideSteps = [
  {
    name: "Copy the Facebook Reel URL",
    text: "Open the Facebook app or web platform. On the Reel or video, tap Share and choose 'Copy link'.",
  },
  {
    name: "Paste into the BaixarReels Extractor",
    text: "Navigate to BaixarReels (https://www.baixarreels.bond/en/facebook), paste the link into the search box, and click Download.",
  },
  {
    name: "Save the HD MP4 Video",
    text: "Review the thumbnail preview and click Download to store the clean HD MP4 directly on your mobile device or computer.",
  },
];

export default function HowToDownloadFacebookReelsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.baixarreels.bond/en" },
    { name: "Facebook", url: "https://www.baixarreels.bond/en/facebook" },
    { name: "How to Download Facebook Reels", url: "https://www.baixarreels.bond/en/how-to-download-facebook-reels" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbs} />
      <HowToStructuredData
        title="How to Download Facebook Reels in HD MP4 Without Watermark"
        description="A complete guide to downloading Facebook Reels on mobile and PC in high definition with original audio."
        steps={guideSteps}
        totalTime="PT1M"
        inLanguage="en"
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/en" className="hover:text-lime transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/en/facebook" className="hover:text-lime transition-colors">
            Facebook
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Guide</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8 pb-6 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-4 shadow-2xs">
            <FacebookIcon className="w-3.5 h-3.5 text-lime" />
            <span>Updated Tutorial 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            How to Download Facebook Reels on Mobile &amp; PC
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              November 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              2 min read
            </span>
            <span className="text-lime">100% Free · Verified</span>
          </div>
        </header>

        {/* Embedded Downloader Console */}
        <div className="mb-10">
          <Downloader
            lang="en"
            initialPlatform="facebook"
            placeholderText="Paste Facebook Reel link to test immediately..."
            buttonText="Download Facebook Reel"
            pasteText="Paste"
          />
        </div>

        {/* Article Body */}
        <div className="space-y-8 leading-relaxed text-sm text-zinc-300">
          <section className="space-y-3">
            <p className="text-base text-zinc-200 leading-relaxed">
              Facebook features thousands of viral short-form videos every day through Facebook Reels. While the Facebook app allows bookmarking videos to your saved collection, it does not provide native MP4 exports for offline sharing or editing.
            </p>
            <p className="text-zinc-400">
              Below is the step-by-step tutorial to download Facebook Reels cleanly to your smartphone or desktop without installing apps or browser extensions.
            </p>
          </section>

          {/* Supported Formats */}
          <section className="space-y-3 p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-base font-bold font-mono text-white">Supported Facebook Link Formats</h2>
            <p className="text-xs text-zinc-400">
              BaixarReels automatically recognizes all three primary link types generated by Meta:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs font-mono text-zinc-400">
              <li><code>facebook.com/reel/123456789/</code> (Standard web format)</li>
              <li><code>facebook.com/share/r/abc123xyz/</code> (Mobile app share format)</li>
              <li><code>fb.watch/abc123xyz/</code> (Short redirect format)</li>
            </ul>
          </section>

          {/* Device 1: Mobile */}
          <section className="space-y-4 p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-lime" />
              1. How to Save Facebook Reels on iPhone and Android
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400">
              <li>Open the Facebook mobile app and tap the Reel you wish to save.</li>
              <li>Tap the <strong>Share</strong> button and choose <strong>Copy link</strong>.</li>
              <li>Open Safari (on iPhone) or Chrome (on Android) and go to <Link href="/en/facebook" className="text-lime hover:underline font-mono">baixarreels.bond/en/facebook</Link>.</li>
              <li>Paste the link and tap <strong>Download Facebook Reel</strong>.</li>
              <li>Tap download to save the MP4 video directly to your Camera Roll or Gallery.</li>
            </ol>
          </section>

          {/* Device 2: Desktop */}
          <section className="space-y-4 p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Monitor className="w-5 h-5 text-lime" />
              2. How to Save Facebook Reels on Desktop (Mac &amp; PC)
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400">
              <li>Navigate to Facebook in your preferred desktop browser.</li>
              <li>Copy the URL directly from the address bar or right-click the video and copy link address.</li>
              <li>Paste the URL into BaixarReels.</li>
              <li>Select your desired video stream and save the MP4 file to your computer.</li>
            </ol>
          </section>

          {/* Legal / Fair Use Notice */}
          <div className="p-4 rounded-xl bg-[#141414] border border-[#27272a] text-xs text-zinc-400 space-y-1">
            <div className="flex items-center gap-2 text-white font-mono font-semibold">
              <ShieldCheck className="w-4 h-4 text-lime" />
              <span>Ethical Archiving Policy</span>
            </div>
            <p>
              BaixarReels respects copyright regulations and does not host content on its servers. Always obtain authorization from original content creators before using downloaded clips for commercial purposes.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <Link href="/en/facebook" className="text-lime hover:underline font-semibold flex items-center gap-1.5">
              <span>Go to Facebook Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/en/how-to-download-instagram-reels" className="text-zinc-400 hover:text-white transition-colors">
              How to Download Instagram Reels &rarr;
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
