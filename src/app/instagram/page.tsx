import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import {
  ShieldCheck,
  Smartphone,
  Sparkles,
  CheckCircle,
  HelpCircle,
  Info,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels do Instagram Grátis e Online | BaixarReels",
  description:
    "Veja como baixar vídeos do Instagram Reels online. Cole o link, verifique a disponibilidade e consulte as opções permitidas de forma rápida e segura.",
  alternates: {
    canonical: "https://www.baixarreels.bond/instagram",
  },
  openGraph: {
    title: "Baixar Reels do Instagram Grátis e Online | BaixarReels",
    description:
      "Baixe vídeos do Instagram Reels online de forma simples, gratuita e sem necessidade de aplicativo.",
    url: "https://www.baixarreels.bond/instagram",
    locale: "pt_BR",
    type: "website",
  },
};

const instagramFaqs = [
  {
    question: "Como copiar o link de um Reel no Instagram?",
    answer:
      "Abra o Instagram no seu celular ou computador, localize o Reel desejado, clique no ícone de compartilhamento (aviãozinho de papel) e escolha a opção 'Copiar link'.",
  },
  {
    question: "O BaixarReels funciona com qualquer link do Instagram?",
    answer:
      "Suportamos links públicos do Instagram nos formatos instagram.com/reel/ID e instagram.com/reels/ID. O perfil precisa ser público para que o conteúdo possa ser acessado.",
  },
  {
    question: "Consigo baixar vídeos com áudio original?",
    answer:
      "Sim. Sempre que o criador permitir e a faixa de áudio estiver integrada ao Reel, o arquivo MP4 entregue contém o áudio sincronizado em alta fidelidade.",
  },
  {
    question: "Posso baixar Reels de contas privadas?",
    answer:
      "Não. Em respeito à privacidade dos usuários e aos termos da plataforma, não burlamos configurações de privacidade nem acessamos contas trancadas ou restritas.",
  },
  {
    question: "É seguro usar o BaixarReels para Instagram?",
    answer:
      "Totalmente seguro. Você nunca precisa digitar sua senha, conectar sua conta do Instagram ou instalar extensões que possam comprometer seu dispositivo.",
  },
];

export default function InstagramPage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Downloader */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-20 bg-linear-to-b from-pink-50/50 via-slate-50 to-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-pink-100/70 text-pink-800 border border-pink-200 mb-6">
            <InstagramIcon className="w-4 h-4 text-pink-600" />
            <span>Baixador Especializado para Instagram Reels</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-4">
            Baixar Reels do <span className="text-pink-600">Instagram</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Baixe vídeos do Instagram Reels online de forma simples e gratuita. Sem instalar programas e com preservação de áudio e alta resolução.
          </p>

          <Downloader
            initialPlatform="instagram"
            placeholderText="Cole o link do Instagram Reel (ex: https://www.instagram.com/reel/...)"
          />
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600">
                Instruções Rápidas
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Como baixar vídeos do Instagram Reels?
              </h2>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  1. <strong>Copie o link:</strong> No app do Instagram, toque no ícone de compartilhamento do Reel e selecione <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong>Cole no campo acima:</strong> Abra esta página e cole o endereço no formulário de busca.
                </p>
                <p>
                  3. <strong>Clique em Baixar:</strong> Nossa ferramenta valida a URL e gera as opções de download em MP4 para salvar na sua galeria.
                </p>
              </div>

              <div className="pt-3">
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-600 hover:text-pink-800"
                >
                  Leia nosso guia detalhado com capturas de tela →
                </Link>
              </div>
            </div>

            <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-600" />
                Vantagens do BaixarReels
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Download em MP4 de alta definição direto na galeria</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Áudio sincronizado sem distorção</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Compatível com Android, iPhone, iPad, Windows e Mac</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Sem anúncios invasivos ou necessidade de logins</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross link to Facebook */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            Também precisa baixar vídeos do Facebook?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Disponibilizamos uma ferramenta igualmente rápida para Reels e vídeos públicos do Facebook.
          </p>
          <div className="pt-2">
            <Link
              href="/facebook"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors shadow-sm"
            >
              <FacebookIcon className="w-4 h-4" />
              Acessar Baixador do Facebook
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={instagramFaqs}
        title="Dúvidas sobre o Baixador de Instagram Reels"
        description="Confira as respostas para as perguntas mais comuns sobre o download de Reels da rede social."
      />
    </div>
  );
}

