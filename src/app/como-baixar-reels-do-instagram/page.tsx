import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { InstagramIcon } from "@/components/icons";
import { ArrowRight, ShieldCheck, AlertCircle, Smartphone, CheckCircle2, Clock, Calendar, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Como Baixar Reels do Instagram no Celular e PC (Passo a Passo 2026) | BaixarReels",
  description:
    "Aprenda como baixar Reels do Instagram no iPhone, Android e PC em alta definição 1080p sem marca d'água. Guia completo, atualizado e gratuito.",
  keywords: [
    "como baixar reels do instagram",
    "como baixar reels no iphone",
    "como baixar reels no android",
    "como salvar reels do instagram na galeria",
    "como baixar reels com audio",
    "como salvar reels no celular",
    "baixar reels do instagram passo a passo",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
  },
  openGraph: {
    title: "Como Baixar Reels do Instagram no Celular e PC (Passo a Passo 2026) | BaixarReels",
    description:
      "Guia completo e passo a passo de como salvar vídeos do Instagram Reels no smartphone ou computador com áudio e sem marca d'água.",
    url: "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
    locale: "pt_BR",
    type: "article",
  },
};

const guideSteps = [
  {
    name: "Copiar o link do Reel no Instagram",
    text: "Abra o Instagram no aplicativo móvel ou navegador web. No Reel desejado, clique no botão de Compartilhar (ícone de avião de papel) e escolha 'Copiar link'.",
  },
  {
    name: "Colar a URL no BaixarReels",
    text: "Acesse o site BaixarReels (https://www.baixarreels.bond), cole o link copiado no campo de busca e clique em 'Baixar'.",
  },
  {
    name: "Fazer o download do vídeo em MP4",
    text: "Aguarde a verificação rápida e clique no botão de download para salvar o arquivo de vídeo original MP4 (1080p Full HD) no seu celular ou computador.",
  },
];

export default function ComoBaixarReelsInstagramPage() {
  return (
    <div className="py-12 bg-black min-h-screen">
      {/* Structured Data */}
      <BreadcrumbStructuredData
        items={[
          { name: "Início", url: "https://www.baixarreels.bond" },
          { name: "Instagram", url: "https://www.baixarreels.bond/instagram" },
          { name: "Como Baixar Reels do Instagram", url: "https://www.baixarreels.bond/como-baixar-reels-do-instagram" },
        ]}
      />
      <HowToStructuredData
        title="Como Baixar Reels do Instagram no Celular e PC"
        description="Aprenda o passo a passo de como baixar vídeos do Instagram Reels em alta definição MP4 sem marca d'água de forma gratuita e rápida."
        totalTime="PT1M"
        steps={guideSteps}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6" aria-label="Navegação estrutural">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link href="/instagram" className="hover:text-[#a7f432] transition-colors">
            Instagram
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Guia Passo a Passo</span>
        </nav>

        {/* Header with E-E-A-T trust signals */}
        <header className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <InstagramIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Guia Oficial Atualizado 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Como Baixar Reels do Instagram no Celular e PC
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Aprenda a salvar vídeos do Instagram Reels diretamente no seu smartphone (Android ou iPhone) ou computador, mantendo a resolução original Full HD (1080p), sem marca d&apos;água e com áudio integrado.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#a7f432]" />
              Atualizado em Novembro de 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              Tempo de leitura: 2 minutos
            </span>
            <span className="text-[#a7f432] font-semibold">100% Gratuito</span>
          </div>
        </header>

        {/* Quick Answer Block / Featured Snippet Target */}
        <div className="my-6 p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs sm:text-sm text-zinc-300 leading-relaxed flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#a7f432] shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">Resumo rápido:</strong> Para baixar um Reel do Instagram, copie o link do vídeo através do botão <em>Compartilhar → Copiar link</em>. Cole a URL na barra de busca do <strong>BaixarReels</strong> e clique em <em>Baixar</em>. O arquivo MP4 será salvo com áudio sincronizado e sem marca d&apos;água.
          </div>
        </div>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-5 bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-lg">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#a7f432] mb-3 text-center">
            Testar downloader de Instagram agora
          </div>
          <Downloader
            initialPlatform="instagram"
            placeholderText="Cole o link do Instagram Reel aqui..."
          />
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              1. Como copiar o link do Reel no aplicativo do Instagram
            </h2>
            <p className="text-zinc-400">
              O primeiro passo para salvar qualquer vídeo é obter a URL pública da publicação:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o aplicativo oficial do <strong className="text-zinc-200">Instagram</strong> no celular ou acesse pelo computador.</li>
              <li>Acesse o <strong className="text-zinc-200">Reel</strong> que deseja baixar.</li>
              <li>Toque no ícone de <strong className="text-zinc-200">Compartilhar</strong> (ícone de aviãozinho de papel ou os três pontos verticais).</li>
              <li>Toque na opção <strong className="text-[#a7f432]">Copiar link</strong>.</li>
            </ol>
            <div className="text-xs text-zinc-400 font-mono p-3 rounded-lg bg-[#141414] border border-[#1f1f1f]">
              Exemplo de link válido: <span className="text-zinc-200">https://www.instagram.com/reel/C2xxxxxxx/</span>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              2. Como salvar Reels do Instagram no iPhone (iOS)
            </h2>
            <p className="text-zinc-400">
              No ecossistema da Apple (iPhone e iPad), o navegador padrão Safari gerencia o download de mídia perfeitamente:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o navegador <strong className="text-zinc-200">Safari</strong> e acesse o <strong className="text-zinc-200">BaixarReels</strong>.</li>
              <li>Cole a URL copiada no campo de pesquisa e toque em <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>Quando o Safari perguntar se deseja baixar o arquivo MP4, toque em <strong className="text-white">Baixar</strong>.</li>
              <li>Abra a lista de downloads do Safari (ícone de seta azul no canto do navegador), toque no vídeo, selecione o ícone de <strong className="text-white">Compartilhar</strong> e clique em <strong className="text-[#a7f432]">&apos;Salvar Vídeo&apos;</strong>. O vídeo irá direto para seu aplicativo Fotos!</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              3. Como salvar Reels no celular Android
            </h2>
            <p className="text-zinc-400">
              Nos smartphones Android (Samsung Galaxy, Xiaomi, Motorola, etc.), o processo é automático:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o navegador <strong className="text-zinc-200">Google Chrome</strong> e acesse o BaixarReels.</li>
              <li>Cole a URL e clique em <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>O arquivo de vídeo MP4 será salvo automaticamente na pasta <code className="text-[#a7f432]">Downloads</code> do seu aparelho.</li>
              <li>O vídeo já estará visível de imediato no app <strong className="text-zinc-200">Google Fotos</strong> ou na Galeria padrão do seu celular para assistir sem gastar dados.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              4. Como baixar Reels no computador (PC Windows e Mac)
            </h2>
            <p className="text-zinc-400">
              Se você está no desktop ou notebook:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>Acesse o Instagram no navegador, copie o link na barra de endereços.</li>
              <li>Abra o BaixarReels, cole o endereço e clique em <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>O arquivo MP4 em alta definição será transferido diretamente para a sua pasta de downloads com áudio original.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#27272a] text-xs text-zinc-400 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Atenção à Privacidade e Direitos Autorais:</strong> Apenas Reels de perfis públicos podem ser processados. O BaixarReels respeita rigorosamente as diretrizes da plataforma e não acessa perfis privados. Respeite os direitos dos criadores ao utilizar o material para referências de estudos ou uso pessoal.
              </div>
            </div>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-medium">
          <Link
            href="/instagram"
            className="text-zinc-400 hover:text-[#a7f432] transition-colors"
          >
            ← Voltar para Baixador de Instagram
          </Link>
          <Link
            href="/como-baixar-reels-do-facebook"
            className="inline-flex items-center gap-1.5 text-[#a7f432] hover:underline transition-colors"
          >
            <span>Ver Guia para Facebook Reels</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
