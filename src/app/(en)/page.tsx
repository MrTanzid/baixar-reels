import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import {
  WorkflowPipeline,
  PlatformShowcase,
  DeviceSwitcher,
  ComparisonLedger,
  InteractiveFAQ,
} from "@/components/home-interactive-sections";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Reels Downloader | Download Instagram & Facebook Reels 1080p HD",
  description:
    "Download Instagram Reels and Facebook Reels online in original 1080p Full HD MP4 without watermarks. Fast, secure, and 100% free with no login required.",
  keywords: [
    "reels downloader",
    "download instagram reels",
    "instagram reel downloader",
    "facebook reel downloader",
    "download facebook reels",
    "download reels without watermark",
    "save instagram reels 1080p",
    "reels to mp4",
    "free reel saver online",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond",
    languages: {
      en: "https://www.baixarreels.bond",
      "pt-BR": "https://www.baixarreels.bond/pt",
      pt: "https://www.baixarreels.bond/pt",
      "x-default": "https://www.baixarreels.bond",
    },
  },
  openGraph: {
    title: "Free Reels Downloader | Download Instagram & Facebook Reels 1080p HD",
    description:
      "Save Instagram and Facebook Reels in full 1080p HD MP4 with synchronized audio. 100% free, no watermark, no software required.",
    url: "https://www.baixarreels.bond",
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishHomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. FOCUSED HERO CONSOLE (Full-Viewport Fit, Mobile & Desktop) */}
      <section className="relative min-h-[calc(100svh-8.5rem-env(safe-area-inset-bottom,0px))] md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-8 sm:py-12 border-b border-[#1f1f23] bg-black">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08] max-w-4xl mx-auto [text-wrap:balance]">
            Download any Reel in MP4 on mobile or desktop.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Paste an Instagram or Facebook link to save the original 1080p Full HD video with synchronized stereo audio, zero watermarks, and no account login.
          </p>

          <div className="w-full max-w-4xl mx-auto pt-2">
            <Downloader
              lang="en"
              className="w-full"
              placeholderText="Paste Instagram Reel or Facebook Reel URL..."
              buttonText="Download MP4 Video"
              pasteText="Paste"
            />
          </div>

          {/* Hairline-separated Proof Strip */}
          <div className="w-full max-w-3xl mx-auto pt-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f23] text-xs text-zinc-300">
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>Zero watermarks</span>
            </div>
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2 font-mono tabular-nums">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>1080p MP4 · AAC 48 kHz</span>
            </div>
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>100% Free · No Login</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-STEP PIPELINE + TRUE 9:16 SPECIMEN */}
      <WorkflowPipeline lang="en" />

      {/* 3. PLATFORM SPOTLIGHT */}
      <PlatformShowcase lang="en" />

      {/* 4. DEVICE SWITCHER */}
      <DeviceSwitcher lang="en" />

      {/* 5. COMPARISON LEDGER */}
      <ComparisonLedger lang="en" />

      {/* 6. AEO TECHNICAL SPECS & TROUBLESHOOTING INDEX */}
      <section className="py-18 sm:py-22 bg-black border-b border-[#1f1f23] heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              What BaixarReels delivers on every download
            </h2>
            <p className="aeo-answer text-sm sm:text-base text-zinc-400 leading-relaxed">
              BaixarReels downloads public Instagram and Facebook Reels directly in your browser as 1080×1920 Full HD MP4 (H.264/AVC) files with synchronized 48 kHz stereo AAC audio, optional HD JPG cover thumbnail extraction, one-click caption copy, zero watermarks, and no account login.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f23] border-y border-[#1f1f23] font-mono tabular-nums">
            <div className="py-5 pr-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Max Resolution</dt>
              <dd className="text-sm sm:text-base font-bold text-white">1080×1920 Full HD</dd>
            </div>
            <div className="py-5 px-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Video &amp; Audio</dt>
              <dd className="text-sm sm:text-base font-bold text-white">MP4 H.264 · AAC 48 kHz</dd>
            </div>
            <div className="py-5 px-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Extras Included</dt>
              <dd className="text-sm sm:text-base font-bold text-white">Cover JPG · Copy Caption</dd>
            </div>
            <div className="py-5 pl-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Privacy</dt>
              <dd className="text-sm sm:text-base font-bold text-lime">TLS 1.3 · No Login</dd>
            </div>
          </dl>

          <div className="divide-y divide-[#1f1f23] border-b border-[#1f1f23]">
            <Link
              href="/blog/instagram-reel-download-button-missing-how-to-save"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Download button missing on Reels? 6 reasons &amp; fixes
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Troubleshoot creator toggles, private accounts, and iOS Files vs. Camera Roll saves.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              href="/blog/why-downloaded-instagram-reels-have-no-audio"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Downloaded Reel has no sound? How to fix muted MP4s
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Understand split DASH streams, licensed music locks, and iPhone Safari audio playback.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              href="/blog/how-to-download-facebook-reels-fb-watch-share-links"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Save /share/r/, Watch &amp; fb.watch Facebook links in HD
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Convert mobile Facebook share redirects and Watch URLs into clean HD or SD MP4 files.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <InteractiveFAQ lang="en" />
    </div>
  );
}
