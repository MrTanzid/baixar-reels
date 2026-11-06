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
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD",
  description:
    "Baixe Reels do Instagram e Facebook gratuitamente online em MP4 1080p Full HD sem marca d'água. Rápido, seguro e sem cadastro. Compatível com Android, iPhone e PC.",
  alternates: {
    canonical: "https://www.baixarreels.bond",
  },
  openGraph: {
    title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD",
    description:
      "Baixe Reels do Instagram e Facebook gratuitamente online em MP4 1080p Full HD sem marca d'água. 100% grátis e rápido.",
    url: "https://www.baixarreels.bond",
    locale: "pt_BR",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION (Width matched to max-w-6xl with TTech Ambient Grid & Glow) */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f1f]">
        {/* Subtle dot grid pattern matching ttech.bond */}
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        {/* Ambient volt lime glow matching ttech.bond */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[360px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          {/* TTech-style utility badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <span>Processamento direto · 100% online · Sem cadastro</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto">
            Baixar Reels do Instagram e Facebook.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Ferramenta online gratuita para baixar Reels e vídeos do Instagram e Facebook em formato MP4 de alta definição (1080p Full HD) sem marca d&apos;água e com áudio original sincronizado.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full max-w-3xl mx-auto pt-2">
            <Downloader />
          </div>

          {/* Quick Answer Block / Featured Snippet Target for Search Engines & GEO */}
          <div className="max-w-3xl mx-auto mt-6 p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] text-left text-xs sm:text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#a7f432] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Como baixar Reels online:</strong> Para baixar Reels do Instagram ou Facebook grátis pelo <span className="text-[#a7f432] font-semibold">BaixarReels</span>, copie o link da publicação pública, cole no campo acima e clique em <strong>Baixar</strong>. O vídeo é processado na resolução máxima original (até 1080p Full HD) e salvo diretamente no celular ou computador sem marca d&apos;água.
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE INTERACTIVE PIPELINE (Horizontal Stream + Live Terminal Inspector) */}
      <WorkflowPipeline />

      {/* 3. ASYMMETRIC BENTO PLATFORM SPOTLIGHT (Instagram vs Facebook) */}
      <PlatformShowcase />

      {/* 4. INTERACTIVE DEVICE SWITCHER CONSOLE (iPhone Safari vs Android Chrome vs Desktop) */}
      <DeviceSwitcher />

      {/* 5. PERFORMANCE & SECURITY COMPARISON LEDGER (BaixarReels vs Spammy Sites) */}
      <ComparisonLedger />

      {/* 6. ENHANCED CATEGORIZED FAQ ACCORDION (With Rich Schema.org) */}
      <InteractiveFAQ />
    </div>
  );
}
