import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { BreadcrumbStructuredData, HowToStructuredData } from "@/components/structured-data";
import { FacebookIcon } from "@/components/icons";
import { ArrowRight, ShieldCheck, AlertCircle, Smartphone, CheckCircle2, Clock, Calendar, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Como Baixar Reels do Facebook no Celular e PC (Passo a Passo 2026) | BaixarReels",
  description:
    "Aprenda como baixar vídeos e Reels do Facebook no celular (Android e iPhone) ou PC em alta qualidade HD. Guia prático, gratuito e seguro sem instalar programas.",
  keywords: [
    "como baixar reels do facebook",
    "como salvar reels do facebook",
    "baixar video facebook celular",
    "como baixar video do facebook no iphone",
    "como baixar video do facebook no android",
    "baixar reels facebook mp4",
    "como salvar video do facebook na galeria",
  ],
  alternates: {
    canonical: "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
  },
  openGraph: {
    title: "Como Baixar Reels do Facebook no Celular e PC (Passo a Passo 2026) | BaixarReels",
    description:
      "Aprenda o passo a passo de como baixar vídeos e Reels do Facebook em alta definição MP4 sem marcas d'água.",
    url: "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
    locale: "pt_BR",
    type: "article",
  },
};

const guideSteps = [
  {
    name: "Copiar o link do Reel no Facebook",
    text: "No aplicativo do Facebook ou na versão web, localize o Reel ou vídeo público, toque no botão Compartilhar e selecione 'Copiar link'.",
  },
  {
    name: "Colar a URL no BaixarReels",
    text: "Abra o site BaixarReels (https://www.baixarreels.bond/facebook), insira o link na barra de busca e clique em 'Baixar'.",
  },
  {
    name: "Salvar o vídeo em MP4",
    text: "Escolha a versão em Alta Definição (HD) ou Padrão (SD) e salve o arquivo MP4 diretamente no seu aparelho ou computador.",
  },
];

export default function ComoBaixarReelsFacebookPage() {
  return (
    <div className="py-12 bg-black min-h-screen">
      {/* Structured Data */}
      <BreadcrumbStructuredData
        items={[
          { name: "Início", url: "https://www.baixarreels.bond" },
          { name: "Facebook", url: "https://www.baixarreels.bond/facebook" },
          { name: "Como Baixar Reels do Facebook", url: "https://www.baixarreels.bond/como-baixar-reels-do-facebook" },
        ]}
      />
      <HowToStructuredData
        title="Como Baixar Reels do Facebook no Celular e PC"
        description="Guia prático e passo a passo de como salvar vídeos e Reels do Facebook em formato MP4 em alta definição sem necessidade de cadastro ou aplicativo."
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
          <Link href="/facebook" className="hover:text-[#a7f432] transition-colors">
            Facebook
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Guia Passo a Passo</span>
        </nav>

        {/* Header with E-E-A-T trust signals */}
        <header className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <FacebookIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Guia Oficial Atualizado 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Como Baixar Reels do Facebook no Celular e PC
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Aprenda a salvar Reels e vídeos do Facebook diretamente no smartphone (Android ou iPhone) ou computador com alta resolução, preservando a faixa sonora original e sem marcas d&apos;água.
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
            <strong className="text-white">Resumo rápido:</strong> Para baixar um Reel do Facebook, clique em <em>Compartilhar → Copiar link</em> na publicação. Em seguida, cole o link no <strong>BaixarReels</strong> e clique em <em>Baixar</em>. O vídeo será processado instantaneamente e salvo em MP4 HD no seu celular ou PC.
          </div>
        </div>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-5 bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-lg">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#a7f432] mb-3 text-center">
            Testar downloader de Facebook agora
          </div>
          <Downloader
            initialPlatform="facebook"
            placeholderText="Cole o link do Facebook Reel aqui..."
          />
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              1. Como copiar o link do vídeo ou Reel no Facebook
            </h2>
            <p className="text-zinc-400">
              O Facebook disponibiliza diferentes tipos de links conforme o aparelho utilizado:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o aplicativo oficial do <strong className="text-zinc-200">Facebook</strong> ou o site no navegador.</li>
              <li>Localize o <strong className="text-zinc-200">Reel</strong> ou vídeo público que deseja salvar.</li>
              <li>Toque no botão <strong className="text-zinc-200">Compartilhar</strong> (ícone de seta).</li>
              <li>Escolha a opção <strong className="text-[#a7f432]">Copiar link</strong>.</li>
            </ol>
            <div className="text-xs text-zinc-400 font-mono p-3 rounded-lg bg-[#141414] border border-[#1f1f1f] space-y-1">
              <div>Tipos de links aceitos:</div>
              <div className="text-zinc-200">· https://www.facebook.com/reel/123456789/</div>
              <div className="text-zinc-200">· https://www.facebook.com/share/r/xxxxxxx/</div>
              <div className="text-zinc-200">· https://fb.watch/xxxxxxx/</div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              2. Como salvar Reels do Facebook no iPhone (iOS)
            </h2>
            <p className="text-zinc-400">
              No iPhone ou iPad, siga estas instruções simples utilizando o Safari:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o <strong className="text-zinc-200">Safari</strong> e entre no <strong className="text-zinc-200">BaixarReels</strong>.</li>
              <li>Cole a URL copiada do Facebook e toque em <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>Confirme o download do arquivo MP4 quando solicitado.</li>
              <li>Toque no ícone de downloads do Safari, abra o vídeo, toque em Compartilhar e selecione <strong className="text-white">&apos;Salvar Vídeo&apos;</strong> para colocar na biblioteca do app Fotos.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              3. Como salvar no celular Android
            </h2>
            <p className="text-zinc-400">
              No Android (Google Chrome ou Samsung Internet):
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o navegador e cole a URL no BaixarReels.</li>
              <li>Toque no botão <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>O arquivo de vídeo será transferido de imediato para a pasta <code className="text-[#a7f432]">Downloads</code> do smartphone.</li>
              <li>O Reel estará pronto para ser assistido offline na sua Galeria ou compartilhado pelo WhatsApp e Telegram.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              4. Como baixar no Computador (Windows / Mac / Linux)
            </h2>
            <p className="text-zinc-400">
              No desktop, basta copiar a URL diretamente da barra de endereço do navegador no Facebook web, colar no BaixarReels e clicar em Baixar para obter o arquivo MP4 na resolução máxima disponível.
            </p>
          </section>

          <section className="space-y-3">
            <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#27272a] text-xs text-zinc-400 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Privacidade e Termos de Uso:</strong> O BaixarReels processa exclusivamente vídeos e Reels públicos. Vídeos de grupos privados ou perfis fechados não são acessados. Respeite as leis de direitos autorais e use os arquivos baixados apenas para fins legítimos e pessoais.
              </div>
            </div>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-medium">
          <Link
            href="/facebook"
            className="text-zinc-400 hover:text-[#a7f432] transition-colors"
          >
            ← Voltar para Baixador de Facebook
          </Link>
          <Link
            href="/como-baixar-reels-do-instagram"
            className="inline-flex items-center gap-1.5 text-[#a7f432] hover:underline transition-colors"
          >
            <span>Ver Guia para Instagram Reels</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
