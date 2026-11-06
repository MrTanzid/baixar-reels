import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FacebookIcon } from "@/components/icons";
import { ArrowRight, Shield, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Como Baixar Reels do Facebook no Celular e PC | Guia BaixarReels",
  description:
    "Aprenda passo a passo como baixar Reels e vídeos curtos do Facebook no Android, iPhone e computador com alta qualidade e de forma 100% gratuita.",
  alternates: {
    canonical: "https://www.baixarreels.bond/como-baixar-reels-do-facebook",
  },
};

export default function ComoBaixarReelsFacebookPage() {
  return (
    <div className="py-10 bg-white">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-6">
          <Link href="/" className="hover:text-zinc-950 transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link href="/facebook" className="hover:text-zinc-950 transition-colors">
            Facebook
          </Link>
          <span>/</span>
          <span className="text-zinc-900 font-medium">Guia Passo a Passo</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200 mb-3">
            <FacebookIcon className="w-3.5 h-3.5 opacity-70" />
            <span>Guia Prático</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 leading-tight mb-3">
            Como Baixar Reels do Facebook no Celular e PC
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Veja como salvar Reels e vídeos públicos do Facebook diretamente no seu smartphone ou computador sem precisar fazer login ou instalar extensões.
          </p>
        </header>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-4 sm:p-5 bg-zinc-50 rounded-xl border border-zinc-200/80">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3 text-center">
            Testar ferramenta agora
          </div>
          <Downloader
            initialPlatform="facebook"
            placeholderText="Cole o link do Facebook Reel aqui..."
          />
        </div>

        {/* Content Body */}
        <div className="space-y-8 text-zinc-700 leading-relaxed text-sm">
          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-zinc-950">
              O que são os Reels do Facebook?
            </h2>
            <p>
              Os Reels do Facebook reúnem vídeos verticais curtos produzidos por criadores de conteúdo e páginas corporativas. Eles ganharam grande destaque no feed da rede social e são frequentemente compartilhados entre contatos.
            </p>
            <div className="p-3.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-600 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
              <div>
                <strong>Apenas Conteúdos Públicos:</strong> O BaixarReels suporta estritamente vídeos com nível de privacidade configurado como <em>Público</em>. Vídeos de grupos fechados ou perfis privados não são acessíveis.
              </div>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-zinc-950">
              Como copiar o link do Facebook Reel
            </h2>
            <p>
              Para obter a URL correta no aplicativo do Facebook (Android ou iOS):
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-zinc-600">
              <li>Localize o <strong>Reel</strong> que deseja salvar no aplicativo do Facebook.</li>
              <li>Toque no botão <strong>Compartilhar</strong> (ícone de seta).</li>
              <li>Selecione a opção <strong>Copiar link</strong>.</li>
            </ol>
            <p className="text-xs text-zinc-500 font-mono">
              Suporta: facebook.com/reel/ID, /share/r/ID e fb.watch/ID
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-zinc-950">
              Passo a passo no BaixarReels
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-zinc-600">
              <li>Cole o link copiado no campo de busca da ferramenta.</li>
              <li>Clique no botão <strong>Baixar</strong>.</li>
              <li>Aguarde a validação rápida da mídia.</li>
              <li>Clique no botão <strong>Baixar vídeo</strong> para gravar o arquivo MP4 diretamente no seu dispositivo.</li>
            </ol>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-zinc-950">
              Respeito aos Direitos Autorais
            </h2>
            <p>
              Ao baixar vídeos do Facebook, utilize os arquivos de maneira consciente e conforme a legislação de direitos autorais. O download deve destinar-se ao uso pessoal, preservação de cópias de seus próprios conteúdos ou consulta offline autorizada pelos autores.
            </p>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-10 pt-6 border-t border-zinc-200 flex items-center justify-between text-xs font-medium">
          <Link
            href="/facebook"
            className="text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            ← Voltar para Baixador de Facebook
          </Link>
          <Link
            href="/como-baixar-reels-do-instagram"
            className="inline-flex items-center gap-1 text-zinc-900 hover:text-blue-600 transition-colors"
          >
            <span>Ver Guia para Instagram Reels</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
