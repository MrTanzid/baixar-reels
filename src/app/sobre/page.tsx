import type { Metadata } from "next";
import Link from "next/link";
import { Users, ShieldCheck, Zap, Server, Globe2, Award, HeartHandshake, ArrowRight } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/structured-data";

export const metadata: Metadata = {
  title: "Quem Somos | Sobre o Projeto BaixarReels",
  description:
    "Conheça a história, missão e princípios de engenharia por trás do BaixarReels, a ferramenta independente mais rápida para salvar vídeos do Instagram e Facebook.",
  alternates: {
    canonical: "https://www.baixarreels.bond/sobre",
  },
  openGraph: {
    title: "Quem Somos | Sobre o Projeto BaixarReels",
    description:
      "Conheça a história, missão e tecnologia do BaixarReels. Engenharia web moderna com foco em privacidade, velocidade e zero anúncios invasivos.",
    url: "https://www.baixarreels.bond/sobre",
    locale: "pt_BR",
    type: "website",
  },
};

export default function SobrePage() {
  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Sobre Nós", url: "https://www.baixarreels.bond/sobre" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbItems} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-lime transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Sobre</span>
        </nav>

        {/* Page Header */}
        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-lime" />
            <Users className="w-3.5 h-3.5 text-lime" />
            <span>Transparência &amp; Engenharia</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Sobre o BaixarReels
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Conheça quem constrói a ferramenta e nossos princípios operacionais
          </p>
        </header>

        {/* Highlight Stats / Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-semibold font-mono text-white mb-0.5">
              <Zap className="w-3.5 h-3.5 text-lime" />
              <span>Velocidade Pura</span>
            </div>
            <div className="text-zinc-400 leading-relaxed">
              Resolução de streams em menos de 2 segundos direto da CDN original.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-semibold font-mono text-white mb-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-lime" />
              <span>Zero Rastreamento</span>
            </div>
            <div className="text-zinc-400 leading-relaxed">
              Sem contas, sem senhas, sem gravação de logs pessoais ou histórico de download.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-semibold font-mono text-white mb-0.5">
              <Globe2 className="w-3.5 h-3.5 text-lime" />
              <span>100% Gratuito</span>
            </div>
            <div className="text-zinc-400 leading-relaxed">
              Acesso irrestrito a todos os usuários da web do Brasil e do mundo.
            </div>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="space-y-8 text-zinc-300 leading-relaxed text-sm">
          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-lime" />
              1. Nossa Missão
            </h2>
            <p className="text-zinc-400">
              O <strong className="text-white">BaixarReels</strong> nasceu com um propósito simples e transparente: devolver aos criadores de conteúdo, pesquisadores, educadores e usuários comuns o controle sobre as mídias públicas que eles assistem na internet.
            </p>
            <p className="text-zinc-400">
              Cansados de ferramentas saturadas de anúncios enganosos em tela cheia, redirecionamentos maliciosos e aplicativos invasivos que exigem a senha do Instagram ou Facebook, decidimos construir uma solução moderna baseada na web: limpa, ultrarrápida, respeitosa à privacidade e acessível por qualquer navegador moderno.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-lime" />
              2. Como Nossa Tecnologia Funciona
            </h2>
            <p className="text-zinc-400">
              Diferente de métodos amadores como gravação de tela de celular (que degradam a imagem para 720p e gravam ruído de microfone), o BaixarReels atua como um ponteiro de fluxo:
            </p>
            <ul className="list-disc list-inside space-y-2 text-zinc-400 pl-2">
              <li>
                <strong className="text-zinc-200">Extração Direta de Stream:</strong> Quando você insere uma URL pública, nossos servidores consultam os metadados abertos da publicação e localizam o endereço de entrega (CDN) direto da mídia.
              </li>
              <li>
                <strong className="text-zinc-200">Entrega do Arquivo Original:</strong> Entregamos o arquivo de vídeo MP4 nativo com resolução de até 1080p Full HD e áudio estéreo AAC original de 48 kHz.
              </li>
              <li>
                <strong className="text-zinc-200">Sem Armazenamento Central:</strong> O BaixarReels não hospeda vídeos em servidores próprios nem mantém um repositório de conteúdos baixados. Toda transferência ocorre de ponta a ponta.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-lime" />
              3. Ética e Uso Responsável
            </h2>
            <p className="text-zinc-400">
              Acreditamos no uso consciente e ético da internet. O BaixarReels foi desenvolvido para fins pessoais legítimos, tais como:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400 pl-2">
              <li>Visualização offline em viagens ou locais sem conexão estável;</li>
              <li>Backup de segurança das suas próprias publicações e criações;</li>
              <li>Pesquisa acadêmica, estudos de caso e análise de tendências de design;</li>
              <li>Arquivamento de tutoriais educativos e receitas culinárias.</li>
            </ul>
            <p className="text-zinc-400">
              Não incentivamos e não apoiamos a pirataria, a apropriação indevida de autoria ou a revenda comercial de conteúdos de terceiros. Para saber mais sobre como tratamos solicitações de direitos autorais, consulte nossa página de <Link href="/copyright" className="text-lime hover:underline font-mono">Direitos Autorais e DMCA</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold font-mono text-white flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-lime" />
              4. Ecossistema TTech e Independência
            </h2>
            <p className="text-zinc-400">
              O BaixarReels faz parte do ecossistema tecnológico <a href="https://www.ttech.bond" target="_blank" rel="noopener noreferrer" className="text-lime hover:underline font-mono font-semibold">TTech (ttech.bond)</a>, uma plataforma global que desenvolve ferramentas digitais gratuitas focadas em produtividade, cálculos e processamento moderno com total respeito à privacidade do usuário.
            </p>
            <p className="text-zinc-400">
              Somos um utilitário técnico independente. Não possuímos qualquer vínculo societário, afiliação, patrocínio ou endosso da <strong className="text-zinc-200">Meta Platforms, Inc.</strong>, do <strong className="text-zinc-200">Instagram</strong> ou do <strong className="text-zinc-200">Facebook</strong>. Todas as marcas nominativas e logotipos exibidos pertencem aos seus respectivos proprietários e são utilizados aqui exclusivamente com finalidade descritiva e informativa.
            </p>

            <div className="pt-2">
              <a
                href="https://www.ttech.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/60 transition-all text-xs w-full sm:w-auto"
              >
                <div className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                <div>
                  <div className="font-mono font-semibold text-white group-hover:text-lime transition-colors">
                    Conheça a TTech (ttech.bond)
                  </div>
                  <div className="text-zinc-500 text-[11px]">
                    Mais de 430 ferramentas online gratuitas para criadores, estudantes e desenvolvedores.
                  </div>
                </div>
                <span className="text-zinc-400 group-hover:text-white font-mono ml-auto">↗</span>
              </a>
            </div>
          </section>

          {/* Contact Box */}
          <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 mt-8">
            <h3 className="text-base font-bold font-mono text-white">Precisa falar com nossa equipe?</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Dúvidas técnicas, sugestões de novos recursos, relatórios de bugs ou comunicações institucionais podem ser enviados pelo nosso canal de atendimento:
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lime text-black font-mono font-bold text-xs hover:bg-[#bbf758] transition-colors"
              >
                <span>Fale Conosco</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="mailto:suporte@baixarreels.bond"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141414] text-zinc-200 border border-[#27272a] font-mono text-xs hover:border-lime/40 transition-colors"
              >
                <span>suporte@baixarreels.bond</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

