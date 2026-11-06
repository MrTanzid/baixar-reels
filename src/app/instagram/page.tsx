import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { Check, Lock, ArrowRight } from "lucide-react";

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
      "No aplicativo oficial do Instagram ou no site, localize o Reel, toque no ícone de compartilhamento (seta ou aviãozinho) e selecione 'Copiar link'.",
  },
  {
    question: "O BaixarReels funciona com qualquer link do Instagram?",
    answer:
      "Suportamos links públicos do Instagram nos formatos instagram.com/reel/ e instagram.com/reels/. O perfil precisa ser público.",
  },
  {
    question: "Consigo baixar vídeos com áudio original?",
    answer:
      "Sim. Sempre que o arquivo de vídeo original contiver áudio, ele será preservado no arquivo MP4 entregue.",
  },
  {
    question: "Posso baixar Reels de contas privadas?",
    answer:
      "Não. Por respeito estrito à privacidade e às políticas de segurança da plataforma, conteúdos de perfis fechados ou com restrições não são acessados.",
  },
  {
    question: "É seguro usar o BaixarReels?",
    answer:
      "Sim. Não solicitamos dados de login, não exigimos permissões no aparelho e não armazenamos arquivos permanentes.",
  },
];

export default function InstagramPage() {
  return (
    <div className="flex flex-col">
      {/* Hero & Downloader */}
      <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-5">
            <InstagramIcon className="w-3.5 h-3.5 opacity-70" />
            <span>Instagram Reels</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100 leading-[1.12] mb-4">
            Baixar Reels do Instagram.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
            Baixe vídeos do Instagram Reels online de forma simples e gratuita. Sem instalar programas e com preservação de áudio e alta resolução.
          </p>

          <Downloader
            initialPlatform="instagram"
            placeholderText="Cole o link do Instagram Reel (ex: instagram.com/reel/...)"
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
                  1. <strong>Copie a URL:</strong> No aplicativo do Instagram, toque em Compartilhar no Reel desejado e selecione <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong>Insira no campo:</strong> Cole o link na ferramenta acima para iniciar a verificação.
                </p>
                <p>
                  3. <strong>Salve o arquivo:</strong> Clique em <em>Baixar</em> para salvar o arquivo de vídeo MP4 diretamente no seu dispositivo.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-blue-400 transition-colors"
                >
                  <span>Ver guia completo com capturas de tela</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="bg-zinc-900/60 p-5 rounded-xl border border-zinc-800/90 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                Especificações Técnicas
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Compatível com URLs <code>instagram.com/reel/</code></span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Formato padrão MP4 com faixa de áudio integrada</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Suporte completo ao Safari no iPhone e Chrome no Android</span>
                </li>
                <li className="flex items-start gap-2">
                  <Lock className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Apenas Reels públicos (privacidade preservada)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross Link to Facebook */}
      <section className="py-8 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-zinc-100">
              Precisa baixar vídeos do Facebook?
            </div>
            <div className="text-xs text-zinc-400">
              Compatível com links diretos de Reels e publicações públicas.
            </div>
          </div>
          <Link
            href="/facebook"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs font-medium transition-colors"
          >
            <FacebookIcon className="w-3.5 h-3.5" />
            <span>Acessar baixador de Facebook</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={instagramFaqs}
        title="Dúvidas sobre Instagram Reels"
        description="Perguntas frequentes sobre o processamento de vídeos do Instagram."
      />
    </div>
  );
}
