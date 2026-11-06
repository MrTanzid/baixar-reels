import React from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ShieldCheck, Heart } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-auto bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Baixar<span className="text-blue-400">Reels</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Um jeito simples de verificar a disponibilidade e baixar Reels do Instagram e Facebook online, de forma rápida, gratuita e segura.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Sem instalação · 100% online · Seguro</span>
            </div>
          </div>

          {/* Ferramentas */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Ferramentas
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/instagram"
                  className="hover:text-white transition-colors"
                >
                  Baixar Reels do Instagram
                </Link>
              </li>
              <li>
                <Link
                  href="/facebook"
                  className="hover:text-white transition-colors"
                >
                  Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="/como-baixar-reels-do-instagram"
                  className="hover:text-white transition-colors"
                >
                  Guia: Reels do Instagram
                </Link>
              </li>
              <li>
                <Link
                  href="/como-baixar-reels-do-facebook"
                  className="hover:text-white transition-colors"
                >
                  Guia: Reels do Facebook
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal e Termos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Legal e Direitos
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/termos"
                  className="hover:text-white transition-colors"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidade"
                  className="hover:text-white transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/copyright"
                  className="hover:text-white transition-colors"
                >
                  Direitos Autorais e DMCA
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="hover:text-white transition-colors"
                >
                  Relatar Abuso / Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Informações Institucionais */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Informações
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              O BaixarReels é uma ferramenta independente que processa links públicos. Não mantemos cópias permanentes nem incentivamos a violação de propriedade intelectual.
            </p>
            <div className="pt-2 border-t border-slate-800 text-xs text-slate-400">
              Idioma principal: <strong className="text-slate-200">Português (Brasil)</strong>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 space-y-4">
          <p className="leading-relaxed">
            <strong>Aviso de Isenção de Responsabilidade:</strong> O BaixarReels não é afiliado, associado, autorizado, endossado por ou de qualquer forma oficialmente conectado ao Instagram, Facebook ou Meta Platforms, Inc. Os nomes Instagram e Facebook, bem como marcas e logotipos relacionados, são marcas registradas de seus respectivos proprietários.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800/60">
            <p>
              &copy; {currentYear} BaixarReels. Todos os direitos reservados.
            </p>
            <p className="inline-flex items-center gap-1 text-slate-500">
              Feito com <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> para a comunidade lusófona.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

