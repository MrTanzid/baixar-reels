import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso | BaixarReels",
  description:
    "Leia os termos de uso do serviço BaixarReels. Regras de utilização, conformidade de direitos autorais e isenção de responsabilidade.",
  alternates: {
    canonical: "https://www.baixarreels.bond/termos",
  },
};

export default function TermosPage() {
  return (
    <div className="py-10 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-6">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Termos de Uso</span>
        </nav>

        <header className="mb-8 pb-5 border-b border-zinc-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-3">
            <FileText className="w-3.5 h-3.5 opacity-70" />
            <span>Condições de Uso</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mb-1">
            Termos de Uso
          </h1>
          <p className="text-xs text-zinc-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        <div className="space-y-6 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">1. Aceitação</h2>
            <p className="text-zinc-400">
              O acesso e a utilização do <strong className="text-zinc-200">BaixarReels</strong> implicam na aceitação integral das condições dispostas neste documento. Caso não concorde com os termos, encerre a utilização do serviço.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">2. Finalidade e Limites de Uso</h2>
            <p className="text-zinc-400">
              O BaixarReels fornece exclusivamente uma interface técnica para consulta e download de vídeos de acesso público disponíveis nas plataformas Instagram e Facebook. O usuário compromete-se a:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-zinc-400">
              <li>Utilizar a ferramenta para fins pessoais ou de cópia de segurança autorizada.</li>
              <li>Não utilizar o serviço para burlar restrições de contas privadas ou direitos autorais de terceiros.</li>
              <li>Não sobrecarregar intencionalmente a infraestrutura através de scripts abusivos.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">3. Isenção de Vínculo com a Meta Platforms</h2>
            <div className="p-3.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 leading-relaxed">
              O BaixarReels é uma ferramenta independente e não possui vínculo, parceria comercial, endosso ou afiliação oficial com a Meta Platforms, Inc., o Instagram ou o Facebook. As marcas citadas são de titularidade de seus respectivos proprietários e são empregadas unicamente para identificação de compatibilidade.
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">4. Propriedade Intelectual</h2>
            <p className="text-zinc-400">
              A titularidade de qualquer obra audiovisual permanece integralmente sob posse do criador ou detentor original de direitos. O BaixarReels não comercializa vídeos nem reivindica qualquer direito sobre eles.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
