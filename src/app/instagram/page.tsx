import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { Check, Lock, ArrowRight, CheckCircle2, Smartphone, Monitor, ShieldCheck, Film } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels do Instagram Grátis em MP4 1080p Full HD | BaixarReels",
  description:
    "Baixe Reels do Instagram grátis online em MP4 alta definição 1080p sem marca d'água. Compatível com celulares (Android, iPhone) e PC. Salve com áudio original em 1 clique.",
  keywords: [
    "baixar reels instagram",
    "baixar reels do instagram",
    "download reels instagram",
    "baixar video instagram",
    "salvar reels instagram",
    "baixar reels instagram online gratis",
    "baixar reels instagram mp4",
    "baixar reels instagram 1080p",
    "baixar audio reels instagram",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/instagram",
  },
  openGraph: {
    title: "Baixar Reels do Instagram Grátis em MP4 1080p Full HD | BaixarReels",
    description:
      "Baixe vídeos do Instagram Reels online em alta resolução MP4 sem marca d'água. 100% grátis e rápido.",
    url: "https://www.baixarreels.bond/instagram",
    locale: "pt_BR",
    type: "website",
  },
};

const instagramFaqs = [
  {
    question: "Como copiar o link de um Reel no Instagram?",
    answer:
      "No aplicativo oficial do Instagram ou no navegador web, abra o Reel desejado, toque no ícone de compartilhamento (seta ou aviãozinho) e clique em 'Copiar link'.",
  },
  {
    question: "O BaixarReels baixa Reels com áudio e em alta definição 1080p?",
    answer:
      "Sim. O arquivo MP4 gerado preserva o áudio original sincronizado e entrega a maior resolução disponibilizada pelo servidor do Instagram (até 1080p Full HD).",
  },
  {
    question: "Como salvar Reels do Instagram no iPhone (iOS)?",
    answer:
      "Abra o Safari, acerte a URL no BaixarReels e toque em Baixar. Quando o arquivo MP4 terminar de carregar, toque nele, selecione o ícone de Compartilhamento do iOS e selecione 'Salvar Vídeo' para transferi-lo direto para a galeria de Fotos.",
  },
  {
    question: "O vídeo baixado tem marca d'água?",
    answer:
      "Não. O BaixarReels entrega o fluxo de vídeo limpo, exatamente como publicado pelo autor original, sem adicionar marcas d'água, logotipos ou carimbos ao arquivo.",
  },
  {
    question: "O BaixarReels funciona com qualquer link do Instagram?",
    answer:
      "Suportamos links públicos do Instagram nos formatos instagram.com/reel/ e instagram.com/reels/. O perfil deve ser público para que o conteúdo possa ser processado.",
  },
  {
    question: "Posso baixar Reels de contas privadas?",
    answer:
      "Não. Em respeito integral à privacidade dos usuários e às diretrizes de segurança, conteúdos de perfis fechados ou restritos não são acessados nem armazenados.",
  },
  {
    question: "É necessário instalar algum aplicativo ou fazer cadastro?",
    answer:
      "Não. O BaixarReels opera 100% online no seu navegador. Você não precisa baixar APKs, instalar aplicativos na App Store ou fornecer seu login e senha.",
  },
];

export default function InstagramPage() {
  return (
    <div className="flex flex-col">
      {/* Breadcrumb Structured Data */}
      <BreadcrumbStructuredData
        items={[
          { name: "Início", url: "https://www.baixarreels.bond" },
          { name: "Instagram Reels", url: "https://www.baixarreels.bond/instagram" },
        ]}
      />

      {/* Hero & Downloader with TTech Ambient Grid & Glow */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-80 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[360px] ambient-glow pointer-events-none opacity-70 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
            <InstagramIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Instagram Reels Downloader</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-4xl mx-auto">
            Baixar Reels do Instagram.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed">
            Baixe vídeos do Instagram Reels online em alta resolução MP4 (até 1080p Full HD) com áudio original e sem marca d&apos;água. 100% grátis, sem aplicativos e sem cadastro.
          </p>

          <div className="w-full max-w-3xl mx-auto pt-2">
            <Downloader
              initialPlatform="instagram"
              placeholderText="Cole o link do Instagram Reel (ex: instagram.com/reel/...)"
            />
          </div>

          {/* Quick Answer Block / Featured Snippet Target */}
          <div className="max-w-3xl mx-auto mt-6 p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] text-left text-xs sm:text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#a7f432] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Como baixar Reels do Instagram:</strong> Copie o link do Reel no aplicativo do Instagram através do botão Compartilhar → Copiar Link. Em seguida, cole a URL no <span className="text-[#a7f432] font-semibold">BaixarReels</span> e clique em <strong>Baixar</strong> para salvar o vídeo original em MP4 1080p com áudio integrado no seu smartphone ou computador.
            </div>
          </div>
        </div>
      </section>

      {/* Guide & Platform Specifics */}
      <section className="py-16 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider">
                Passo a Passo
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Como baixar Reels do Instagram em 3 passos
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p>
                  1. <strong className="text-zinc-200">Copie o link do Reel:</strong> No aplicativo do Instagram, abra o vídeo, toque no ícone de compartilhamento (avião de papel ou três pontos) e clique em <em>Copiar link</em>.
                </p>
                <p>
                  2. <strong className="text-zinc-200">Cole na ferramenta:</strong> Acesse o BaixarReels, insira a URL copiada no campo de pesquisa acima e clique em <strong className="text-[#a7f432]">Baixar</strong>.
                </p>
                <p>
                  3. <strong className="text-zinc-200">Faça o download do MP4:</strong> Selecione a resolução desejada e salve o vídeo limpo diretamente na sua galeria ou pasta de downloads.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#a7f432] hover:underline transition-colors"
                >
                  <span>Ver tutorial detalhado para iPhone e Android</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#0c0c0c] p-6 rounded-2xl border border-[#1f1f1f] space-y-4 shadow-sm">
              <div className="text-xs font-bold uppercase font-mono tracking-wider text-[#a7f432]">
                Vantagens Técnicas no Instagram
              </div>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Compatível com todos os links <code>instagram.com/reel/</code> e <code>/reels/</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Formato MP4 universal com faixa de áudio sincronizada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Suporte completo ao Safari no iPhone (salvar em Fotos) e Chrome no Android</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
                  <span>Sem marca d&apos;água nem compressão desnecessária</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  <span>Apenas Reels públicos (sua privacidade e segurança 100% garantidas)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Device Instructions for Instagram */}
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
              Guia por Dispositivo
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Salvar Reels do Instagram no Celular ou Computador
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Smartphone className="w-4 h-4" />
                <span>iPhone (iOS Safari)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Cole o link no Safari, clique em Baixar e confirme o download. Em seguida, acesse a pasta Downloads, toque no ícone de compartilhamento e selecione <strong className="text-zinc-200">&apos;Salvar Vídeo&apos;</strong> para colocar na galeria do iPhone.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Smartphone className="w-4 h-4" />
                <span>Android (Chrome)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Abra o Google Chrome, cole a URL e toque em Baixar. O arquivo MP4 é salvo imediatamente na pasta <strong className="text-zinc-200">Downloads</strong> e pode ser assistido no app Galeria ou Fotos sem internet.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#a7f432]">
                <Monitor className="w-4 h-4" />
                <span>PC / Mac / Linux</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Abra o Instagram no computador, copie a URL do Reel na barra de navegação, cole no BaixarReels e faça o download direto do arquivo de vídeo original com máxima velocidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross Link to Facebook */}
      <section className="py-10 bg-black border-b border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">
              Também quer baixar Reels e vídeos do Facebook?
            </div>
            <div className="text-xs text-zinc-400">
              Compatível com URLs diretas de Facebook Reels, Watch e vídeos compartilhados.
            </div>
          </div>
          <Link
            href="/facebook"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-[#a7f432]/40 text-zinc-200 hover:text-[#a7f432] text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <FacebookIcon className="w-4 h-4 text-[#a7f432]" />
            <span>Baixar Reels do Facebook</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={instagramFaqs}
        title="Dúvidas frequentes sobre baixar Reels do Instagram"
        description="Tudo o que você precisa saber sobre formatos, áudio, privacidade e compatibilidade."
      />
    </div>
  );
}
