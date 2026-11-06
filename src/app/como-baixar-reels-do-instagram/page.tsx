import type { Metadata } from "next";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { InstagramIcon } from "@/components/icons";
import { ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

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
    <div className="py-12 bg-black min-h-screen">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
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

        {/* Header */}
        <header className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <InstagramIcon className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Guia Prático</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Como Baixar Reels do Instagram no Celular e PC
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Aprenda a salvar vídeos do Instagram Reels diretamente no seu smartphone (Android ou iPhone) ou computador, mantendo a qualidade original e o áudio integrado.
          </p>
        </header>

        {/* Embedded Downloader Widget */}
        <div className="my-8 p-5 bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-lg">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#a7f432] mb-3 text-center">
            Testar ferramenta agora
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
              O que são os Reels do Instagram?
            </h2>
            <p className="text-zinc-400">
              Os Reels são vídeos curtos em formato vertical (9:16) amplamente utilizados para compartilhar tutoriais, tendências, música e conteúdos de entretenimento. Para arquivar referências de trabalho, estudos ou rever vídeos offline, muitos usuários optam por salvá-los localmente.
            </p>
            <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#27272a] text-xs text-zinc-400 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Atenção à Privacidade:</strong> Apenas Reels de perfis públicos podem ser processados. O BaixarReels respeita rigorosamente as diretrizes da plataforma e não acessa perfis privados.
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Como copiar o link do Reel
            </h2>
            <p className="text-zinc-400">
              Para obter o endereço do vídeo no aplicativo do Instagram:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Abra o aplicativo oficial do <strong className="text-zinc-200">Instagram</strong> no celular ou acesse o site no computador.</li>
              <li>Acesse o <strong className="text-zinc-200">Reel</strong> desejado.</li>
              <li>Toque no ícone de <strong className="text-zinc-200">Compartilhar</strong> (ícone de avião ou seta à direita da tela).</li>
              <li>Toque na opção <strong className="text-zinc-200">Copiar link</strong>.</li>
            </ol>
            <p className="text-xs text-zinc-500 font-mono p-2.5 rounded-lg bg-[#141414] border border-[#1f1f1f]">
              Exemplo: https://www.instagram.com/reel/C2xxxxxxx/
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Como salvar no iPhone (iOS)
            </h2>
            <p className="text-zinc-400">
              No iPhone, recomendamos utilizar o navegador <strong className="text-zinc-200">Safari</strong>:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-400">
              <li>Acesse o BaixarReels pelo Safari e cole o link no campo de busca.</li>
              <li>Toque no botão <strong className="text-[#a7f432]">Baixar</strong>.</li>
              <li>Quando o Safari exibir a confirmação de download, confirme.</li>
              <li>Abra a pasta de downloads do Safari, toque no vídeo baixado, selecione o ícone de compartilhamento do iOS e toque em <strong className="text-white">Salvar Vídeo</strong> para enviá-lo ao rolo da câmera (app Fotos).</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Como salvar no Android
            </h2>
            <p className="text-zinc-400">
              No Android, o processo pelo navegador Chrome é direto: após clicar em <em>Baixar vídeo</em>, o arquivo MP4 é gravado diretamente na pasta <code>Downloads</code> do aparelho e fica visível imediatamente na Galeria ou no Google Fotos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white">
              Uso consciente e direitos autorais
            </h2>
            <p className="text-zinc-400">
              Os direitos de propriedade intelectual dos vídeos pertencem exclusivamente aos autores originais. Utilize o download de vídeos para fins de estudo, arquivamento pessoal ou consulta offline com o devido consentimento dos criadores.
            </p>
          </section>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-6 border-t border-[#1f1f1f] flex items-center justify-between text-xs font-mono font-medium">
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
