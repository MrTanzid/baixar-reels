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
  title: "Baixar Reels do Instagram e Facebook Grátis 1080p MP4 | BaixarReels",
  description:
    "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Rápido, seguro, sem cadastro e com áudio original no celular ou PC.",
  keywords: [
    "baixar reels",
    "baixar reels instagram",
    "baixar reels facebook",
    "baixar reels sem marca d'agua",
    "baixar reels mp4",
    "baixar reels hd 1080p",
    "salvar reels",
    "baixar videos do instagram",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/pt",
    languages: {
      en: "https://www.baixarreels.bond",
      "pt-BR": "https://www.baixarreels.bond/pt",
      pt: "https://www.baixarreels.bond/pt",
      "x-default": "https://www.baixarreels.bond",
    },
  },
  openGraph: {
    title: "Baixar Reels do Instagram e Facebook Grátis 1080p MP4 | BaixarReels",
    description:
      "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água e com áudio original.",
    url: "https://www.baixarreels.bond/pt",
    locale: "pt_BR",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. FOCUSED HERO CONSOLE (Full-Viewport Fit, Mobile & Desktop) */}
      <section className="relative min-h-[calc(100svh-8.5rem-env(safe-area-inset-bottom,0px))] md:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-8 sm:py-12 border-b border-[#1f1f23] bg-black">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08] max-w-4xl mx-auto [text-wrap:balance]">
            Baixe qualquer Reel em MP4 no celular ou PC.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed [text-wrap:pretty]">
            Cole o link do Instagram ou Facebook e salve o vídeo original em 1080p Full HD com áudio estéreo sincronizado, sem marca d&apos;água e sem cadastro.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full max-w-4xl mx-auto pt-2">
            <Downloader
              className="w-full"
              placeholderText="Cole o link do Instagram Reel ou Facebook Reel..."
            />
          </div>

          {/* Hairline-separated Proof Strip (No Box Soup) */}
          <div className="w-full max-w-3xl mx-auto pt-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f23] text-xs text-zinc-300">
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>Sem marca d&apos;água</span>
            </div>
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2 font-mono tabular-nums">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>1080p MP4 · AAC 48 kHz</span>
            </div>
            <div className="py-2 sm:py-1 sm:px-4 flex items-center justify-center gap-2">
              <Check className="w-3.5 h-3.5 text-lime shrink-0" />
              <span>100% Grátis · Sem Login</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3-STEP PIPELINE + TRUE 9:16 SPECIMEN */}
      <WorkflowPipeline lang="pt" />

      {/* 3. PLATFORM SPOTLIGHT (Instagram vs Facebook) */}
      <PlatformShowcase lang="pt" />

      {/* 4. TACTILE DEVICE SWITCHER (iPhone Safari, Android Chrome, PC) */}
      <DeviceSwitcher lang="pt" />

      {/* 5. COMPARISON LEDGER */}
      <ComparisonLedger lang="pt" />

      {/* 6. AEO TECHNICAL SPECS & TROUBLESHOOTING INDEX */}
      <section className="py-18 sm:py-22 bg-black border-b border-[#1f1f23] heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              O que o BaixarReels entrega em cada download
            </h2>
            <p className="aeo-answer text-sm sm:text-base text-zinc-400 leading-relaxed">
              O BaixarReels baixa Reels públicos do Instagram e do Facebook no navegador em formato MP4 (H.264/AVC) de até 1080×1920 Full HD (9:16), mantendo áudio estéreo AAC a 48 kHz sincronizado, extração da capa em JPG HD e zero marca d&apos;água ou exigência de login.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1f1f23] border-y border-[#1f1f23] font-mono tabular-nums">
            <div className="py-5 pr-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Resolução Máxima</dt>
              <dd className="text-sm sm:text-base font-bold text-white">1080×1920 Full HD</dd>
            </div>
            <div className="py-5 px-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Vídeo &amp; Áudio</dt>
              <dd className="text-sm sm:text-base font-bold text-white">MP4 H.264 · AAC 48 kHz</dd>
            </div>
            <div className="py-5 px-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Extras Incluídos</dt>
              <dd className="text-sm sm:text-base font-bold text-white">Capa JPG · Copiar Legenda</dd>
            </div>
            <div className="py-5 pl-4 space-y-1">
              <dt className="text-[11px] uppercase tracking-wider text-zinc-400">Privacidade</dt>
              <dd className="text-sm sm:text-base font-bold text-lime">TLS 1.3 · Sem Login · LGPD</dd>
            </div>
          </dl>

          <div className="divide-y divide-[#1f1f23] border-b border-[#1f1f23]">
            <Link
              href="/pt/blog/por-que-nao-consigo-baixar-reels-do-instagram-solucoes"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Botão baixar sumiu no Reels? Veja os 6 motivos e soluções
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Diagnóstico para perfis privados, download desativado pelo criador e links móveis.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              href="/pt/blog/por-que-reels-baixado-fica-sem-audio-como-resolver"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Reel baixado ficou sem som? Como corrigir áudio mudo
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Entenda streams DASH separados, músicas licenciadas e reprodução no iOS Safari.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              href="/pt/blog/como-baixar-capa-thumbnail-reels-instagram-hd"
              className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#09090b] px-3 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-semibold text-white group-hover:text-lime transition-colors">
                  Como baixar a capa (thumbnail) de Reels em HD JPG
                </div>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Salve a imagem de capa limpa em alta resolução sem tirar print da tela.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-lime group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <InteractiveFAQ lang="pt" />
    </div>
  );
}
