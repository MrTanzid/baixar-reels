import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import {
  Check,
  Zap,
  ShieldCheck,
  Smartphone,
  Download,
  Copy,
  Sparkles,
  HelpCircle,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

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
    canonical: "https://www.baixarreels.bond/en",
    languages: {
      "pt-BR": "https://www.baixarreels.bond",
      "pt": "https://www.baixarreels.bond",
      "en": "https://www.baixarreels.bond/en",
      "x-default": "https://www.baixarreels.bond",
    },
  },
  openGraph: {
    title: "Free Reels Downloader | Download Instagram & Facebook Reels 1080p HD",
    description:
      "Save Instagram and Facebook Reels in full 1080p HD MP4 with synchronized audio. 100% free, no watermark, no software required.",
    url: "https://www.baixarreels.bond/en",
    locale: "en_US",
    type: "website",
  },
};

const faqs = [
  {
    q: "Is downloading Instagram and Facebook Reels free on BaixarReels?",
    a: "Yes. BaixarReels is completely free with no limits, no subscription tiers, and no registration required. You can save as many public Reels as you need.",
  },
  {
    q: "Does the downloaded video have a watermark?",
    a: "No. Unlike other platforms, our utility extracts the raw, high-bitrate video stream directly from official CDNs, delivering pristine MP4 files without any added watermark or compression.",
  },
  {
    q: "Can I download Reels on iPhone, iPad, and Android?",
    a: "Yes. BaixarReels runs directly in mobile browsers including Safari, Chrome, and Samsung Internet. The MP4 file downloads straight to your device's Camera Roll or Downloads folder.",
  },
  {
    q: "Do I need to enter my Instagram or Facebook password?",
    a: "Never. We do not require any login credentials or account access. You simply paste the public link to fetch the media stream.",
  },
  {
    q: "What video quality and format are provided?",
    a: "We extract the maximum quality published by the creator, up to 1080p Full HD at 60 fps with 48 kHz stereo AAC audio encoded in standard H.264 MP4 format.",
  },
];

export default function EnglishHomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.baixarreels.bond/en/#webapp",
        name: "BaixarReels",
        url: "https://www.baixarreels.bond/en",
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video Downloader",
        operatingSystem: "All (iOS, Android, Windows, macOS, Linux)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        description:
          "Free online utility to download Instagram Reels and Facebook Reels in original 1080p Full HD MP4 without watermarks.",
        inLanguage: "en",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        parentOrganization: {
          "@type": "Organization",
          name: "TTech",
          url: "https://www.ttech.bond",
        },
      },
      {
        "@type": "HowTo",
        "@id": "https://www.baixarreels.bond/en/#howto",
        name: "How to Download Instagram & Facebook Reels in MP4",
        description: "Step-by-step instructions to save high definition 1080p Reels without watermarks on mobile or desktop.",
        totalTime: "PT1M",
        inLanguage: "en",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy the Link",
            text: "Open Instagram or Facebook, find the public Reel, tap the Share icon, and select 'Copy Link'.",
            url: "https://www.baixarreels.bond/en",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Paste & Fetch",
            text: "Paste the URL into the BaixarReels downloader console. Our system resolves the raw CDN video stream.",
            url: "https://www.baixarreels.bond/en",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Download MP4",
            text: "Click the Download button to save the clean 1080p Full HD MP4 file with stereo audio directly to your device.",
            url: "https://www.baixarreels.bond/en",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.baixarreels.bond/en/#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[100svh] sm:min-h-[calc(100vh-4rem)] flex flex-col justify-between items-center py-6 sm:py-10 border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[420px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="w-full h-1 sm:h-2" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6 my-auto">
          {/* Objections handled upfront */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            <span>100% Free · No Watermark · No Login Required</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            Download Any Reel in MP4 on Mobile or PC.
          </h1>

          {/* Hero Subtitle */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Paste an Instagram or Facebook link. Get the clean 1080p Full HD video with synchronized stereo audio in under 2 seconds.
          </p>

          {/* Downloader Console */}
          <div className="pt-2">
            <Downloader
              lang="en"
              placeholderText="Paste Instagram Reel or Facebook Reel URL..."
              buttonText="Download MP4 Video"
              pasteText="Paste"
            />
          </div>

          {/* Quick Platform Selectors */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
            <Link
              href="/en/instagram"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c0c0c] hover:bg-[#141414] border border-[#1f1f1f] hover:border-lime/40 text-zinc-300 hover:text-white transition-all shadow-xs"
            >
              <InstagramIcon className="w-4 h-4 text-lime" />
              <span>Instagram Reels Downloader</span>
            </Link>
            <Link
              href="/en/facebook"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0c0c0c] hover:bg-[#141414] border border-[#1f1f1f] hover:border-lime/40 text-zinc-300 hover:text-white transition-all shadow-xs"
            >
              <FacebookIcon className="w-4 h-4 text-lime" />
              <span>Facebook Reels Downloader</span>
            </Link>
          </div>
        </div>

        {/* Bottom Metrics Pill Bar */}
        <div className="w-full max-w-5xl mx-auto px-4 pt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-[#0c0c0c]/80 border border-[#1f1f1f] backdrop-blur-md text-xs font-mono text-zinc-400">
            <div className="flex items-center justify-center gap-2 py-1 text-center">
              <Zap className="w-3.5 h-3.5 text-lime" />
              <span>Under 2s Speed</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1 text-center">
              <Sparkles className="w-3.5 h-3.5 text-lime" />
              <span>1080p Full HD</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-lime" />
              <span>Zero Tracking</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1 text-center">
              <Smartphone className="w-3.5 h-3.5 text-lime" />
              <span>iOS &amp; Android</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps Pipeline */}
      <section className="py-20 border-b border-[#1f1f1f] bg-black heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
              <span>How It Works</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">
              Save Any Reel in 3 Simple Steps
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              No software installation, no browser extensions, and no registration required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 relative overflow-hidden group hover:border-lime/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-bold font-mono text-white flex items-center gap-2">
                <Copy className="w-4 h-4 text-lime" />
                <span>Copy the Link</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Open Instagram or Facebook, tap the Share icon on any public Reel, and select &quot;Copy Link&quot;.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 relative overflow-hidden group hover:border-lime/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-bold font-mono text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-lime" />
                <span>Paste &amp; Fetch</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Paste the URL into the input field above. Our engine instantly queries the official CDN stream.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 relative overflow-hidden group hover:border-lime/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-bold font-mono text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-lime" />
                <span>Download MP4</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Click download to save the uncompressed 1080p MP4 directly into your Camera Roll or local storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison Ledger */}
      <section className="py-20 border-b border-[#1f1f1f] bg-[#0c0c0c] heavy-section-deferred">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">
              Why Choose BaixarReels?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Built as part of the TTech ecosystem with strict privacy and maximum speed.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#1f1f1f] bg-black text-xs font-mono">
            <div className="grid grid-cols-12 p-3.5 bg-[#141414] border-b border-[#1f1f1f] text-zinc-400 font-semibold">
              <div className="col-span-6 sm:col-span-5">Feature</div>
              <div className="col-span-3 sm:col-span-4 text-lime">BaixarReels</div>
              <div className="col-span-3 text-zinc-500">Screen Recording</div>
            </div>

            {[
              { feat: "Video Resolution", us: "1080p Full HD Original", other: "Compromised (720p)" },
              { feat: "Audio Quality", us: "Direct 48 kHz AAC Stereo", other: "Mic Noise / Ambient Distortion" },
              { feat: "Watermark & UI Overlay", us: "Clean Video Stream Only", other: "Captures Likes & Buttons" },
              { feat: "Speed", us: "Under 2 Seconds", other: "Requires Watching Entire Video" },
              { feat: "Privacy & Account", us: "No Login Required", other: "N/A" },
            ].map((row, idx) => (
              <div
                key={row.feat}
                className={`grid grid-cols-12 p-3.5 border-b border-[#1f1f1f] items-center ${
                  idx % 2 === 0 ? "bg-black" : "bg-[#0c0c0c]"
                }`}
              >
                <div className="col-span-6 sm:col-span-5 text-zinc-300 font-medium">{row.feat}</div>
                <div className="col-span-3 sm:col-span-4 text-lime flex items-center gap-1.5 font-semibold">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{row.us}</span>
                </div>
                <div className="col-span-3 text-zinc-500">{row.other}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-b border-[#1f1f1f] bg-black heavy-section-deferred">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">
              Questions &amp; Answers
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] open:border-lime/30 transition-all text-xs"
              >
                <summary className="font-mono font-bold text-white cursor-pointer select-none list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-lime group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-3 text-zinc-400 leading-relaxed pt-2 border-t border-[#1f1f1f]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* TTech Network Banner */}
      <section className="py-12 bg-[#0c0c0c]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <p className="text-xs font-mono text-zinc-500">Part of the TTech Network</p>
          <div className="p-6 rounded-2xl bg-black border border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left space-y-1">
              <div className="font-mono font-bold text-white text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                <span>Need video aspect ratio calculators or media tools?</span>
              </div>
              <p className="text-xs text-zinc-400">
                Explore 430+ client-side calculators, converters, and utilities on TTech.
              </p>
            </div>
            <a
              href="https://www.ttech.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime text-black font-bold font-mono text-xs hover:bg-[#bbf758] transition-all shrink-0 cursor-pointer shadow-[0_0_15px_rgba(167,244,50,0.2)]"
            >
              <span>Visit ttech.bond</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

