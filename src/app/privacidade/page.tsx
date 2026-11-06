import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade | BaixarReels",
  description:
    "Saiba como o BaixarReels protege seus dados. Política de privacidade em conformidade com a LGPD, sem cadastro e com retenção mínima de informações.",
  alternates: {
    canonical: "https://www.baixarreels.bond/privacidade",
  },
};

export default function PrivacidadePage() {
  return (
    <div className="py-10 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-6">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Privacidade</span>
        </nav>

        <header className="mb-8 pb-5 border-b border-zinc-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 opacity-70" />
            <span>LGPD (Lei 13.709/2018)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mb-1">
            Política de Privacidade
          </h1>
          <p className="text-xs text-zinc-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        {/* 3 Pillar Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs">
            <div className="font-semibold text-zinc-200 mb-0.5">Sem cadastro</div>
            <div className="text-zinc-400">Nenhum dado pessoal, conta ou senha é solicitado.</div>
          </div>
          <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs">
            <div className="font-semibold text-zinc-200 mb-0.5">Zero persistência</div>
            <div className="text-zinc-400">Vídeos não são armazenados em nossos servidores.</div>
          </div>
          <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-xs">
            <div className="font-semibold text-zinc-200 mb-0.5">Links temporários</div>
            <div className="text-zinc-400">Sessões e buffers expiram em menos de 1 hora.</div>
          </div>
        </div>

        <div className="space-y-6 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">1. Princípio da Minimização de Dados</h2>
            <p className="text-zinc-400">
              O <strong className="text-zinc-200">BaixarReels</strong> opera sob o princípio estrito de que nenhum dado desnecessário ao processamento técnico imediato deve ser coletado ou armazenado. Não solicitamos logins de redes sociais, números de telefone, dados de cartão ou nomes de usuários.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">2. Tratamento Técnico de Informações</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-400">
              <li>
                <strong className="text-zinc-200">URLs processadas:</strong> Endereços públicos colados no sistema são validados para extração do fluxo permitido e criptografados em hash SHA-256 unidirecional em nossos registros operacionais.
              </li>
              <li>
                <strong className="text-zinc-200">Endereço IP:</strong> Consultas e requisições à API têm seus identificadores de rede agregados temporariamente no Upstash Redis exclusivamente para prevenção de ataques DDoS e aplicação de limites de taxa (rate limiting), sendo eliminados periodicamente.
              </li>
              <li>
                <strong className="text-zinc-200">Comunicações de Suporte:</strong> Mensagens enviadas no formulário de contato são utilizadas apenas para atender à respectiva solicitação ou denúncia legal.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">3. Inexistência de Hospedagem de Vídeos</h2>
            <p className="text-zinc-400">
              Não mantemos bibliotecas ou bancos de dados com cópias de arquivos de vídeo. A entrega de arquivos ocorre de ponta a ponta e qualquer buffer intermediário é purgado imediatamente após o encerramento do download.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-zinc-100">4. Direitos do Titular (LGPD)</h2>
            <p className="text-zinc-400">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), qualquer titular de dados pode solicitar esclarecimentos ou requerer a exclusão de eventuais comunicações mantidas em canais de suporte através da nossa página de{" "}
              <Link href="/contato" className="text-zinc-200 underline font-medium hover:text-blue-400">
                Contato
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
