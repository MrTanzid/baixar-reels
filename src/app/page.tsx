import React from "react";
import type { Metadata } from "next";
import { Downloader } from "@/components/downloader";
import {
  WorkflowPipeline,
  PlatformShowcase,
  DeviceSwitcher,
  ComparisonLedger,
  InteractiveFAQ,
} from "@/components/home-interactive-sections";
import { Check, ChevronDown, ShieldCheck, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels | Download Instagram & Facebook Reels 1080p HD - Free Online",
  description:
    "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p HD sem marca d'água. Free online Instagram & Facebook Reels Downloader with original audio and fast CDN speed.",
  keywords: [
    "baixar reels",
    "baixar reels instagram",
    "baixar reels facebook",
    "download instagram reels",
    "instagram reel downloader",
    "facebook reel downloader",
    "download facebook reels",
    "reels downloader online",
    "download reels without watermark",
    "salvar reels",
    "reels to mp4",
    "save instagram reels 1080p",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond",
    languages: {
      "pt-BR": "https://www.baixarreels.bond",
      "pt": "https://www.baixarreels.bond",
      "en": "https://www.baixarreels.bond/en",
      "x-default": "https://www.baixarreels.bond",
    },
  },
  openGraph: {
    title: "Baixar Reels | Download Instagram & Facebook Reels 1080p HD - Free Online",
    description:
      "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Fast free online Reels downloader.",
    url: "https://www.baixarreels.bond",
    locale: "pt_BR",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION (Above The Fold Sells Immediately · Lazy-Friendly · Punchy) */}
      <section className="relative overflow-hidden min-h-[100svh] sm:min-h-[calc(100vh-4rem)] flex flex-col justify-between items-center py-6 sm:py-10 border-b border-[#1f1f1f]">
        {/* Subtle dot grid pattern */}
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
        {/* Ambient volt lime glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[420px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        {/* Top spacer */}
        <div className="w-full h-1 sm:h-2" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6 my-auto">
          {/* Objections handled upfront */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            <span>100% Grátis · Free Online Downloader · No Watermark · Sem Senha</span>
          </div>

          {/* Specific, punchy headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            Baixe qualquer Reel em MP4 no celular ou PC.
          </h1>

          {/* Benefit-first subtitle written for lazy people */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Cole o link do Instagram ou Facebook. Save high-resolution 1080p Full HD video with clean stereo audio in under 2 seconds.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full max-w-5xl mx-auto pt-2">
            <Downloader
              className="w-full max-w-5xl mx-auto"
              placeholderText="Cole o link do Reel / Paste Instagram or Facebook Reel URL..."
            />
          </div>

          {/* 3 Quick Proof Points right next to the console */}
          <div className="w-full max-w-5xl mx-auto pt-2 grid grid-cols-3 gap-2 sm:gap-3 text-center sm:text-left">
            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">Sem marca d&apos;água</div>
                <div className="text-zinc-500 sm:text-zinc-400 text-[10px] sm:text-xs hidden sm:block">Vídeo 100% limpo original</div>
              </div>
            </div>

            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">Áudio estéreo</div>
                <div className="text-zinc-500 sm:text-zinc-400 text-[10px] sm:text-xs hidden sm:block">Trilha sonora sincronizada</div>
              </div>
            </div>

            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">100% Grátis</div>
                <div className="text-zinc-500 sm:text-zinc-400 text-[10px] sm:text-xs hidden sm:block">Não pede e-mail nem login</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-4 pb-1 relative z-10 flex flex-col items-center gap-1 text-zinc-500 font-mono text-[11px] animate-pulse">
          <span className="tracking-wider uppercase text-[10px]">Role para ver como funciona</span>
          <ChevronDown className="w-4 h-4 text-lime" />
        </div>
      </section>

      {/* 2. 3-STEP PIPELINE STREAM */}
      <WorkflowPipeline />

      {/* 3. PLATFORM SPOTLIGHT (Instagram vs Facebook) */}
      <PlatformShowcase />

      {/* 4. TACTILE DEVICE SWITCHER (iPhone Safari, Android Chrome, PC) */}
      <DeviceSwitcher />

      {/* 5. COMPARISON LEDGER (BaixarReels vs Spam Sites) */}
      <ComparisonLedger />

      {/* 6. FAQ ACCORDION */}
      <InteractiveFAQ />
    </div>
  );
}
