import type { Metadata } from "next";
import Link from "next/link";
import { Cookie, ShieldCheck, Settings, Info } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Política de Cookies | BaixarReels",
  description:
    "Entenda como o BaixarReels utiliza cookies essenciais e analíticos em conformidade com a LGPD e saiba como gerenciar suas preferências no navegador.",
  alternates: {
    canonical: "https://www.baixarreels.bond/politica-de-cookies",
  },
  openGraph: {
    title: "Política de Cookies | BaixarReels",
    description:
      "Saiba como utilizamos cookies essenciais e de medição de audiência no BaixarReels de acordo com a LGPD e GDPR.",
    url: "https://www.baixarreels.bond/politica-de-cookies",
    locale: "pt_BR",
    type: "website",
  },
};

export default function PoliticaCookiesPage() {
  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Política de Cookies", url: "https://www.baixarreels.bond/politica-de-cookies" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbItems} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Cookies</span>
        </nav>

        {/* Page Header */}
        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <Cookie className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Transparência LGPD</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Política de Cookies
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        {/* Highlight Stats / Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">Essenciais Apenas</div>
            <div className="text-zinc-400 leading-relaxed">Não utilizamos cookies invasivos de criação de perfil publicitário.</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">IP Anonimizado</div>
            <div className="text-zinc-400 leading-relaxed">Métricas agregadas do Google Analytics com mascaramento de IP.</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">Controle Total</div>
            <div className="text-zinc-400 leading-relaxed">Você pode desativar ou apagar cookies direto pelo seu navegador.</div>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-[#a7f432]" />
              1. O Que São Cookies?
            </h2>
            <p className="text-zinc-400">
              Cookies são pequenos arquivos de texto enviados pelo servidor de um site e armazenados no navegador do seu dispositivo (celular, tablet ou computador). Eles auxiliam no funcionamento técnico do site, lembram configurações básicas de sessão e geram estatísticas anônimas de uso.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Cookie className="w-4 h-4 text-[#a7f432]" />
              2. Quais Categorias de Cookies Utilizamos?
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f]">
                <h3 className="text-xs font-mono font-bold text-white mb-1">A. Cookies Estritamente Necessários (Técnicos)</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Essenciais para o funcionamento básico e segurança da plataforma (como proteção contra ataques automatizados, balanceamento de carga e prevenção contra abuso de requisições). O site não opera adequadamente sem eles.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f]">
                <h3 className="text-xs font-mono font-bold text-white mb-1">B. Cookies Analíticos e de Desempenho</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Utilizamos serviços de medição de audiência (como o Google Analytics com anonimização ativa) para compreender quais páginas são mais acessadas, quais erros técnicos ocorrem e como aprimorar a velocidade do serviço. Esses dados são agregados e puramente estatísticos.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f]">
                <h3 className="text-xs font-mono font-bold text-white mb-1">C. Cookies de Publicidade e Redes Parceiras (Google AdSense)</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-2">
                  Para custear a infraestrutura de servidores e manter o serviço 100% gratuito e ilimitado para todos os usuários, veiculamos anúncios via redes parceiras certificadas, como o Google AdSense.
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  O Google e seus parceiros utilizam cookies para exibir anúncios com base em visitas anteriores a este e outros sites. Você pode desativar anúncios personalizados visitando as <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] underline">Configurações de Anúncios do Google</a> ou no portal <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] underline">AboutAds Choices</a>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#a7f432]" />
              3. Como Gerenciar ou Desativar Cookies
            </h2>
            <p className="text-zinc-400">
              Você tem total autonomia para aceitar, recusar ou excluir cookies a qualquer momento através das configurações do seu navegador web. Abaixo estão os links para as instruções dos navegadores mais utilizados:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400 pl-2 text-xs font-mono">
              <li>
                <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] hover:underline">
                  Google Chrome
                </a>
              </li>
              <li>
                <a href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] hover:underline">
                  Apple Safari
                </a>
              </li>
              <li>
                <a href="https://support.mozilla.org/pt-BR/kb/protecao-aprimorada-contra-rastreamento-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] hover:underline">
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a href="https://support.microsoft.com/pt-br/windows/gerenciar-cookies-no-microsoft-edge-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-[#a7f432] hover:underline">
                  Microsoft Edge
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#a7f432]" />
              4. Dúvidas e Atendimento
            </h2>
            <p className="text-zinc-400">
              Para obter mais informações sobre o tratamento de dados pessoais no BaixarReels, leia nossa <Link href="/privacidade" className="text-[#a7f432] hover:underline font-mono">Política de Privacidade</Link> ou entre em contato pelo e-mail <a href="mailto:privacidade@baixarreels.bond" className="text-[#a7f432] hover:underline font-mono">privacidade@baixarreels.bond</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

