import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { Check, Lock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels do Facebook Grátis e Online | BaixarReels",
  description:
    "Veja como baixar vídeos do Facebook Reels online. Cole o link e verifique as opções de download disponíveis de forma rápida, segura e gratuita.",
  alternates: {
    canonical: "https://www.baixarreels.bond/facebook",
  },
  openGraph: {
    title: "Baixar Reels do Facebook Grátis e Online | BaixarReels",
    description:
      "Baixe vídeos do Facebook Reels online de maneira rápida, fácil e sem necessidade de cadastro.",
    url: "https://www.baixarreels.bond/facebook",
    locale: "pt_BR",
    type: "website",
  },
};

const facebookFaqs = [
  {
    question: "Como copiar o link de um Reel no Facebook?",
    answer:
      "No app do Facebook, abra o Reel desejado, toque no botão 'Compartilhar' (ícone de seta) e selecione 'Copiar link'. No computador, basta copiar a URL da barra do navegador.",
  },
  {
    question: "Quais links do Facebook são aceitos?",
    answer:
      "Suportamos links do tipo facebook.com/reel/, links móveis /share/r/ e links curtos oficiais fb.watch.",
  },
  {
    question: "Posso baixar Reels de perfis ou grupos privados?",
    answer:
      "Não. Processamos exclusivamente Reels com configuração de privacidade pública, sem violar as regras de acesso das contas.",
  },
  {
    question: "Preciso fazer login na minha conta do Facebook?",
    answer:
      "Não. O BaixarReels não requer nenhuma credencial de login ou senha para funcionar.",
  },
];

export default function FacebookPage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Downloader with TTech Ambient Grid & Glow */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <FacebookIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Facebook Reels Downloader</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Baixar Reels do Facebook.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Baixe vídeos do Facebook Reels online de maneira rápida e fácil. Salve conteúdos públicos em MP4 diretamente no seu smartphone ou computador.
          </p>

          <div className="w-full pt-2">
            <Downloader
              initialPlatform="facebook"
              placeholderText="Cole o link do Facebook Reel (ex: facebook.com/reel/...)"
            />
          </div>
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-16 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-mono text-white">
                Instruções de download
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p>
                  1. <strong className="text-zinc-200">Copie o link:</strong> No Facebook, toque em Compartilhar no Reel e selecione <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong className="text-zinc-200">Cole no BaixarReels:</strong> Insira a URL copiada no campo de busca acima.
                </p>
                <p>
                  3. <strong className="text-zinc-200">Conclua o download:</strong> Clique em <em className="text-[#a7f432]">Baixar</em> para salvar o arquivo de vídeo MP4 em alta resolução.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-facebook"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#a7f432] hover:underline transition-colors"
                >
                  <span>Ver tutorial completo para Facebook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#0c0c0c] p-6 rounded-2xl border border-[#1f1f1f] space-y-4 shadow-sm">
              <div className="text-xs font-bold uppercase font-mono tracking-wider text-[#a7f432]">
                Recursos para Facebook
              </div>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Reconhecimento automático de links móveis (<code>/share/r/</code>)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Download direto no formato universal MP4</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Compatível com Android, iOS, Windows e macOS</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Sem login: total proteção da sua conta</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross link to Instagram */}
      <section className="py-10 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">
              Precisa baixar vídeos do Instagram?
            </div>
            <div className="text-xs text-zinc-400">
              Ferramenta otimizada para Reels públicos da rede social.
            </div>
          </div>
          <Link
            href="/instagram"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-[#a7f432]/40 text-zinc-200 hover:text-[#a7f432] text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <InstagramIcon className="w-4 h-4 text-[#a7f432]" />
            <span>Acessar baixador de Instagram</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={facebookFaqs}
        title="Dúvidas sobre Facebook Reels"
        description="Perguntas frequentes sobre o download de vídeos e Reels do Facebook."
      />
    </div>
  );
}
