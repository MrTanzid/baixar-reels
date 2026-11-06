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
      {/* Hero & Downloader */}
      <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-5">
            <FacebookIcon className="w-3.5 h-3.5 opacity-70" />
            <span>Facebook Reels</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100 leading-[1.12] mb-4">
            Baixar Reels do Facebook.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
            Baixe vídeos do Facebook Reels online de maneira rápida e fácil. Salve conteúdos públicos em MP4 diretamente no seu smartphone ou computador.
          </p>

          <Downloader
            initialPlatform="facebook"
            placeholderText="Cole o link do Facebook Reel (ex: facebook.com/reel/...)"
          />
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-12 bg-zinc-950/70 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-zinc-100">
                Instruções de download
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p>
                  1. <strong>Copie o link:</strong> No Facebook, toque em Compartilhar no Reel e selecione <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong>Cole no BaixarReels:</strong> Insira a URL copiada no campo de busca acima.
                </p>
                <p>
                  3. <strong>Conclua o download:</strong> Clique em <em>Baixar</em> para salvar o arquivo de vídeo MP4 em alta resolução.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-facebook"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-blue-400 transition-colors"
                >
                  <span>Ver guia completo para Facebook</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="bg-zinc-900/60 p-5 rounded-xl border border-zinc-800/90 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Recursos para Facebook
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Reconhecimento automático de links móveis (<code>/share/r/</code>)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Download direto no formato universal MP4</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Compatível com Android, iOS, Windows e macOS</span>
                </li>
                <li className="flex items-start gap-2">
                  <Lock className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Sem login: total proteção da sua conta</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross link to Instagram */}
      <section className="py-8 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-zinc-100">
              Precisa baixar vídeos do Instagram?
            </div>
            <div className="text-xs text-zinc-400">
              Ferramenta otimizada para Reels públicos da rede social.
            </div>
          </div>
          <Link
            href="/instagram"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs font-medium transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5" />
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
