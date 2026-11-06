import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { InstagramIcon } from "@/components/icons";
import {
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Como Baixar Reels do Instagram no Celular e PC | Guia BaixarReels",
  description:
    "Aprenda o passo a passo de como baixar Reels do Instagram no Android, iPhone e computador. Guia completo, gratuito e seguro sem instalar aplicativos.",
  alternates: {
    canonical: "https://www.baixarreels.bond/como-baixar-reels-do-instagram",
  },
};

export default function ComoBaixarReelsInstagramPage() {
  return (
    <div className="py-12 bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link href="/instagram" className="hover:text-blue-600 transition-colors">
            Instagram
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Guia Passo a Passo</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-700 border border-pink-200 mb-4">
            <InstagramIcon className="w-4 h-4" />
            <span>Tutorial Completo</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4">
            Como Baixar Reels do Instagram: Guia Prático para Celular e PC
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Descubra como salvar vídeos do Instagram Reels diretamente na memória do seu smartphone (Android ou iPhone) ou computador, mantendo o áudio original e alta resolução.
          </p>
        </header>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 shadow-2xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4 text-center">
            Experimente Agora
          </h2>
          <Downloader
            initialPlatform="instagram"
            placeholderText="Cole o link do Instagram Reel aqui..."
          />
        </div>

        {/* Content Body */}
        <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              O que são os Reels do Instagram?
            </h2>
            <p>
              Os Reels são vídeos curtos no formato vertical (9:16) criados para transmitir entretenimento, informações educacionais, notícias, tutoriais e tendências. Devido ao dinamismo do algoritmo da plataforma, muitos conteúdos interessantes acabam se perdendo no feed se você não os salvar no dispositivo para consulta posterior.
            </p>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Aviso de Limitação e Conformidade:</strong> O BaixarReels suporta apenas Reels públicos. Contas trancadas (privadas) ou conteúdos com restrições de idade e país não são acessíveis, em respeito absoluto às diretrizes de privacidade da plataforma Meta.
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Como copiar o link de um Reel do Instagram?
            </h2>
            <p>
              Antes de usar a ferramenta, você precisa obter a URL correta do vídeo. O procedimento é rápido:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Abra o aplicativo oficial do <strong>Instagram</strong> no seu celular ou acesse o site no computador.</li>
              <li>Navegue até o <strong>Reel</strong> que você deseja baixar.</li>
              <li>Toque no ícone de <strong>Compartilhar</strong> (ícone de aviãozinho de papel ou seta, localizado no lado direito da tela).</li>
              <li>No menu que surgir, selecione a opção <strong>Copiar link</strong>.</li>
            </ol>
            <p className="text-sm text-slate-500">
              O link copiado terá o formato aproximado: <code>https://www.instagram.com/reel/C2xxxxxxx/</code>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Como usar o BaixarReels para salvar o vídeo?
            </h2>
            <p>
              Com a URL em mãos, o processo de download leva menos de 5 segundos:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Acesse o <strong>BaixarReels</strong> pelo seu navegador web.</li>
              <li>Cole a URL no campo de busca (você pode tocar no botão <strong>Colar</strong> para facilitar).</li>
              <li>Pressione o botão azul <strong>Baixar agora</strong>.</li>
              <li>O sistema verificará o link e exibirá o cartão com a miniatura do vídeo. Clique em <strong>Baixar vídeo</strong> para concluir.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Como baixar Reels no Android?
            </h2>
            <p>
              No Android, o download é feito diretamente pelo navegador Google Chrome ou similar:
            </p>
            <p>
              Após clicar em <em>Baixar vídeo</em>, o arquivo MP4 será baixado na pasta <code>Downloads</code> do seu dispositivo. Você poderá encontrá-lo imediatamente no aplicativo <strong>Galeria</strong> ou <strong>Google Fotos</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Como baixar Reels no iPhone (iOS)?
            </h2>
            <p>
              No iPhone, recomendamos utilizar o navegador <strong>Safari</strong>:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Abra o Safari e acesse o BaixarReels.</li>
              <li>Cole o link do Reel e clique em Baixar.</li>
              <li>Quando o Safari perguntar se deseja baixar o arquivo, confirme.</li>
              <li>Toque no ícone de downloads do Safari (canto inferior esquerdo) e abra o arquivo baixado.</li>
              <li>Toque no botão Compartilhar do iOS e selecione <strong>Salvar Vídeo</strong> para enviá-lo ao rolo da câmera (app Fotos).</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Direitos Autorais e Uso Responsável
            </h2>
            <p>
              É fundamental ressaltar que os direitos de propriedade intelectual dos vídeos pertencem integralmente aos criadores originais de conteúdo. O BaixarReels destina-se ao armazenamento de cópias para estudo, consulta offline ou arquivamento de referências pessoais com a permissão do autor.
            </p>
            <p>
              Não utilize o material baixado para redistribuição comercial sem a devida autorização ou atribuição de autoria.
            </p>
          </section>
        </div>

        {/* Back Link */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/instagram"
            className="inline-flex items-center gap-2 text-sm font-semibold text-pink-600 hover:text-pink-800"
          >
            ← Voltar para Baixador do Instagram
          </Link>
          <Link
            href="/como-baixar-reels-do-facebook"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Ver Guia para Facebook Reels →
          </Link>
        </div>
      </article>
    </div>
  );
}

