import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, EyeOff, Trash2 } from "lucide-react";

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
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Privacidade</span>
        </nav>

        <header className="mb-10 pb-6 border-b border-slate-200">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Conformidade com a LGPD (Lei 13.709/2018)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Política de Privacidade
          </h1>
          <p className="text-sm text-slate-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
              <EyeOff className="w-4 h-4 text-blue-600" />
              <span>Sem Cadastro</span>
            </div>
            <p className="text-xs text-slate-600">
              Não coletamos seu nome, senha, número de telefone ou perfis de redes sociais.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>Zero Armazenamento</span>
            </div>
            <p className="text-xs text-slate-600">
              Não mantemos cópias permanentes dos vídeos processados em nossos servidores.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
              <Trash2 className="w-4 h-4 text-amber-600" />
              <span>Exclusão Automática</span>
            </div>
            <p className="text-xs text-slate-600">
              Arquivos temporários e links de download expiram e são excluídos em menos de 1 hora.
            </p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Introdução</h2>
            <p>
              O <strong>BaixarReels</strong> (acessível através do domínio <code>https://www.baixarreels.bond</code>) preza pela transparência, privacidade e proteção dos dados pessoais de todos os seus visitantes. Esta Política de Privacidade descreve as práticas adotadas em relação às informações tratadas durante a utilização dos nossos serviços.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Quais dados processamos?</h2>
            <p>
              Operamos sob o princípio da <em>minimização de dados</em>. Para o funcionamento básico da ferramenta:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>URLs submetidas:</strong> Ao colar um link do Facebook ou Instagram, o endereço é processado em tempo de execução para verificar a disponibilidade do arquivo de mídia. As URLs originais não são comercializadas e seus registros operacionais são anonimizados (criptografados em hash unidirecional).
              </li>
              <li>
                <strong>Endereço IP e Logs Técnicos:</strong> Para prevenção de fraudes, ataques de negação de serviço (DDoS) e aplicação de limites de taxa (rate limiting), os endereços IP dos solicitantes são consultados de forma agregada e mantidos em memória temporária (Redis), sendo descartados periodicamente.
              </li>
              <li>
                <strong>Dados de Contato ou Denúncias:</strong> Caso você envie uma mensagem através do nosso formulário de contato ou reporte uma infração de direitos autorais, o endereço de e-mail informado será utilizado exclusivamente para responder à solicitação.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Armazenamento e Retenção de Vídeos</h2>
            <p>
              O BaixarReels <strong>não hospeda nem constrói arquivos ou bibliotecas permanentes de vídeos</strong>. Quando você solicita um download:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>A ferramenta atua como um intermediador técnico entre a URL pública e seu navegador.</li>
              <li>Quaisquer buffers ou ponteiros temporários criados para a entrega do arquivo têm validade máxima de até 1 (uma) hora e são eliminados de forma irrecuperável.</li>
              <li>Metadados técnicos de processamento (status de execução do job) expiram automaticamente após 24 horas.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Cookies e Tecnologias de Medição</h2>
            <p>
              Utilizamos cookies essenciais de sessão e ferramentas padrão de análise de audiência (Google Analytics 4 e Google Search Console) com anonimização de IP ativada. Essas ferramentas nos ajudam a entender quais páginas são mais visitadas e identificar instabilidades de desempenho, sem rastrear a identidade individual dos usuários.
            </p>
            <p>
              Você pode desativar o armazenamento de cookies diretamente nas configurações do seu navegador a qualquer momento.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Seus Direitos (LGPD)</h2>
            <p>
              De acordo com a Lei Geral de Proteção de Dados Pessoais do Brasil (LGPD - Lei nº 13.709/2018), você tem o direito de solicitar a confirmação da existência de tratamento, correção de dados incompletos ou eliminação de informações enviadas em canais de suporte. Como não mantemos perfis cadastrais nem bancos de dados com identificação pessoal de visitantes, a grande maioria das interações na plataforma é estritamente anônima.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Contato com o Encarregado de Dados</h2>
            <p>
              Para dúvidas, solicitações ou esclarecimentos sobre a nossa Política de Privacidade, entre em contato através da nossa página de{" "}
              <Link href="/contato" className="text-blue-600 underline font-medium">
                Contato e Suporte
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

