import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import {
  ShieldCheck,
  CheckCircle,
  Share2,
  Lock,
  Smartphone,
  Sparkles,
} from "lucide-react";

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
      "No aplicativo do Facebook para Android ou iOS, abra o Reel, toque no botão 'Compartilhar' no canto inferior direito e toque em 'Copiar link'. No computador, basta copiar a URL da barra de endereços do navegador.",
  },
  {
    question: "Quais formatos de links do Facebook são suportados?",
    answer:
      "Suportamos links do tipo facebook.com/reel/ID, links móveis m.facebook.com/reel/ID, links de compartilhamento facebook.com/share/r/ID e links curtos oficiais fb.watch.",
  },
  {
    question: "Posso baixar Reels de grupos ou perfis privados do Facebook?",
    answer:
      "Não. Por questões de segurança e proteção de privacidade, o BaixarReels apenas processa vídeos de páginas ou perfis públicos acessíveis a qualquer pessoa.",
  },
  {
    question: "Preciso informar meus dados da conta do Facebook?",
    answer:
      "Nunca. O BaixarReels opera de forma 100% anônima e externa. Jamais solicitamos senhas ou logins da sua conta do Facebook.",
  },
  {
    question: "Os vídeos baixados do Facebook vêm com áudio?",
    answer:
      "Sim. O arquivo MP4 gerado preserva a trilha sonora original do Reel com áudio estéreo nítido e sincronizado.",
  },
];

export default function FacebookPage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Downloader */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 bg-linear-to-b from-blue-50/50 via-slate-50 to-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-100/70 text-blue-800 border border-blue-200 mb-6">
            <FacebookIcon className="w-4 h-4 text-blue-600" />
            <span>Baixador Especializado para Facebook Reels</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-4">
            Baixar Reels do <span className="text-blue-600">Facebook</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Baixe vídeos do Facebook Reels online de maneira rápida e fácil. Salve conteúdos públicos em MP4 diretamente no seu smartphone ou computador.
          </p>

          <Downloader
            initialPlatform="facebook"
            placeholderText="Cole o link do Facebook Reel (ex: https://www.facebook.com/reel/...)"
          />
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Guia Rápido
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Como baixar vídeos do Facebook Reels?
              </h2>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  1. <strong>Copie a URL:</strong> No app do Facebook, clique em <em>Compartilhar</em> no Reel e escolha <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong>Insira no BaixarReels:</strong> Cole o endereço copiado no campo de busca localizado acima.
                </p>
                <p>
                  3. <strong>Baixe o arquivo:</strong> Clique em <em>Baixar agora</em> para gerar o link direto e salvar o arquivo MP4 em alta qualidade.
                </p>
              </div>

              <div className="pt-3">
                <Link
                  href="/como-baixar-reels-do-facebook"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  Veja o tutorial completo para Android e iOS →
                </Link>
              </div>
            </div>

            <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                Vantagens para Facebook Reels
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Reconhecimento automático de links móveis (/share/r/)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Conversão rápida e direta para MP4 padrão</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Compatibilidade total com iPhone, iPad, Android e PCs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Segurança absoluta: não requer conexão à conta do Facebook</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross link to Instagram */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Deseja baixar vídeos do Instagram?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Utilize nosso baixador otimizado para Reels e vídeos públicos do Instagram.
          </p>
          <div className="pt-2">
            <Link
              href="/instagram"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-medium text-sm transition-colors shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              Acessar Baixador do Instagram
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={facebookFaqs}
        title="Dúvidas sobre o Baixador de Facebook Reels"
        description="Perguntas comuns sobre o download de vídeos e Reels do Facebook."
      />
    </div>
  );
}

