import React from "react";
import Link from "next/link";
import { Downloader } from "@/components/downloader";
import { FAQ } from "@/components/faq";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  Copy,
  Download,
  CheckCircle,
  Lock,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 2. Hero Section */}
      <section className="relative pt-12 pb-16 md:pt-18 md:pb-20 bg-linear-to-b from-blue-50/60 via-slate-50 to-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100/70 text-blue-800 border border-blue-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Gratuito · Sem cadastro · 100% Online</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-5">
            Baixar Reels do <span className="text-blue-600">Instagram</span> e{" "}
            <span className="text-blue-600">Facebook</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Cole o link do Reel público para verificar a disponibilidade e baixar vídeos em alta resolução MP4 de forma simples, rápida e segura.
          </p>

          {/* 3. Main Downloader Component */}
          <div className="w-full">
            <Downloader />
          </div>
        </div>
      </section>

      {/* 4. Platform Identification Section */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Escolha por Plataforma
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              O BaixarReels detecta os links automaticamente, ou você pode acessar as páginas dedicadas:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Instagram Card */}
            <Link
              href="/instagram"
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-pink-300 hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                <InstagramIcon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-pink-600 transition-colors flex items-center gap-1.5">
                  Baixar Reels do Instagram
                  <span className="text-xs text-slate-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Compatível com links padrão do Instagram no formato /reel/ e /reels/. Rápido, sem perda de qualidade.
                </p>
              </div>
            </Link>

            {/* Facebook Card */}
            <Link
              href="/facebook"
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <FacebookIcon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                  Baixar Reels do Facebook
                  <span className="text-xs text-slate-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Suporta links do Facebook Reels, incluindo links de compartilhamento mobile (/share/r/).
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Trust and Usability Information */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Por que escolher o BaixarReels?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Desenvolvido com foco em velocidade, simplicidade e respeito à privacidade do usuário.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Privacidade Garantida
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Nunca solicitamos seus dados de login, e-mail ou senhas. Não armazenamos vídeos permanentemente em nossos servidores.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                100% Online e Sem Instalação
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Esqueça aplicativos pesados cheios de anúncios. O BaixarReels funciona perfeitamente em navegadores mobile (Chrome, Safari) e desktop.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Alta Resolução MP4
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Obtenha o vídeo original com a melhor taxa de bits e áudio sincronizado disponível, pronto para reprodução offline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How it Works Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Passo a Passo
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Como Baixar Reels em 3 Passos Simples
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Veja como é fácil salvar qualquer Reel público para assistir quando quiser:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4 shadow-sm text-lg">
                1
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 mb-3 text-slate-700">
                <Copy className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                1. Copie o Link do Reel
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                No app do Instagram ou Facebook, toque no botão <strong>Compartilhar</strong> (avião de papel ou seta) e selecione <strong>Copiar link</strong>.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4 shadow-sm text-lg">
                2
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 mb-3 text-slate-700">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                2. Cole no BaixarReels
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cole a URL no campo de busca no topo desta página. O sistema identifica a plataforma automaticamente.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4 shadow-sm text-lg">
                3
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 mb-3 text-slate-700">
                <Download className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                3. Baixe o Vídeo MP4
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clique no botão <strong>Baixar vídeo</strong> para salvar o arquivo de vídeo diretamente na memória do seu dispositivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Instagram Downloader Explanation */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-pink-50 text-pink-700 border border-pink-200">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram Reels</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Baixar Reels do Instagram com Áudio e Qualidade
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                O Instagram Reels se tornou a forma mais popular de consumir vídeos curtos, tutoriais, comédia e tendências. Porém, o aplicativo oficial nem sempre permite salvar os vídeos com áudio original na galeria.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Com o <strong>BaixarReels</strong>, você pode obter vídeos do Instagram nos formatos permitidos de maneira limpa, sem necessidade de logins e preservando a resolução nativa.
              </p>
              <div className="pt-2">
                <Link
                  href="/instagram"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  Conheça o baixador dedicado de Instagram →
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Recursos para Instagram
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Compatível com URLs <code>instagram.com/reel/ID</code> e <code>/reels/</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Download no formato padrão MP4 com áudio integrado</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Funciona no navegador Safari (iPhone) e Chrome (Android)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Apenas Reels públicos (respeitamos contas e conteúdos privados)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Facebook Downloader Explanation */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4 order-2 md:order-1">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Recursos para Facebook
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Suporte a links diretos <code>facebook.com/reel/ID</code></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Compatível com links encurtados de compartilhamento (<code>fb.watch</code> e <code>/share/r/</code>)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Detecção instantânea do formato de vídeo</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Totalmente seguro: sem necessidade de login na conta Facebook</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4 order-1 md:order-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                <FacebookIcon className="w-3.5 h-3.5" />
                <span>Facebook Reels</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Baixar Vídeos do Facebook Reels com Facilidade
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Muitos criadores de conteúdo e páginas compartilham Reels exclusivos no Facebook. Nossa plataforma permite que você salve esses vídeos públicos para ver mais tarde ou arquivar referências de trabalho.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Basta copiar o link pelo aplicativo oficial do Facebook e colar no BaixarReels. O sistema verifica a disponibilidade e entrega a melhor opção de download permitida.
              </p>
              <div className="pt-2">
                <Link
                  href="/facebook"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  Conheça o baixador dedicado de Facebook →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <FAQ />
    </div>
  );
}
