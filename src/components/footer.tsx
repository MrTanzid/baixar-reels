import React from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-auto bg-zinc-950 text-zinc-400 border-t border-zinc-900 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <Logo />
            <p className="text-zinc-500 leading-relaxed text-[11px] pt-1">
              Ferramenta rápida e independente para verificação e download de Reels públicos do Instagram e Facebook.
            </p>
            <div className="text-[11px] text-zinc-500">
              Disponível em <span className="text-zinc-300">Português (Brasil)</span>
            </div>
          </div>

          {/* Ferramentas */}
          <div className="space-y-2.5">
            <div className="text-zinc-200 font-semibold text-xs tracking-wide">
              Ferramentas
            </div>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/instagram" className="hover:text-zinc-200 transition-colors">
                  Baixar Reels do Instagram
                </Link>
              </li>
              <li>
                <Link href="/facebook" className="hover:text-zinc-200 transition-colors">
                  Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-instagram" className="hover:text-zinc-200 transition-colors">
                  Como baixar no Instagram
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-facebook" className="hover:text-zinc-200 transition-colors">
                  Como baixar no Facebook
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-2.5">
            <div className="text-zinc-200 font-semibold text-xs tracking-wide">
              Legal e Privacidade
            </div>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/termos" className="hover:text-zinc-200 transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-zinc-200 transition-colors">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-zinc-200 transition-colors">
                  Direitos Autorais e DMCA
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-zinc-200 transition-colors">
                  Relatar Abuso
                </Link>
              </li>
            </ul>
          </div>

          {/* Diretrizes */}
          <div className="space-y-2.5 text-[11px] text-zinc-500">
            <div className="text-zinc-200 font-semibold text-xs tracking-wide">
              Uso Responsável
            </div>
            <p className="leading-relaxed">
              O BaixarReels não armazena arquivos em servidores nem possui catálogo de mídias. O download destina-se a fins pessoais com a autorização dos respectivos autores.
            </p>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-zinc-900 text-[10px] text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            O BaixarReels não é afiliado ou endossado pela Meta Platforms, Instagram ou Facebook.
          </p>
          <p>
            &copy; {currentYear} BaixarReels. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
