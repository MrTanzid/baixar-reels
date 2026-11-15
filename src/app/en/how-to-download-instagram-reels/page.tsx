import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { InstagramIcon } from "@/components/icons";
import { Clock, Calendar, Smartphone, Monitor, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Download Instagram Reels on iPhone, Android & PC (2026 Guide) | BaixarReels",
  description:
    "Complete step-by-step tutorial on how to download Instagram Reels in 1080p Full HD with synchronized audio and no watermark. Works on iOS, Android, and desktop.",
  keywords: [
    "how to download instagram reels",
    "how to save reels to camera roll",
    "download instagram reels on iphone",
    "how to download reels on android",
    "save instagram reels with audio",
    "instagram reel saver without watermark",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/en/how-to-download-instagram-reels",
    languages: {
      "pt-BR": "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
      "pt": "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
      "en": "https://www.baixarreels.bond/en/how-to-download-instagram-reels",
      "x-default": "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
    },
  },
  openGraph: {
    title: "How to Download Instagram Reels on iPhone, Android & PC (2026 Guide)",
    description:
      "Step-by-step guide to saving Instagram Reels directly to your phone or computer in original quality.",
    url: "https://www.baixarreels.bond/en/how-to-download-instagram-reels",
    locale: "en_US",
    type: "article",
  },
};

const guideSteps = [
  {
    name: "Copy the Reel URL on Instagram",
    text: "Open the Instagram app or desktop site. On the Reel you want to save, tap the Share icon (paper airplane) and select 'Copy link'.",
  },
  {
    name: "Paste into the BaixarReels Console",
    text: "Visit BaixarReels (https://www.baixarreels.bond/en), paste the URL into the search bar, and click Download.",
  },
  {
    name: "Save the Clean 1080p MP4 File",
    text: "Review the video preview and click the download button to transfer the raw MP4 file directly into your device's Camera Roll or local storage.",
  },
];

export default function HowToDownloadInstagramReelsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.baixarreels.bond/en" },
    { name: "Instagram", url: "https://www.baixarreels.bond/en/instagram" },
    { name: "How to Download Instagram Reels", url: "https://www.baixarreels.bond/en/how-to-download-instagram-reels" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbs} />
      <HowToStructuredData
        title="How to Download Instagram Reels in 1080p MP4 Without Watermark"
        description="A complete guide to downloading Instagram Reels on iPhone, Android, and PC in original high definition with synchronized stereo audio."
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
          <Link href="/en/instagram" className="hover:text-lime transition-colors">
            Instagram
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Guide</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8 pb-6 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-4 shadow-2xs">
            <InstagramIcon className="w-3.5 h-3.5 text-lime" />
            <span>Updated Tutorial 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            How to Download Instagram Reels on iPhone, Android &amp; PC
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
            initialPlatform="instagram"
            placeholderText="Paste Instagram Reel link to test immediately..."
            buttonText="Download Reel"
            pasteText="Paste"
          />
        </div>

        {/* Article Body */}
        <div className="space-y-8 leading-relaxed text-sm text-zinc-300">
          <section className="space-y-3">
            <p className="text-base text-zinc-200 leading-relaxed">
              Instagram Reels has become one of the premier formats for short-form video. However, the official Instagram app offers limited offline viewing options and frequently excludes the original audio track when saving videos natively.
            </p>
            <p className="text-zinc-400">
              Below is the comprehensive, browser-based method to download Instagram Reels in original 1080p Full HD resolution with synchronized audio and zero watermarks.
            </p>
          </section>

          {/* Device 1: iPhone & iPad */}
          <section className="space-y-4 p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-lime" />
              1. How to Save Instagram Reels on iPhone (iOS)
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400">
              <li>Open the Instagram app on your iPhone and navigate to the Reel.</li>
              <li>Tap the <strong>Share</strong> button (paper airplane icon) and tap <strong>Copy link</strong>.</li>
              <li>Launch <strong>Safari</strong> and navigate to <Link href="/en" className="text-lime hover:underline font-mono">baixarreels.bond/en</Link>.</li>
              <li>Paste the link into the downloader field and tap <strong>Download</strong>.</li>
              <li>Once the preview loads, tap <strong>Download MP4</strong>.</li>
              <li>In Safari&apos;s download manager, tap the video, select the <strong>Share</strong> icon, and tap <strong>Save Video</strong> to move it into your Photos app.</li>
            </ol>
          </section>

          {/* Device 2: Android */}
          <section className="space-y-4 p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-lime" />
              2. How to Save Instagram Reels on Android
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400">
              <li>In the Instagram app, tap the <strong>Share</strong> button on any public Reel.</li>
              <li>Tap <strong>Copy link</strong>.</li>
              <li>Open Google Chrome or your default mobile browser and visit BaixarReels.</li>
              <li>Paste the URL and tap <strong>Download</strong>.</li>
              <li>The uncompressed MP4 file will automatically download to your <strong>Downloads</strong> folder and appear in Google Photos or your Gallery app.</li>
            </ol>
          </section>

          {/* Device 3: Desktop */}
          <section className="space-y-4 p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Monitor className="w-5 h-5 text-lime" />
              3. How to Download on Mac, Windows &amp; Chromebook
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400">
              <li>Navigate to Instagram in any desktop web browser.</li>
              <li>Open the Reel and copy the URL from the browser address bar (e.g. <code>https://www.instagram.com/reel/C.../</code>).</li>
              <li>Paste the link into the search bar at BaixarReels.</li>
              <li>Click <strong>Download MP4</strong> to store the high-definition video directly onto your computer.</li>
            </ol>
          </section>

          {/* Legal / Fair Use Notice */}
          <div className="p-4 rounded-xl bg-[#141414] border border-[#27272a] text-xs text-zinc-400 space-y-1">
            <div className="flex items-center gap-2 text-white font-mono font-semibold">
              <ShieldCheck className="w-4 h-4 text-lime" />
              <span>Ethical Use &amp; Copyright Notice</span>
            </div>
            <p>
              BaixarReels is intended for personal offline archiving, educational analysis, and creator backups. Always respect intellectual property rights and seek permission from creators prior to redistributing content commercially.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <Link href="/en/instagram" className="text-lime hover:underline font-semibold flex items-center gap-1.5">
              <span>Go to Instagram Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/en/how-to-download-facebook-reels" className="text-zinc-400 hover:text-white transition-colors">
              How to Download Facebook Reels &rarr;
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
