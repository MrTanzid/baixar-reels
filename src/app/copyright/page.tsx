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
    <div className="py-12 bg-black min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Direitos Autorais</span>
        </nav>

        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <ShieldAlert className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Propriedade Intelectual</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Direitos Autorais e DMCA
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Procedimento formal para notificação e bloqueio de URLs
          </p>
        </header>

        <div className="space-y-6 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">
              1. Declaração de Princípios
            </h2>
            <p className="text-zinc-400">
              O <strong className="text-white">BaixarReels</strong> apoia e respeita integralmente os direitos de propriedade intelectual de criadores de conteúdo, agindo em estrita conformidade com a Lei de Direitos Autorais do Brasil (Lei nº 9.610/1998) e o Digital Millennium Copyright Act (DMCA).
            </p>
            <p className="text-zinc-400">
              Ressaltamos que a plataforma <strong className="text-white">não hospeda nem replica de forma permanente nenhum arquivo em servidores próprios</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">
              2. Procedimento de Notificação (Notice and Takedown)
            </h2>
            <p className="text-zinc-400">
              Se você é o titular de direitos autorais de um vídeo público do Instagram ou Facebook e não deseja que sua URL seja processada ou consultada em nosso sistema, forneça:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-zinc-400">
              <li>Identificação clara da obra protegida por direitos autorais.</li>
              <li>A URL exata do Reel a ser bloqueado.</li>
              <li>Dados de contato para confirmação da titularidade.</li>
              <li>Declaração de boa-fé afirmando que o uso contestado não foi autorizado.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white">
              3. Envio de Notificações
            </h2>
            <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div>
                <div className="font-semibold text-zinc-500 uppercase font-mono tracking-wider text-[10px]">
                  E-mail Oficial DMCA
                </div>
                <div className="font-mono text-[#a7f432] text-sm font-semibold">
                  dmca@baixarreels.bond
                </div>
              </div>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#a7f432] text-black font-bold hover:bg-[#bbf758] transition-all shadow-[0_0_15px_rgba(167,244,50,0.2)]"
              >
                <Mail className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Formulário de denúncia</span>
              </Link>
            </div>
            <p className="text-xs font-mono text-zinc-500">
              A aplicação do bloqueio técnico da URL contestada é concluída em até 48 horas úteis após a confirmação.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
