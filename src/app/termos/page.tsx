import type { Metadata } from "next";
import Link from "next/link";
import { FileText, AlertCircle, ShieldAlert } from "lucide-react";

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
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Termos de Uso</span>
        </nav>

        <header className="mb-10 pb-6 border-b border-slate-200">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <FileText className="w-4 h-4" />
            <span>Condições Gerais de Serviço</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Termos de Uso
          </h1>
          <p className="text-sm text-slate-500">
            Última atualização: Novembro de 2026
          </p>
        </header>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar ou utilizar a plataforma <strong>BaixarReels</strong> (disponível no endereço eletrônico <code>https://www.baixarreels.bond</code>), você declara ter lido, compreendido e concordado expressamente com estes Termos de Uso. Caso discorde de qualquer disposição deste instrumento, solicitamos que interrompa imediatamente o uso do website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Descrição do Serviço</h2>
            <p>
              O BaixarReels oferece aos usuários uma ferramenta gratuita de interface web para verificação de disponibilidade e download de arquivos de vídeo públicos veiculados nas redes sociais Instagram e Facebook. O serviço opera de maneira autônoma, sem exigir criação de conta de usuário ou download de aplicativos dedicados.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Uso Autorizado e Responsabilidades do Usuário</h2>
            <p>
              O usuário concorda em utilizar a ferramenta estritamente para finalidades legais e permitidas pela legislação brasileira e internacional. É expressamente proibido:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Utilizar o serviço para obter conteúdos que violem direitos de terceiros (propriedade intelectual, direitos de imagem ou privacidade).</li>
              <li>Tentar contornar mecanismos de autenticação, barreiras de proteção DRM ou acessar perfis privados.</li>
              <li>Realizar requisições automatizadas abusivas (scraping abusivo, ataques de negação de serviço ou sobrecarga intencional da infraestrutura).</li>
              <li>Baixar conteúdos para redistribuição comercial, monetização não autorizada ou revenda.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Propriedade Intelectual e Ausência de Vínculo</h2>
            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 space-y-2 text-sm">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldAlert className="w-4 h-4 text-slate-700" />
                <span>Independência do Serviço</span>
              </div>
              <p>
                O BaixarReels é uma iniciativa independente e não possui filiação, patrocínio, licenciamento ou qualquer relação oficial com a <strong>Meta Platforms, Inc.</strong>, o <strong>Instagram</strong> ou o <strong>Facebook</strong>. As marcas, logotipos e nomes citados pertencem aos seus respectivos titulares e são utilizados estritamente para identificação de compatibilidade técnica.
              </p>
            </div>
            <p>
              A titularidade dos direitos autorais sobre qualquer vídeo processado permanece sob posse exclusiva do criador de conteúdo que realizou a publicação original. O BaixarReels não assume titularidade nem comercializa os arquivos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Isenção e Limitação de Responsabilidade</h2>
            <p>
              O serviço é disponibilizado &ldquo;como está&rdquo; (<em>as is</em>) e &ldquo;conforme disponível&rdquo; (<em>as available</em>). Não garantimos que a ferramenta funcionará ininterruptamente, livre de erros ou que qualquer link específico sempre terá opções de download disponíveis, visto que as redes sociais atualizam constantemente seus servidores e configurações de entrega.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Notificações de Infração e Contato</h2>
            <p>
              Respeitamos integralmente os direitos de criadores. Se você é titular de direitos autorais de algum vídeo e deseja bloquear links ou reportar abusos, consulte as instruções detalhadas em nossa página de{" "}
              <Link href="/copyright" className="text-blue-600 underline font-medium">
                Direitos Autorais e DMCA
              </Link>{" "}
              ou entre em contato através de nossa página de{" "}
              <Link href="/contato" className="text-blue-600 underline font-medium">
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

