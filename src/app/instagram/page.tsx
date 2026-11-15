import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { Check, Lock, ArrowRight, Smartphone, Monitor, ShieldCheck, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Baixar Reels do Instagram | Instagram Reel Downloader 1080p Full HD MP4",
  description:
    "Baixe Reels do Instagram em MP4 1080p Full HD sem marca d'água. Free online Instagram Reel Downloader: save high definition videos with original stereo audio on iPhone, Android, and PC.",
  keywords: [
    "baixar reels instagram",
    "instagram reel downloader",
    "download instagram reels",
    "save instagram reels",
    "baixar reels do instagram",
    "download reels instagram",
    "instagram video download 1080p",
    "download reels without watermark",
    "instagram reels to mp4",
    "salvar reels instagram",
    "save reels to camera roll",
    "baixar reels instagram 1080p",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/instagram",
    languages: {
      "pt-BR": "https://www.baixarreels.bond/instagram",
      "pt": "https://www.baixarreels.bond/instagram",
      "en": "https://www.baixarreels.bond/en/instagram",
      "x-default": "https://www.baixarreels.bond/instagram",
    },
  },
  openGraph: {
    title: "Baixar Reels do Instagram | Instagram Reel Downloader 1080p Full HD MP4",
    description:
      "Baixe vídeos do Instagram Reels online em alta resolução MP4 sem marca d'água. Free Instagram Reel Downloader 1080p HD.",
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
      <HowToStructuredData
        title="Como Baixar Reels do Instagram em 3 Passos"
        description="Passo a passo rápido para salvar vídeos do Instagram Reels em alta definição MP4 sem marca d'água."
        totalTime="PT1M"
        steps={[
          {
            name: "Copie o link do Reel",
            text: "No aplicativo oficial do Instagram ou navegador web, abra o Reel desejado, toque no ícone de compartilhamento e clique em 'Copiar link'.",
            url: "https://www.baixarreels.bond/instagram",
          },
          {
            name: "Cole na ferramenta",
            text: "Acesse o BaixarReels, insira a URL copiada no campo de pesquisa acima e clique em Baixar.",
            url: "https://www.baixarreels.bond/instagram",
          },
          {
            name: "Faça o download do MP4",
            text: "Selecione a resolução desejada e salve o vídeo limpo em 1080p Full HD diretamente na sua galeria ou pasta de downloads.",
            url: "https://www.baixarreels.bond/instagram",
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
            <InstagramIcon className="w-3.5 h-3.5 text-lime" />
            <span>Instagram Reels Downloader</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            Baixe Reels do Instagram em 1080p Full HD.
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed">
            Cole a URL do vídeo público. Salve o arquivo MP4 com áudio original estéreo direto no rolo da câmera do iPhone ou no Android em segundos.
          </p>

          <div className="w-full max-w-5xl mx-auto pt-2">
            <Downloader
              initialPlatform="instagram"
              placeholderText="Cole o link do Instagram Reel (ex: instagram.com/reel/...)"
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
                <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="text-xs">
                <div className="text-white font-semibold text-[11px] sm:text-xs">Galeria</div>
                <div className="text-zinc-400 text-[10px] sm:text-[11px] hidden sm:block">iPhone e Android</div>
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
                  2. <strong className="text-zinc-200">Cole na ferramenta:</strong> Acesse o BaixarReels, insira a URL copiada no campo de pesquisa acima e clique em <strong className="text-lime">Baixar</strong>.
                </p>
                <p>
                  3. <strong className="text-zinc-200">Faça o download do MP4:</strong> Selecione a resolução desejada e salve o vídeo limpo diretamente na sua galeria ou pasta de downloads.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-lime hover:underline transition-colors"
                >
                  <span>Ver tutorial detalhado para iPhone e Android</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#0c0c0c] p-6 rounded-2xl border border-[#1f1f1f] space-y-4 shadow-sm">
              <div className="text-xs font-bold uppercase font-mono tracking-wider text-lime">
                Vantagens Técnicas no Instagram
              </div>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Compatível com todos os links <code>instagram.com/reel/</code> e <code>/reels/</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Formato MP4 universal com faixa de áudio sincronizada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>Suporte completo ao Safari no iPhone (salvar em Fotos) e Chrome no Android</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-lime shrink-0 mt-0.5" />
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
      <section className="py-16 bg-[#0c0c0c]/40 border-b border-[#1f1f1f] heavy-section-deferred">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10 text-center sm:text-left">
            <div className="text-xs font-mono font-semibold text-lime uppercase tracking-wider mb-1">
              Guia por Dispositivo
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Salvar Reels do Instagram no Celular ou Computador
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Smartphone className="w-4 h-4" />
                <span>iPhone (iOS Safari)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Cole o link no Safari, clique em Baixar e confirme o download. Em seguida, acesse a pasta Downloads, toque no ícone de compartilhamento e selecione <strong className="text-zinc-200">&apos;Salvar Vídeo&apos;</strong> para colocar na galeria do iPhone.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
                <Smartphone className="w-4 h-4" />
                <span>Android (Chrome)</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Abra o Google Chrome, cole a URL e toque em Baixar. O arquivo MP4 é salvo imediatamente na pasta <strong className="text-zinc-200">Downloads</strong> e pode ser assistido no app Galeria ou Fotos sem internet.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-lime">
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-lime/40 text-zinc-200 hover:text-lime text-xs font-mono font-medium transition-all shadow-2xs"
          >
            <FacebookIcon className="w-4 h-4 text-lime" />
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
