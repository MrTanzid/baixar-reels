import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ, defaultFaqs } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Smartphone,
  CheckCircle2,
  Download,
  Film,
  Sparkles,
  Layers,
  Monitor,
} from "lucide-react";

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

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Ferramenta online gratuita para baixar Reels e vídeos do Instagram e Facebook em formato MP4 de alta definição (1080p Full HD) sem marca d&apos;água e com áudio original sincronizado.
          </p>

          {/* Main Downloader Console */}
          <div className="w-full pt-2">
            <Downloader />
          </div>

          {/* Quick Answer Block / Featured Snippet Target for Search Engines & GEO */}
          <div className="max-w-2xl mx-auto mt-6 p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] text-left text-xs sm:text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#a7f432] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Como baixar Reels online:</strong> Para baixar Reels do Instagram ou Facebook grátis pelo <span className="text-[#a7f432] font-semibold">BaixarReels</span>, copie o link da publicação pública, cole no campo acima e clique em <strong>Baixar</strong>. O vídeo é processado na resolução máxima original (até 1080p Full HD) e salvo diretamente no celular ou computador sem marca d&apos;água.
            </div>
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
                  Baixe vídeos do Instagram Reels em MP4 1080p com áudio original. Compatível com links <code>/reel/</code> e <code>/reels/</code>.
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
                  Download de Reels e vídeos do Facebook em alta definição. Suporta URLs diretas, <code>fb.watch</code> e links mobile <code>/share/r/</code>.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works: 3-Step Clear Workflow */}
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Passo a Passo
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Como baixar Reels do Instagram e Facebook em 3 etapas
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Processo simplificado sem etapas desnecessárias ou cadastros burocráticos.
            </p>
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
                No app do Instagram ou Facebook, localize o Reel desejado, clique no ícone de compartilhamento e selecione <strong className="text-zinc-300">Copiar Link</strong>.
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
                Abra o <strong className="text-zinc-300">BaixarReels</strong>, cole a URL no campo de entrada e clique em <strong className="text-[#a7f432]">Baixar</strong> para processar o vídeo.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#27272a] font-mono text-xs font-bold text-[#a7f432] flex items-center justify-center shadow-xs">
                03
              </div>
              <h3 className="text-sm font-semibold text-white">
                Salve o arquivo MP4
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Clique no botão de download para gravar o arquivo no seu smartphone (Android ou iPhone) ou na pasta de downloads do PC.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table for Rich Search Queries & Topic Authority */}
      <section className="py-16 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Especificações Técnicas
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Tabela de recursos e compatibilidade do BaixarReels
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Todos os parâmetros técnicos suportados pela nossa infraestrutura de processamento.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#141414] border-b border-[#1f1f1f] font-mono text-zinc-300">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6 font-semibold">Parâmetro</th>
                  <th className="py-3.5 px-4 sm:px-6 font-semibold">Especificação Suportada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f1f1f] text-zinc-300">
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Formato de Saída</td>
                  <td className="py-3 px-4 sm:px-6 font-medium text-white flex items-center gap-2">
                    <Film className="w-3.5 h-3.5 text-[#a7f432]" />
                    <span>MP4 padrão (H.264 + AAC estéreo)</span>
                  </td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Resoluções</td>
                  <td className="py-3 px-4 sm:px-6">1080p (Full HD), 720p (HD) e 480p (SD) conforme disponibilidade do original</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Marca d&apos;Água</td>
                  <td className="py-3 px-4 sm:px-6 text-[#a7f432] font-semibold">100% Sem marca d&apos;água ou selos extras</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Áudio Original</td>
                  <td className="py-3 px-4 sm:px-6">Sincronizado, alta fidelidade original</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Plataformas Suportadas</td>
                  <td className="py-3 px-4 sm:px-6">Instagram (Reels e vídeos) e Facebook (Reels, Watch e vídeos públicos)</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Dispositivos</td>
                  <td className="py-3 px-4 sm:px-6">Android, iPhone (iOS), iPadOS, Windows, macOS, Linux</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Custo & Limite</td>
                  <td className="py-3 px-4 sm:px-6 text-white font-medium">100% Gratuito, sem limites de download</td>
                </tr>
                <tr className="hover:bg-[#141414]/50 transition-colors">
                  <td className="py-3 px-4 sm:px-6 font-mono text-zinc-400">Segurança & Privacidade</td>
                  <td className="py-3 px-4 sm:px-6">HTTPS/SSL, sem registro de senhas, sem cookies de terceiros</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Feature Pillars: Why choose BaixarReels */}
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Diferenciais
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Por que usar o BaixarReels para salvar vídeos?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Projetado para ser a ferramenta de download mais limpa, rápida e confiável da internet.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Privacidade & Segurança
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Não exigimos cadastro, não pedimos sua senha de rede social e não instalamos extensões no seu dispositivo.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <Smartphone className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Otimizado para Celulares
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Interface leve e fluida compatível com Safari no iPhone (iOS) e Google Chrome no Android com download em 1 toque.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#27272a] space-y-2.5 transition-all">
              <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-200">
                Alta Resolução MP4
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Extração direta dos servidores em 1080p Full HD com preservação da taxa de quadros e áudio cristalino.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Device Guides Section */}
      <section className="py-16 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Instruções por Dispositivo
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Como baixar Reels no iPhone, Android e Computador
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Passo a passo rápido adaptado para o sistema operacional do seu aparelho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Smartphone className="w-4 h-4" />
                <span>iPhone / iPad (iOS)</span>
              </div>
              <h3 className="text-sm font-semibold text-white">Salvar na Galeria de Fotos</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Abra o Safari, cole o link no BaixarReels e clique em Baixar. Quando o download terminar, toque no arquivo na barra do Safari, selecione Compartilhar e toque em <strong className="text-zinc-200">&apos;Salvar Vídeo&apos;</strong> para enviar para suas fotos.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Smartphone className="w-4 h-4" />
                <span>Android (Samsung, Xiaomi, etc.)</span>
              </div>
              <h3 className="text-sm font-semibold text-white">Download Direto no Chrome</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                No Google Chrome, cole o link copiado do Instagram ou Facebook. O arquivo MP4 será salvo automaticamente na pasta <strong className="text-zinc-200">Downloads</strong> e ficará visível instantaneamente no app Google Fotos ou na Galeria do aparelho.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Monitor className="w-4 h-4" />
                <span>Computador (PC e Mac)</span>
              </div>
              <h3 className="text-sm font-semibold text-white">Salvar em Alta Resolução</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Copie a URL da barra de endereços do navegador no Instagram ou Facebook web. Cole no BaixarReels e clique em Baixar para salvar o arquivo de vídeo MP4 original diretamente no seu disco rígido.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-mono">
            <Link
              href="/como-baixar-reels-do-instagram"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#141414] border border-[#27272a] text-zinc-300 hover:text-[#a7f432] hover:border-[#a7f432]/40 transition-colors"
            >
              <span>Ver guia completo do Instagram</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/como-baixar-reels-do-facebook"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#141414] border border-[#27272a] text-zinc-300 hover:text-[#a7f432] hover:border-[#a7f432]/40 transition-colors"
            >
              <span>Ver guia completo do Facebook</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ />
    </div>
  );
}
