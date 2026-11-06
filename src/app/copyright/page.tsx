import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Direitos Autorais e Notificação DMCA | BaixarReels",
  description:
    "Informações sobre direitos autorais, conformidade com a DMCA e procedimento formal para notificação e remoção de conteúdo no BaixarReels.",
  alternates: {
    canonical: "https://www.baixarreels.bond/copyright",
  },
};

export default function CopyrightPage() {
  return (
    <div className="py-10 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-6">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Direitos Autorais</span>
        </nav>

        <header className="mb-8 pb-5 border-b border-zinc-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-3">
            <ShieldAlert className="w-3.5 h-3.5 opacity-70" />
            <span>Propriedade Intelectual</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mb-1">
            Direitos Autorais e DMCA
          </h1>
          <p className="text-xs text-zinc-500">
            Procedimento formal para notificação e bloqueio de URLs
          </p>
        </header>

        <div className="space-y-6 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">
              1. Declaração de Princípios
            </h2>
            <p className="text-zinc-400">
              O <strong className="text-zinc-200">BaixarReels</strong> apoia e respeita integralmente os direitos de propriedade intelectual de criadores de conteúdo, agindo em estrita conformidade com a Lei de Direitos Autorais do Brasil (Lei nº 9.610/1998) e o Digital Millennium Copyright Act (DMCA).
            </p>
            <p className="text-zinc-400">
              Ressaltamos que a plataforma <strong className="text-zinc-200">não hospeda nem replica de forma permanente nenhum arquivo em servidores próprios</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">
              2. Procedimento de Notificação (Notice and Takedown)
            </h2>
            <p className="text-zinc-400">
              Se você é o titular de direitos autorais de um vídeo público do Instagram ou Facebook e não deseja que sua URL seja processada ou consultada em nosso sistema, forneça:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-400">
              <li>Identificação clara da obra protegida por direitos autorais.</li>
              <li>A URL exata do Reel a ser bloqueado.</li>
              <li>Dados de contato para confirmação da titularidade.</li>
              <li>Declaração de boa-fé afirmando que o uso contestado não foi autorizado.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-zinc-100">
              3. Envio de Notificações
            </h2>
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <div className="font-semibold text-zinc-400 uppercase tracking-wide text-[10px]">
                  E-mail Oficial DMCA
                </div>
                <div className="font-mono text-zinc-100 text-sm font-semibold">
                  dmca@baixarreels.bond
                </div>
              </div>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Formulário de denúncia</span>
              </Link>
            </div>
            <p className="text-xs text-zinc-500">
              A aplicação do bloqueio técnico da URL contestada é concluída em até 48 horas úteis após a confirmação.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
