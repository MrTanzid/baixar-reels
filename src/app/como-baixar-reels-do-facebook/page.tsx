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
    <div className="py-12 bg-black min-h-screen">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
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

        {/* Header */}
        <header className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <FacebookIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Guia Prático</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Como Baixar Reels do Facebook no Celular e PC
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Veja como salvar Reels e vídeos públicos do Facebook diretamente no seu smartphone ou computador sem precisar fazer login ou instalar extensões.
          </p>
        </header>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-5 bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-lg">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#a7f432] mb-3 text-center">
            Testar ferramenta agora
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
              O que são os Reels do Facebook?
            </h2>
            <p className="text-zinc-400">
              Os Reels do Facebook reúnem vídeos verticais curtos produzidos por criadores de conteúdo e páginas corporativas. Eles ganharam grande destaque no feed da rede social e são frequentemente compartilhados entre contatos.
            </p>
            <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#27272a] text-xs text-zinc-400 flex items-start gap-3">
              <Shield className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Apenas Conteúdos Públicos:</strong> O BaixarReels suporta estritamente vídeos com nível de privacidade configurado como <em>Público</em>. Vídeos de grupos fechados ou perfis privados não são acessíveis.
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Como copiar o link do Facebook Reel
            </h2>
            <p className="text-zinc-400">
              Para obter a URL correta no aplicativo do Facebook (Android ou iOS):
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Localize o <strong className="text-zinc-200">Reel</strong> que deseja salvar no aplicativo do Facebook.</li>
              <li>Toque no botão <strong className="text-zinc-200">Compartilhar</strong> (ícone de seta).</li>
              <li>Selecione a opção <strong className="text-zinc-200">Copiar link</strong>.</li>
            </ol>
            <p className="text-xs text-zinc-500 font-mono p-2.5 rounded-lg bg-[#141414] border border-[#1f1f1f]">
              Suporta: facebook.com/reel/ID, /share/r/ID e fb.watch/ID
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Passo a passo no BaixarReels
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Cole o link copiado no campo de busca da ferramenta.</li>
              <li>Clique no botão <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>Aguarde a validação rápida da mídia.</li>
              <li>Clique no botão <strong className="text-white">Baixar vídeo</strong> para gravar o arquivo MP4 diretamente no seu dispositivo.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Respeito aos Direitos Autorais
            </h2>
            <p className="text-zinc-400">
              Ao baixar vídeos do Facebook, utilize os arquivos de maneira consciente e conforme a legislação de direitos autorais. O download deve destinar-se ao uso pessoal, preservação de cópias de seus próprios conteúdos ou consulta offline autorizada pelos autores.
            </p>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex items-center justify-between text-xs font-mono font-medium">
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
