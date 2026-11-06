import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ShieldCheck, Scale, ArrowRight, ExternalLink } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Aviso Legal e Isenção de Responsabilidade | BaixarReels",
  description:
    "Aviso legal, declaração de não afiliação com a Meta Platforms (Instagram/Facebook) e diretrizes de isenção de responsabilidade sobre o uso do BaixarReels.",
  alternates: {
    canonical: "https://www.baixarreels.bond/aviso-legal",
  },
  openGraph: {
    title: "Aviso Legal e Isenção de Responsabilidade | BaixarReels",
    description:
      "Declaração de isenção de responsabilidade e não afiliação do serviço BaixarReels em relação à Meta, Instagram e Facebook.",
    url: "https://www.baixarreels.bond/aviso-legal",
    locale: "pt_BR",
    type: "website",
  },
};

export default function AvisoLegalPage() {
  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Aviso Legal", url: "https://www.baixarreels.bond/aviso-legal" },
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
          <span className="text-zinc-300 font-medium">Aviso Legal</span>
        </nav>

        {/* Page Header */}
        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <AlertTriangle className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Isenção de Responsabilidade</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Aviso Legal
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        {/* Primary Callout Box */}
        <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed mb-8 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            O <strong>BaixarReels</strong> é um utilitário web de extração de mídia estritamente independente. O serviço não é associado, patrocinado, afiliado ou endossado pela <strong>Meta Platforms, Inc.</strong>, pelo <strong>Instagram</strong> ou pelo <strong>Facebook</strong>.
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#a7f432]" />
              1. Marcas Registradas de Terceiros
            </h2>
            <p className="text-zinc-400">
              Os nomes &quot;Instagram&quot;, &quot;Facebook&quot;, &quot;Reels&quot;, bem como logotipos associados e marcas nominativas, são marcas registradas de propriedade exclusiva da <strong>Meta Platforms, Inc.</strong> nos Estados Unidos, no Brasil e em outros países.
            </p>
            <p className="text-zinc-400">
              O uso de tais marcas em nosso site é estritamente descritivo (<em>nominative fair use</em>), tendo como única finalidade orientar os internautas sobre a compatibilidade técnica da nossa ferramenta com os respectivos serviços.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#a7f432]" />
              2. Natureza do Serviço e Ausência de Hospedagem
            </h2>
            <p className="text-zinc-400">
              O BaixarReels atua exclusivamente como um cliente web que consulta links públicos fornecidos pelo próprio usuário. Esclarecemos que:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400 pl-2">
              <li>Não mantemos, não armazenamos e não catalogamos vídeos ou arquivos de áudio em nossos servidores;</li>
              <li>Não quebramos travas de segurança de contas privadas ou perfis restritos;</li>
              <li>Todos os downloads são efetuados diretamente dos servidores CDN oficiais das próprias redes sociais;</li>
              <li>Não alteramos os arquivos originais nem introduzimos marcas d&apos;água ou modificações no conteúdo.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#a7f432]" />
              3. Responsabilidade do Usuário
            </h2>
            <p className="text-zinc-400">
              O usuário é o único e exclusivo responsável pelo uso que fizer dos arquivos baixados por meio desta ferramenta. Ao utilizar o BaixarReels, você declara que:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400 pl-2">
              <li>Possui autorização do titular dos direitos autorais para baixar a mídia, ou destina o conteúdo exclusivamente a fins pessoais, educacionais ou de cópia privada permitida em lei;</li>
              <li>Não utilizará o conteúdo baixado para fins comerciais, propaganda, revenda ou distribuição não autorizada;</li>
              <li>Não violará as diretrizes da comunidade ou termos de serviço das plataformas de origem.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#a7f432]" />
              4. Limitação de Garantias
            </h2>
            <p className="text-zinc-400">
              O serviço é fornecido &quot;no estado em que se encontra&quot; (<em>as is</em>) e &quot;conforme disponível&quot; (<em>as available</em>), sem qualquer garantia expressa ou implícita de disponibilidade contínua, ausência de falhas técnicas ou adequação a propósitos específicos.
            </p>
            <p className="text-zinc-400">
              Mudanças na infraestrutura das redes sociais podem ocasionar instabilidades temporárias no funcionamento do extrator, as quais nossa equipe busca solucionar prontamente.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold font-mono text-white flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#a7f432]" />
              5. Denúncias e Remoções (DMCA)
            </h2>
            <p className="text-zinc-400">
              Respeitamos integralmente a propriedade intelectual. Se você é titular de direitos autorais e deseja solicitar o bloqueio de determinado link em nossa ferramenta, siga as orientações detalhadas em nossa página de <Link href="/copyright" className="text-[#a7f432] hover:underline font-mono">Direitos Autorais e DMCA</Link> ou envie uma notificação para <a href="mailto:dmca@baixarreels.bond" className="text-[#a7f432] hover:underline font-mono">dmca@baixarreels.bond</a>.
            </p>
          </section>

          <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500">
            <Link href="/termos" className="hover:text-white transition-colors">
              &larr; Ver Termos de Uso
            </Link>
            <Link href="/privacidade" className="hover:text-white transition-colors">
              Ver Política de Privacidade &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

