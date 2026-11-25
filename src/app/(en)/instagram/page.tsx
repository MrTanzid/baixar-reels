import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { ShieldCheck, Smartphone, Monitor, Sparkles, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Instagram Reel Downloader | Download Instagram Reels 1080p Full HD MP4",
  description:
    "Free online Instagram Reel downloader. Save Instagram Reels in 1080p Full HD MP4 with synchronized audio and no watermarks. Works on iPhone, Android, and PC.",
  keywords: [
    "instagram reel downloader",
    "download instagram reels",
    "save instagram reels",
    "instagram video download 1080p",
    "download instagram reels without watermark",
    "instagram reels to mp4",
    "save reels to camera roll",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/instagram",
    languages: {
      en: "https://www.baixarreels.bond/instagram",
      "pt-BR": "https://www.baixarreels.bond/pt/instagram",
      pt: "https://www.baixarreels.bond/pt/instagram",
      "x-default": "https://www.baixarreels.bond/instagram",
    },
  },
  openGraph: {
    title: "Instagram Reel Downloader | Download Instagram Reels 1080p Full HD MP4",
    description:
      "Save Instagram Reels in original 1080p Full HD with audio. 100% free with no login required.",
    url: "https://www.baixarreels.bond/instagram",
    locale: "en_US",
    type: "website",
  },
};

const faqs = [
  {
    question: "How do I copy an Instagram Reel link?",
    answer:
      "Open the Instagram app or website, navigate to the Reel, tap the Share icon (paper airplane), and select 'Copy Link'.",
  },
  {
    question: "Does BaixarReels preserve 1080p resolution and stereo audio?",
    answer:
      "Yes. Our extractor queries the original CDN media endpoint to deliver up to 1080p Full HD resolution and 48 kHz AAC audio without re-encoding.",
  },
  {
    question: "How do I save Instagram Reels directly to my iPhone Camera Roll?",
    answer:
      "Open Safari, paste the link on BaixarReels, and tap download. Once the MP4 loads, tap the Share button in Safari and choose 'Save Video' to place it directly in your iOS Photos app.",
  },
  {
    question: "Is there any watermark added to the video?",
    answer:
      "No. We never overlay logos, stamps, or watermarks. You receive the exact original video as uploaded by the creator.",
  },
  {
    question: "Can I download Reels from private accounts?",
    answer:
      "No. To respect user privacy and security protocols, BaixarReels only processes public posts accessible without account authentication.",
  },
];

export default function EnglishInstagramPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.baixarreels.bond" },
    { name: "Instagram Reel Downloader", url: "https://www.baixarreels.bond/instagram" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.baixarreels.bond/instagram/#webapp",
        name: "Instagram Reel Downloader - BaixarReels",
        url: "https://www.baixarreels.bond/instagram",
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video Downloader",
        operatingSystem: "All (iOS, Android, Windows, macOS, Linux)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        description:
          "Free online Instagram Reel Downloader to save Reels in 1080p MP4 without watermarks.",
        inLanguage: "en",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "HowTo",
        "@id": "https://www.baixarreels.bond/instagram/#howto",
        name: "How to Download Instagram Reels in 1080p MP4",
        description: "Step-by-step instructions to save Instagram Reels with audio and no watermark.",
        totalTime: "PT1M",
        inLanguage: "en",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy the Reel Link",
            text: "Open the Instagram app or website, find the Reel, tap the Share icon, and select 'Copy Link'.",
            url: "https://www.baixarreels.bond/instagram",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Paste URL into BaixarReels",
            text: "Paste the copied URL into the Instagram downloader search bar above and click Download.",
            url: "https://www.baixarreels.bond/instagram",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Save Clean MP4 File",
            text: "Download the uncompressed 1080p Full HD MP4 file directly to your camera roll or downloads folder.",
            url: "https://www.baixarreels.bond/instagram",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.baixarreels.bond/instagram/#faq",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Full-Viewport Hero & Downloader */}
      <section className="min-h-[calc(100svh-8.5rem-env(safe-area-inset-bottom,0px))] md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-8 sm:py-12 border-b border-[#1f1f23]">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
            <Link href="/" className="hover:text-lime transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-300 font-medium">Instagram</span>
          </nav>

          {/* Header */}
          <header className="text-center max-w-3xl mx-auto mb-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141417] text-zinc-200 border border-[#27272a]">
              <InstagramIcon className="w-4 h-4 text-lime" />
              <span>Dedicated Instagram Downloader</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Instagram Reel Downloader
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Extract and download high-definition Instagram Reels in original 1080p MP4 format with synchronized audio.
            </p>
          </header>

          {/* Downloader Console */}
          <Downloader
            lang="en"
            initialPlatform="instagram"
            placeholderText="Paste Instagram Reel link (e.g. instagram.com/reel/...)"
            buttonText="Download Instagram Reel"
            pasteText="Paste"
          />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Original 1080p Quality</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Downloads the uncompressed video file directly from Instagram&apos;s CDN without quality loss or resolution downscaling.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Zero Watermark</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              No intrusive logos, usernames, or stamps added to your video. You receive the exact visual output published by the creator.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <Smartphone className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Universal Compatibility</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Seamless operation across Safari on iOS, Chrome on Android, and desktop browsers on macOS and Windows.
            </p>
          </div>
        </div>

        {/* How to Guide Tabs */}
        <section className="mb-16 p-6 sm:p-8 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-6 heavy-section-deferred">
          <div className="space-y-1">
            <div className="text-xs font-mono text-lime uppercase font-semibold">Step-by-Step Tutorial</div>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white">
              How to Save Instagram Reels on Any Device
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3 p-5 rounded-xl bg-black border border-[#1f1f1f]">
              <div className="flex items-center gap-2 font-mono font-bold text-white text-sm">
                <Smartphone className="w-4 h-4 text-lime" />
                <span>On iPhone and Android</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400 leading-relaxed">
                <li>Open the Instagram app and find the Reel you want to save.</li>
                <li>Tap the <strong>Share</strong> button and tap <strong>Copy link</strong>.</li>
                <li>Open your mobile browser and paste the link into BaixarReels.</li>
                <li>Tap <strong>Download</strong> and save the MP4 directly to your device.</li>
              </ol>
            </div>

            <div className="space-y-3 p-5 rounded-xl bg-black border border-[#1f1f1f]">
              <div className="flex items-center gap-2 font-mono font-bold text-white text-sm">
                <Monitor className="w-4 h-4 text-lime" />
                <span>On PC, Mac, and Chromebook</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400 leading-relaxed">
                <li>Visit Instagram in your web browser and open the Reel.</li>
                <li>Copy the URL from your browser address bar.</li>
                <li>Paste the URL into BaixarReels and press Enter.</li>
                <li>Choose your preferred resolution and download immediately.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14 space-y-4 heavy-section-deferred">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-lime" />
            <h2 className="text-lg font-bold font-mono text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={faq.question}
                open={i === 0}
                className="group rounded-xl bg-[#0c0c0c] border border-[#1f1f23] text-xs sm:text-sm"
              >
                <summary className="min-h-[48px] px-4 py-3.5 font-mono font-bold text-white cursor-pointer list-none flex items-center justify-between gap-4 select-none">
                  <span className="leading-snug">{faq.question}</span>
                  <span className="text-lime group-open:rotate-180 transition-transform shrink-0 text-xs">▼</span>
                </summary>
                <p className="px-4 pb-4 pt-2.5 text-zinc-400 leading-relaxed border-t border-[#1f1f23]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Switch to Facebook Downloader Link */}
        <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <span>Looking to download Facebook videos?</span>
          <Link
            href="/facebook"
            className="inline-flex items-center gap-1.5 text-lime hover:underline font-semibold"
          >
            <FacebookIcon className="w-3.5 h-3.5" />
            <span>Switch to Facebook Reel Downloader &rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
