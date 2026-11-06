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
import { Check, ChevronDown, ShieldCheck, Zap, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD",
  description:
    "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Rápido, seguro e sem cadastro. Compatível com Android, iPhone e PC.",
  alternates: {
    canonical: "https://www.baixarreels.bond",
  },
  openGraph: {
    title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD",
    description:
      "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. 100% grátis e rápido.",
    url: "https://www.baixarreels.bond",
    locale: "pt_BR",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION (Above The Fold Sells Immediately · Lazy-Friendly · Punchy) */}
      <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex flex-col justify-between items-center py-6 sm:py-10 border-b border-[#1f1f1f]">
        {/* Subtle dot grid pattern */}
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
        {/* Ambient volt lime glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[420px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        {/* Top spacer */}
        <div className="w-full h-1 sm:h-2" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6 my-auto">
          {/* Objections handled upfront */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <span>100% Grátis · Sem Marca d&apos;Água · Sem Pedir Senha</span>
          </div>

          {/* Specific, punchy headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            Baixe qualquer Reel em MP4 no celular ou PC.
          </h1>

          {/* Benefit-first subtitle written for lazy people */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Cole o link do Instagram ou Facebook. Receba o vídeo limpo em 1080p Full HD com áudio sincronizado em menos de 2 segundos.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full max-w-5xl mx-auto pt-2">
            <Downloader className="w-full max-w-5xl mx-auto" />
          </div>

          {/* 3 Quick Proof Points right next to the console */}
          <div className="w-full max-w-5xl mx-auto pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold">Sem marca d&apos;água</div>
                <div className="text-zinc-400">Vídeo 100% limpo original</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold">Áudio integrado</div>
                <div className="text-zinc-400">Trilha sonora estéreo sincronizada</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold">Sem cadastro</div>
                <div className="text-zinc-400">Não pede e-mail nem login</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-4 pb-1 relative z-10 flex flex-col items-center gap-1 text-zinc-500 font-mono text-[11px] animate-pulse">
          <span className="tracking-wider uppercase text-[10px]">Role para ver como funciona</span>
          <ChevronDown className="w-4 h-4 text-[#a7f432]" />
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
