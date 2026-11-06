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
      {/* Hero & Downloader with TTech Ambient Grid & Glow */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <InstagramIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Instagram Reels Downloader</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Baixar Reels do Instagram.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Baixe vídeos do Instagram Reels online de forma simples e gratuita. Sem instalar programas e com preservação de áudio e alta resolução.
          </p>

          <div className="w-full pt-2">
            <Downloader
              initialPlatform="instagram"
              placeholderText="Cole o link do Instagram Reel (ex: instagram.com/reel/...)"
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
                  1. <strong className="text-zinc-200">Copie a URL:</strong> No aplicativo do Instagram, toque em Compartilhar no Reel desejado e selecione <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong className="text-zinc-200">Insira no campo:</strong> Cole o link na ferramenta acima para iniciar a verificação instantânea.
                </p>
                <p>
                  3. <strong className="text-zinc-200">Salve o arquivo:</strong> Clique em <em className="text-[#a7f432]">Baixar</em> para salvar o arquivo de vídeo MP4 diretamente no seu dispositivo.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#a7f432] hover:underline transition-colors"
                >
                  <span>Ver tutorial completo com capturas de tela</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#0c0c0c] p-6 rounded-2xl border border-[#1f1f1f] space-y-4 shadow-sm">
              <div className="text-xs font-bold uppercase font-mono tracking-wider text-[#a7f432]">
                Especificações Técnicas
              </div>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Compatível com URLs <code>instagram.com/reel/</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Formato padrão MP4 com faixa de áudio integrada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Suporte completo ao Safari no iPhone e Chrome no Android</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Apenas Reels públicos (privacidade preservada)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross Link to Facebook */}
      <section className="py-10 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">
              Precisa baixar vídeos do Facebook?
            </div>
            <div className="text-xs text-zinc-400">
              Compatível com links diretos de Reels e publicações públicas.
            </div>
          </div>
          <Link
            href="/facebook"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-[#a7f432]/40 text-zinc-200 hover:text-[#a7f432] text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <FacebookIcon className="w-4 h-4 text-[#a7f432]" />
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
