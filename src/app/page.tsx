import React from "react";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { ArrowRight, ShieldCheck, Zap, Lock, Smartphone } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Central Downloader Deck */}
      <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          {/* Subtle utility badge */}
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>Processamento direto · 100% online · Sem cadastro</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100 leading-[1.12] mb-4">
            Baixar Reels do Instagram e Facebook.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
            Cole a URL de um Reel público para obter o arquivo de vídeo original em MP4 com áudio sincronizado e alta definição.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full">
            <Downloader />
          </div>
        </div>
      </section>

      {/* Quick Platform Access */}
      <section className="py-10 bg-zinc-950/70 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Instagram Card */}
            <Link
              href="/instagram"
              className="group p-5 rounded-xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-700 transition-all flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                <InstagramIcon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold text-zinc-100 flex items-center gap-1 group-hover:text-blue-400 transition-colors">
                  <span>Reels do Instagram</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Compatível com links padrão <code>/reel/</code> e <code>/reels/</code>. Áudio original integrado.
                </p>
              </div>
            </Link>

            {/* Facebook Card */}
            <Link
              href="/facebook"
              className="group p-5 rounded-xl border border-zinc-800/90 bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-700 transition-all flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                <FacebookIcon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold text-zinc-100 flex items-center gap-1 group-hover:text-blue-400 transition-colors">
                  <span>Reels do Facebook</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-50 group-hover:translate-x-0.5 transition-transform" />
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
      <section className="py-14 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">
              Fluxo simples
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100">
              Como baixar vídeos em 3 etapas
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs font-semibold text-zinc-200 flex items-center justify-center">
                01
              </div>
              <h3 className="text-sm font-semibold text-zinc-100">
                Copie o link do Reel
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                No app do Instagram ou Facebook, toque em Compartilhar e selecione Copiar Link.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs font-semibold text-zinc-200 flex items-center justify-center">
                02
              </div>
              <h3 className="text-sm font-semibold text-zinc-100">
                Cole no campo de busca
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Insira a URL na caixa acima. O sistema reconhece a plataforma de forma automática.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs font-semibold text-zinc-200 flex items-center justify-center">
                03
              </div>
              <h3 className="text-sm font-semibold text-zinc-100">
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
      <section className="py-14 bg-zinc-950/70 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/90 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Privacidade Absoluta
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sem coleta de senhas, sem cookies de rastreamento e sem armazenamento persistente de mídias.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/90 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-blue-400" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Multiplataforma Nativo
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Otimizado para iOS (Safari), Android (Chrome) e navegadores desktop com download direto.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/90 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-zinc-300 flex items-center justify-center">
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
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
