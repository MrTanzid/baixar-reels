import React from "react";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { ArrowRight, ShieldCheck, Zap, Lock, Smartphone } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Central Downloader Deck with TTech Ambient Grid & Glow */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f1f]">
        {/* Subtle dot grid pattern matching ttech.bond */}
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        {/* Ambient volt lime glow matching ttech.bond */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[320px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-5">
          {/* TTech-style utility badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <span>Processamento direto · 100% online · Sem cadastro</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Baixar Reels do Instagram e Facebook.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Cole a URL de um Reel público para obter o arquivo de vídeo original em MP4 com áudio sincronizado e alta definição.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full pt-2">
            <Downloader />
          </div>
        </div>
      </section>

      {/* Quick Platform Access */}
      <section className="py-12 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram Card */}
            <Link
              href="/instagram"
              className="group p-5 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] hover:bg-[#0f140f]/60 hover:border-[#a7f432]/40 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#a7f432]/50 transition-all">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold font-mono text-zinc-100 flex items-center gap-1 group-hover:text-[#a7f432] transition-colors">
                  <span>Reels do Instagram</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Compatível com links padrão <code>/reel/</code> e <code>/reels/</code>. Áudio original integrado.
                </p>
              </div>
            </Link>

            {/* Facebook Card */}
            <Link
              href="/facebook"
              className="group p-5 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] hover:bg-[#0f140f]/60 hover:border-[#a7f432]/40 hover:shadow-[0_8px_30px_rgba(167,244,50,0.06)] transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#a7f432]/50 transition-all">
                <FacebookIcon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold font-mono text-zinc-100 flex items-center gap-1 group-hover:text-[#a7f432] transition-colors">
                  <span>Reels do Facebook</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Suporta URLs diretas e links de compartilhamento mobile (<code>fb.watch</code> e <code>/share/r/</code>).
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works: 3-Step Clear Workflow */}
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Fluxo simples
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Como baixar vídeos em 3 etapas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] font-mono text-xs font-bold text-[#a7f432] flex items-center justify-center shadow-xs">
                01
              </div>
              <h3 className="text-sm font-semibold text-white">
                Copie o link do Reel
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                No app do Instagram ou Facebook, toque em Compartilhar e selecione Copiar Link.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] font-mono text-xs font-bold text-[#a7f432] flex items-center justify-center shadow-xs">
                02
              </div>
              <h3 className="text-sm font-semibold text-white">
                Cole no campo de busca
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Insira a URL na caixa acima. O sistema reconhece a plataforma de forma automática.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] font-mono text-xs font-bold text-[#a7f432] flex items-center justify-center shadow-xs">
                03
              </div>
              <h3 className="text-sm font-semibold text-white">
                Baixe o arquivo MP4
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Clique no botão Baixar para gravar o arquivo no seu smartphone ou computador.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications / Architecture Pillars */}
      <section className="py-16 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Privacidade Absoluta
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sem coleta de senhas, sem cookies de rastreamento e sem armazenamento persistente de mídias.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <Smartphone className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Multiplataforma Nativo
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Otimizado para iOS (Safari), Android (Chrome) e navegadores desktop com download direto.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Resolução Original
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Extração direta do fluxo de mídia permitido com preservação da taxa de quadros e áudio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />
    </div>
  );
}
