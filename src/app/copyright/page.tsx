import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Mail, CheckCircle2, AlertCircle } from "lucide-react";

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
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Direitos Autorais</span>
        </nav>

        <header className="mb-10 pb-6 border-b border-slate-200">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <ShieldAlert className="w-4 h-4" />
            <span>Proteção à Propriedade Intelectual</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Direitos Autorais e Notificações DMCA
          </h1>
          <p className="text-sm text-slate-500">
            Procedimento oficial de notificação e remoção (Notice and Takedown)
          </p>
        </header>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              1. Declaração de Princípios
            </h2>
            <p>
              O <strong>BaixarReels</strong> respeita a propriedade intelectual de terceiros e espera que seus visitantes ajam em conformidade com as leis de direitos autorais aplicáveis no Brasil (Lei nº 9.610/1998) e internacionalmente (incluindo o Digital Millennium Copyright Act - DMCA).
            </p>
            <p>
              Ressaltamos expressamente que o BaixarReels <strong>não hospeda nem transmite de forma permanente quaisquer arquivos de vídeo</strong>. A plataforma funciona estritamente como um intermediador tecnológico que localiza recursos públicos previamente disponibilizados na internet pelas plataformas oficiais.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              2. Como enviar uma notificação de infração
            </h2>
            <p>
              Caso você seja o detentor legítimo dos direitos autorais de um Reel ou represente formalmente o titular, e acredite que seu conteúdo não deva ser processado ou consultado através de nossa ferramenta, solicitamos que nos envie uma notificação por escrito contendo os seguintes elementos obrigatórios:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Identificação detalhada da obra protegida por direitos autorais supostamente violada.</li>
              <li>A URL exata do Reel (Instagram ou Facebook) que você deseja bloquear no BaixarReels.</li>
              <li>Seus dados de contato completos (nome completo, cargo ou relação com o titular, e-mail institucional e telefone).</li>
              <li>Uma declaração de boa-fé afirmando que o uso contestado do material não foi autorizado pelo titular dos direitos ou pela lei.</li>
              <li>Uma declaração sob pena de perjúrio de que as informações fornecidas na notificação são precisas e que você é o titular dos direitos ou está autorizado a agir em seu nome.</li>
              <li>Assinatura física ou eletrônica da pessoa autorizada.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              3. Canal de Envio e Prazo de Atendimento
            </h2>
            <p>
              As notificações de infração de direitos autorais devem ser enviadas diretamente através do nosso formulário formal ou para o endereço de e-mail dedicado:
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  E-mail Oficial para Assuntos de Copyright / DMCA
                </span>
                <span className="text-base font-bold text-blue-600">
                  dmca@baixarreels.bond
                </span>
              </div>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-2xs"
              >
                <Mail className="w-4 h-4" />
                Preencher formulário de denúncia
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Comprometemo-nos a responder e aplicar o bloqueio técnico da URL contestada em nossa plataforma em até 48 horas úteis após a confirmação da titularidade.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              4. Bloqueio Permanente de URLs
            </h2>
            <p>
              Ao receber uma notificação válida, o BaixarReels inclui a URL e seu identificador em uma lista de exclusão estrita, impossibilitando novas consultas ou processamentos do referido vídeo através da nossa infraestrutura.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

