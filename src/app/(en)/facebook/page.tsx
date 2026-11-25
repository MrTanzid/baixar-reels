import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { ShieldCheck, Smartphone, Monitor, Film, Sparkles, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Facebook Reel Downloader | Download Facebook Reels & Videos Online HD MP4",
  description:
    "Free online Facebook Reel downloader. Download Facebook Reels and videos in high definition MP4 without watermarks. Supports fb.watch, /reel/, and /share/r/ links.",
  keywords: [
    "facebook reel downloader",
    "download facebook reels",
    "save facebook reels",
    "fb.watch downloader",
    "facebook video download 1080p",
    "download facebook reels without watermark",
    "facebook reels to mp4",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/facebook",
    languages: {
      en: "https://www.baixarreels.bond/facebook",
      "pt-BR": "https://www.baixarreels.bond/pt/facebook",
      pt: "https://www.baixarreels.bond/pt/facebook",
      "x-default": "https://www.baixarreels.bond/facebook",
    },
  },
  openGraph: {
    title: "Facebook Reel Downloader | Download Facebook Reels & Videos Online HD MP4",
    description:
      "Save Facebook Reels and videos in original HD MP4 without watermarks. 100% free with no login required.",
    url: "https://www.baixarreels.bond/facebook",
    locale: "en_US",
    type: "website",
  },
};

const faqs = [
  {
    question: "How do I copy a Facebook Reel link?",
    answer:
      "In the Facebook app, open the Reel, tap 'Share' in the bottom right corner, and select 'Copy link'. On desktop, simply copy the URL from your browser's address bar.",
  },
  {
    question: "Which Facebook URL formats are supported?",
    answer:
      "We support all public Facebook formats including facebook.com/reel/, mobile share links facebook.com/share/r/, and short redirect links fb.watch.",
  },
  {
    question: "Are Facebook videos downloaded in HD quality?",
    answer:
      "Yes. If the creator uploaded in 720p or 1080p Full HD, our extractor fetches the highest bitrate CDN stream available, preserving original audio and visuals.",
  },
  {
    question: "Is it safe to use this Facebook video downloader?",
    answer:
      "Yes. BaixarReels is web-based and runs entirely in your browser. We never prompt you for login credentials or store personal download logs.",
  },
  {
    question: "Can I download Facebook Reels to an iPhone or Android phone?",
    answer:
      "Yes. The MP4 file downloads seamlessly through your mobile browser and can be saved directly to your Camera Roll or local Downloads folder.",
  },
];

export default function EnglishFacebookPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.baixarreels.bond" },
    { name: "Facebook Reel Downloader", url: "https://www.baixarreels.bond/facebook" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.baixarreels.bond/facebook/#webapp",
        name: "Facebook Reel Downloader - BaixarReels",
        url: "https://www.baixarreels.bond/facebook",
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video Downloader",
        operatingSystem: "All (iOS, Android, Windows, macOS, Linux)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        description:
          "Free online tool to download Facebook Reels and videos in original HD MP4 format.",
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
        "@id": "https://www.baixarreels.bond/facebook/#howto",
        name: "How to Download Facebook Reels and Videos in HD",
        description: "Step-by-step instructions to save Facebook Reels and Watch videos without watermarks.",
        totalTime: "PT1M",
        inLanguage: "en",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Copy the Facebook Video Link",
            text: "In the Facebook app or web browser, open the Reel or video, click Share, and choose 'Copy Link'.",
            url: "https://www.baixarreels.bond/facebook",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Paste URL into BaixarReels",
            text: "Paste the URL into the Facebook downloader input box and click Download.",
            url: "https://www.baixarreels.bond/facebook",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Save Clean MP4 File",
            text: "Select HD or SD quality and save the MP4 video directly to your smartphone or computer.",
            url: "https://www.baixarreels.bond/facebook",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.baixarreels.bond/facebook/#faq",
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
            <span className="text-zinc-300 font-medium">Facebook</span>
          </nav>

          {/* Header */}
          <header className="text-center max-w-3xl mx-auto mb-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141417] text-zinc-200 border border-[#27272a]">
              <FacebookIcon className="w-4 h-4 text-lime" />
              <span>Dedicated Facebook Downloader</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Facebook Reel Downloader
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Download Facebook Reels, watch videos, and mobile clips in original HD MP4 format with crisp audio.
            </p>
          </header>

          {/* Downloader Console */}
          <Downloader
            lang="en"
            initialPlatform="facebook"
            placeholderText="Paste Facebook Reel link (facebook.com/reel/... or fb.watch/...)"
            buttonText="Download Facebook Reel"
            pasteText="Paste"
          />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <Film className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Full Format Support</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Accepts desktop URLs, mobile app share links (/share/r/), and official fb.watch short URLs seamlessly.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Crisp HD Video</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Fetches the direct high-bitrate video stream straight from Meta servers without third-party compression.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold font-mono text-white">Safe &amp; Anonymous</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              100% private. No personal logins or cookies required, eliminating account suspension risks.
            </p>
          </div>
        </div>

        {/* How to Guide */}
        <section className="mb-16 p-6 sm:p-8 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-6 heavy-section-deferred">
          <div className="space-y-1">
            <div className="text-xs font-mono text-lime uppercase font-semibold">User Guide</div>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white">
              How to Download Facebook Reels in 3 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3 p-5 rounded-xl bg-black border border-[#1f1f1f]">
              <div className="flex items-center gap-2 font-mono font-bold text-white text-sm">
                <Smartphone className="w-4 h-4 text-lime" />
                <span>On Mobile (iOS &amp; Android)</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400 leading-relaxed">
                <li>Open the Facebook app and navigate to the Reel.</li>
                <li>Tap <strong>Share</strong> and select <strong>Copy link</strong>.</li>
                <li>Paste the URL into BaixarReels in your mobile browser.</li>
                <li>Tap <strong>Download</strong> to save the MP4 video to your gallery.</li>
              </ol>
            </div>

            <div className="space-y-3 p-5 rounded-xl bg-black border border-[#1f1f1f]">
              <div className="flex items-center gap-2 font-mono font-bold text-white text-sm">
                <Monitor className="w-4 h-4 text-lime" />
                <span>On Desktop (Mac, Windows, Linux)</span>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-xs text-zinc-400 leading-relaxed">
                <li>Browse to Facebook.com and locate the Reel.</li>
                <li>Copy the link from your browser address bar or video options.</li>
                <li>Paste it into the BaixarReels input bar.</li>
                <li>Download your MP4 file in full resolution.</li>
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

        {/* Switch to Instagram Downloader Link */}
        <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400">
          <span>Looking to download Instagram Reels?</span>
          <Link
            href="/instagram"
            className="inline-flex items-center gap-1.5 text-lime hover:underline font-semibold"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
            <span>Switch to Instagram Reel Downloader &rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
