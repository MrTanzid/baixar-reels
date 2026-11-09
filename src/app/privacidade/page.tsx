import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Megaphone } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Política de Privacidade | BaixarReels",
  description:
    "Saiba como o BaixarReels protege seus dados. Política de privacidade em conformidade com a LGPD, sem cadastro e com retenção mínima de informações.",
  alternates: {
    canonical: "https://www.baixarreels.bond/privacidade",
  },
};

export default function PrivacidadePage() {
  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Política de Privacidade", url: "https://www.baixarreels.bond/privacidade" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen">
      <BreadcrumbStructuredData items={breadcrumbItems} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Privacidade</span>
        </nav>

        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <ShieldCheck className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>LGPD (Lei 13.709/2018)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Política de Privacidade
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        {/* 3 Pillar Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">Sem cadastro</div>
            <div className="text-zinc-400 leading-relaxed">Nenhum dado pessoal, conta ou senha é solicitado.</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">Zero persistência</div>
            <div className="text-zinc-400 leading-relaxed">Vídeos não são armazenados em nossos servidores.</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="font-semibold font-mono text-white mb-0.5">Links temporários</div>
            <div className="text-zinc-400 leading-relaxed">Sessões e buffers expiram em menos de 1 hora.</div>
          </div>
        </div>

        <div className="space-y-6 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">1. Princípio da Minimização de Dados</h2>
            <p className="text-zinc-400">
              O <strong className="text-white">BaixarReels</strong> opera sob o princípio estrito de que nenhum dado desnecessário ao processamento técnico imediato deve ser coletado ou armazenado. Não solicitamos logins de redes sociais, números de telefone, dados de cartão ou nomes de usuários.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">2. Tratamento Técnico de Informações</h2>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-zinc-400">
              <li>
                <strong className="text-white">URLs processadas:</strong> Endereços públicos colados no sistema são validados para extração do fluxo permitido e criptografados em hash SHA-256 unidirecional em nossos registros operacionais.
              </li>
              <li>
                <strong className="text-white">Endereço IP:</strong> Consultas e requisições à API têm seus identificadores de rede agregados temporariamente no Upstash Redis exclusivamente para prevenção de ataques DDoS e aplicação de limites de taxa (rate limiting), sendo eliminados periodicamente.
              </li>
              <li>
                <strong className="text-white">Comunicações de Suporte:</strong> Mensagens enviadas no formulário de contato são utilizadas apenas para atender à respectiva solicitação ou denúncia legal.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">3. Inexistência de Hospedagem de Vídeos</h2>
            <p className="text-zinc-400">
              Não mantemos bibliotecas ou bancos de dados com cópias de arquivos de vídeo. A entrega de arquivos ocorre de ponta a ponta e qualquer buffer intermediário é purgado imediatamente após o encerramento do download.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold font-mono text-white">4. Direitos do Titular (LGPD)</h2>
            <p className="text-zinc-400">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), qualquer titular de dados pode solicitar esclarecimentos ou requerer a exclusão de eventuais comunicações mantidas em canais de suporte através da nossa página de{" "}
              <Link href="/contato" className="text-[#a7f432] underline font-medium">
                Contato
              </Link>
              .
            </p>
          </section>

          {/* Section 5: Mandatory Google AdSense & Third-Party Advertising Policy */}
          <section className="space-y-3 pt-4 border-t border-[#1f1f1f]">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#a7f432]" />
              <span>5. Publicidade, Parceiros Terceiros e Cookies do Google</span>
            </h2>
            <div className="space-y-2 text-zinc-400 text-xs sm:text-sm leading-relaxed">
              <p>
                Para manter nossos servidores ativos e o serviço 100% gratuito ao público, veiculamos anúncios fornecidos por redes parceiras terceirizadas, incluindo o <strong className="text-white">Google AdSense</strong>.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-zinc-400">
                <li>
                  Fornecedores terceiros, incluindo o Google, utilizam cookies para veicular anúncios com base em visitas anteriores dos usuários a este ou a outros sites na internet.
                </li>
                <li>
                  O uso de cookies de publicidade pelo Google permite que ele e seus parceiros veiculem anúncios para os usuários com base nas visitas a seus sites e/ou a outros sites na Internet.
                </li>
                <li>
                  Os usuários podem desativar a publicidade personalizada acessando as{" "}
                  <a
                    href="https://myadcenter.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a7f432] underline font-medium"
                  >
                    Configurações de Anúncios do Google (Minha Central de Anúncios)
                  </a>
                  . Alternativamente, você pode desativar o uso de cookies de terceiros para publicidade personalizada acessando{" "}
                  <a
                    href="http://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a7f432] underline font-medium"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
              <p className="pt-1">
                Para detalhes adicionais sobre as categorias de cookies utilizadas, consulte nossa{" "}
                <Link href="/politica-de-cookies" className="text-[#a7f432] underline font-medium">
                  Política de Cookies
                </Link>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
