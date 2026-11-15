import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { Check, Lock, ArrowRight, Smartphone, Monitor, ShieldCheck, Film, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels do Facebook | Facebook Reel Downloader HD MP4 Online",
  description:
    "Baixe Reels e vídeos do Facebook em alta resolução MP4 sem marca d'água. Free online Facebook Reel Downloader: save public clips and fb.watch links in original HD quality.",
  keywords: [
    "baixar reels facebook",
    "facebook reel downloader",
    "download facebook reels",
    "save facebook reels",
    "baixar reels do facebook",
    "download reels facebook",
    "fb.watch video downloader",
    "download facebook reels without watermark",
    "facebook reels to mp4",
    "salvar reels facebook",
    "baixar reels facebook hd",
    "facebook video download 1080p",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/facebook",
    languages: {
      "pt-BR": "https://www.baixarreels.bond/facebook",
      "pt": "https://www.baixarreels.bond/facebook",
      "en": "https://www.baixarreels.bond/en/facebook",
      "x-default": "https://www.baixarreels.bond/facebook",
    },
  },
  openGraph: {
    title: "Baixar Reels do Facebook | Facebook Reel Downloader HD MP4 Online",
    description:
      "Baixe vídeos e Reels do Facebook online em MP4 sem marca d'água. Free Facebook Reel Downloader HD.",
    url: "https://www.baixarreels.bond/facebook",
    locale: "pt_BR",
    type: "website",
  },
};

const facebookFaqs = [
  {
    question: "Como copiar o link de um Reel no Facebook?",
    answer:
      "No aplicativo do Facebook, abra o Reel desejado, toque no botão 'Compartilhar' (ícone de seta) e selecione 'Copiar link'. No computador, clique com o botão direito no vídeo ou copie a URL diretamente da barra de endereço.",
  },
  {
    question: "Quais links do Facebook são aceitos pelo BaixarReels?",
    answer:
      "Suportamos links do tipo facebook.com/reel/, links de compartilhamento mobile facebook.com/share/r/ e links curtos oficiais fb.watch. Todos os formatos públicos são reconhecidos automaticamente.",
  },
  {
    question: "Os vídeos do Facebook são baixados em alta qualidade (HD)?",
    answer:
      "Sim. Nosso downloader prioriza a versão em Alta Qualidade (HD / 1080p ou 720p) disponibilizada pelo Facebook, entregando o arquivo em formato MP4 limpo.",
  },
  {
    question: "Como salvar vídeos do Facebook no iPhone (iOS)?",
    answer:
      "Cole o link no BaixarReels pelo Safari e toque em Baixar. Quando o arquivo for baixado, abra a pasta de Downloads no Safari, toque no vídeo, selecione Compartilhar e clique em 'Salvar Vídeo' para transferir para o app Fotos.",
  },
  {
    question: "Posso baixar Reels de perfis ou grupos privados do Facebook?",
    answer:
      "Não. Por motivos estritos de segurança e privacidade dos membros, o BaixarReels processa somente Reels e publicações com configuração de privacidade pública.",
  },
  {
    question: "Preciso fazer login na minha conta do Facebook?",
    answer:
      "Não. O BaixarReels nunca solicita credenciais de login, senhas ou tokens de acesso. Você pode baixar vídeos de forma 100% anônima e gratuita.",
  },
];

export default function FacebookPage() {
  return (
    <div className="flex flex-col">
      {/* Breadcrumb Structured Data */}
      <BreadcrumbStructuredData
        items={[
          { name: "Início", url: "https://www.baixarreels.bond" },
          { name: "Facebook Reels", url: "https://www.baixarreels.bond/facebook" },
        ]}
      />
      <HowToStructuredData
        title="Como Baixar Vídeos e Reels do Facebook"
        description="Aprenda o passo a passo para salvar vídeos e Reels do Facebook em formato MP4 de alta definição sem marca d'água."
        totalTime="PT1M"
        steps={[
          {
            name: "Copie o link do Facebook",
            text: "No aplicativo oficial do Facebook ou navegador web, toque em Compartilhar no vídeo ou Reel público e clique em 'Copiar link'.",
            url: "https://www.baixarreels.bond/facebook",
          },
          {
            name: "Cole no BaixarReels",
            text: "Cole a URL (suporta facebook.com/reel/, fb.watch e /share/r/) no campo de busca e clique em Baixar.",
            url: "https://www.baixarreels.bond/facebook",
          },
          {
            name: "Salve o arquivo MP4",
            text: "Escolha a resolução desejada (HD ou SD) e grave o arquivo diretamente no seu celular ou computador.",
            url: "https://www.baixarreels.bond/facebook",
          },
        ]}
      />

      {/* Hero & Downloader with TTech Ambient Grid & Glow (Full Viewport First View + Wide Elements) */}
      <section className="relative overflow-hidden min-h-[100svh] sm:min-h-[calc(100vh-4rem)] flex flex-col justify-between items-center py-6 sm:py-10 border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[420px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        {/* Top spacer */}
        <div className="w-full h-1 sm:h-2" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6 my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            <FacebookIcon className="w-3.5 h-3.5 text-lime" />
            <span>Facebook Reels Downloader</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            Baixe Reels e vídeos do Facebook em alta definição.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Cole a URL da publicação. Salve vídeos e Reels públicos em MP4 HD no smartphone ou PC sem anúncios invasivos e sem pedir senha.
          </p>

          <div className="w-full max-w-5xl mx-auto pt-2">
            <Downloader
              initialPlatform="facebook"
              placeholderText="Cole o link do Facebook Reel (ex: facebook.com/reel/... ou fb.watch/...)"
              className="w-full max-w-5xl mx-auto"
            />
          </div>

          {/* Quick Proof Points */}
          <div className="w-full max-w-5xl mx-auto pt-2 grid grid-cols-3 gap-2 sm:gap-3 text-center sm:text-left">
            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">Sem marca</div>
                <div className="text-zinc-400 text-[10px] sm:text-[11px] hidden sm:block">Vídeo 100% limpo original</div>
              </div>
            </div>

            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <Film className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">HD e SD</div>
                <div className="text-zinc-400 text-[10px] sm:text-[11px] hidden sm:block">Melhor resolução</div>
              </div>
            </div>

            <div className="p-2 sm:p-3.5 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">Gratuito</div>
                <div className="text-zinc-400 text-[10px] sm:text-[11px] hidden sm:block">Sem limites ou cadastro</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-4 pb-1 relative z-10 flex flex-col items-center gap-1 text-zinc-500 font-mono text-[11px] animate-pulse">
          <span className="tracking-wider uppercase text-[10px]">Role para instruções</span>
          <ChevronDown className="w-4 h-4 text-lime" />
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-16 bg-black border-b border-[#1f1f1f] heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="text-xs font-mono font-semibold text-lime uppercase tracking-wider">
                Instruções Práticas
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Como baixar vídeos e Reels do Facebook
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p>
                  1. <strong className="text-zinc-200">Copie o link do Facebook:</strong> No app do Facebook ou navegador web, toque em Compartilhar no vídeo ou Reel público e clique em <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong className="text-zinc-200">Cole no BaixarReels:</strong> Cole a URL (suporta <code>facebook.com/reel/</code>, <code>fb.watch</code> e <code>/share/r/</code>) no campo acima e clique em <strong className="text-lime">Baixar</strong>.
                </p>
                <p>
                  3. <strong className="text-zinc-200">Salve o arquivo MP4:</strong> Escolha a qualidade (HD ou SD) e grave o arquivo diretamente no seu celular ou computador.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-facebook"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-lime hover:underline transition-colors"
                >
                  <span>Ver guia completo com passo a passo ilustrado</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#0c0c0c] p-6 rounded-2xl border border-[#1f1f1f] space-y-4 shadow-sm">
              <div className="text-xs font-bold uppercase font-mono tracking-wider text-lime">
                Compatibilidade Facebook
              </div>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Suporte a links diretos <code>facebook.com/reel/</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Suporte a links móveis <code>facebook.com/share/r/</code> e <code>fb.watch</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Opções de download em Alta Qualidade (HD) e Qualidade Padrão (SD)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Sem marca d&apos;água e com áudio preservado</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Totalmente seguro: sem login ou senha do Facebook</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Device Instructions for Facebook */}
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f] heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-lime uppercase tracking-wider mb-1">
              Guia por Dispositivo
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Salvar Reels do Facebook no Smartphone e PC
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Smartphone className="w-4 h-4" />
                <span>iPhone / iPad (iOS)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Use o Safari para abrir o BaixarReels, cole o link do Facebook e baixe o MP4. Abra o arquivo em Downloads, selecione Compartilhar e clique em <strong className="text-zinc-200">&apos;Salvar Vídeo&apos;</strong> para enviar para a galeria do Fotos.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Smartphone className="w-4 h-4" />
                <span>Android (Chrome)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Cole a URL do Facebook no navegador Chrome. O download inicia de imediato e o vídeo é salvo automaticamente na pasta <strong className="text-zinc-200">Downloads</strong> para assistir offline quando quiser.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Monitor className="w-4 h-4" />
                <span>Computador Desktop</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Copie a URL da publicação na barra de endereços do Facebook web, insira no BaixarReels e faça o download em MP4 HD no Chrome, Firefox ou Edge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross Link to Instagram */}
      <section className="py-10 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">
              Quer baixar vídeos do Instagram Reels?
            </div>
            <div className="text-xs text-zinc-400">
              Processamento rápido para links públicos do Instagram com áudio sincronizado.
            </div>
          </div>
          <Link
            href="/instagram"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-lime/40 text-zinc-200 hover:text-lime text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <InstagramIcon className="w-4 h-4 text-lime" />
            <span>Baixar Reels do Instagram</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={facebookFaqs}
        title="Dúvidas frequentes sobre baixar Reels do Facebook"
        description="Esclarecimentos sobre formatos, segurança, links do Facebook e qualidade de imagem."
      />
    </div>
  );
}
