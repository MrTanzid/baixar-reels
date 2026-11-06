import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FacebookIcon } from "@/components/icons";
import {
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  HelpCircle,
  Share2,
} from "lucide-react";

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
    <div className="py-12 bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link href="/facebook" className="hover:text-blue-600 transition-colors">
            Facebook
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Guia Passo a Passo</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <FacebookIcon className="w-4 h-4" />
            <span>Tutorial Facebook Reels</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4">
            Como Baixar Reels do Facebook: Guia Completo para Salvar Vídeos
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Veja como salvar Reels e vídeos públicos do Facebook diretamente no seu celular ou computador sem complicações e sem precisar fazer login.
          </p>
        </header>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 shadow-2xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4 text-center">
            Experimente Agora
          </h2>
          <Downloader
            initialPlatform="facebook"
            placeholderText="Cole o link do Facebook Reel aqui..."
          />
        </div>

        {/* Content Body */}
        <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              O que são os Reels do Facebook?
            </h2>
            <p>
              Os Reels do Facebook são vídeos verticais curtos que reúnem música, efeitos visuais e narrações criativas compartilhadas por criadores de conteúdo e páginas corporativas. Eles ganharam grande destaque no feed da rede social.
            </p>
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-sm flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>Acesso Apenas a Vídeos Públicos:</strong> O BaixarReels respeita rigorosamente a privacidade dos usuários do Facebook. Apenas Reels e postagens com nível de privacidade <em>Público</em> podem ser processados pela nossa ferramenta.
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Como copiar o link de um Reel no aplicativo do Facebook?
            </h2>
            <p>
              Para copiar o link no aplicativo do Facebook (Android ou iOS):
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Localize o <strong>Reel</strong> que deseja salvar no aplicativo do Facebook.</li>
              <li>Toque no botão <strong>Compartilhar</strong> (ícone de seta curvada para a direita).</li>
              <li>Procure e selecione o botão <strong>Copiar link</strong>.</li>
            </ol>
            <p className="text-sm text-slate-500">
              No computador, você também pode clicar com o botão direito sobre o vídeo ou copiar diretamente o endereço exibido na barra do navegador.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Formatos de URLs suportados pelo BaixarReels
            </h2>
            <p>Nossa plataforma processa os principais padrões de URLs do Facebook:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">
              <li>https://www.facebook.com/reel/123456789/</li>
              <li>https://www.facebook.com/share/r/XXXXXXXX/</li>
              <li>https://fb.watch/xxxxxxx/</li>
              <li>https://m.facebook.com/reel/123456789/</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Passo a Passo no BaixarReels
            </h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Cole a URL copiada no campo de pesquisa acima.</li>
              <li>Clique no botão <strong>Baixar agora</strong>.</li>
              <li>Aguarde alguns segundos enquanto checamos a disponibilidade do vídeo nos formatos permitidos.</li>
              <li>Quando o resultado aparecer, clique no botão <strong>Baixar vídeo</strong> para iniciar o download do arquivo MP4.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Uso Responsável de Conteúdo
            </h2>
            <p>
              Ao fazer o download de vídeos compartilhados no Facebook, certifique-se de utilizá-los de acordo com a legislação de direitos autorais. O download deve destinar-se ao uso pessoal, cópia de segurança de seus próprios vídeos ou consulta offline com o consentimento do criador.
            </p>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/facebook"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Voltar para Baixador do Facebook
          </Link>
          <Link
            href="/como-baixar-reels-do-instagram"
            className="inline-flex items-center gap-2 text-sm font-semibold text-pink-600 hover:text-pink-800"
          >
            Ver Guia para Instagram Reels →
          </Link>
        </div>
      </article>
    </div>
  );
}

