import React from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="mt-auto bg-black text-zinc-400 border-t border-[#1f1f1f] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <Logo />
            <p className="text-zinc-500 leading-relaxed text-[11px] pt-1">
              Downloader independente de Reels públicos do Instagram e Facebook. Baixe vídeos em MP4 Full HD sem marca d&apos;água e com áudio original.
            </p>
            <div className="text-[11px] font-mono text-zinc-500">
              Disponível em <span className="text-[#a7f432]">Português (Brasil)</span>
            </div>
            <div className="pt-1">
              <a
                href="mailto:suporte@baixarreels.bond"
                className="text-xs font-mono text-zinc-300 hover:text-[#a7f432] hover:underline transition-colors"
              >
                suporte@baixarreels.bond
              </a>
            </div>
          </div>

          {/* Ferramentas */}
          <div className="space-y-2.5">
            <div className="text-white font-mono font-semibold text-xs tracking-wide">
              Ferramentas Principais
            </div>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/instagram" className="hover:text-[#a7f432] transition-colors">
                  Baixar Reels do Instagram
                </Link>
              </li>
              <li>
                <Link href="/facebook" className="hover:text-[#a7f432] transition-colors">
                  Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-instagram" className="hover:text-[#a7f432] transition-colors">
                  Como Baixar Reels no Celular e PC
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-facebook" className="hover:text-[#a7f432] transition-colors">
                  Como Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#a7f432] transition-colors">
                  Blog &amp; Guias Técnicos
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-2.5">
            <div className="text-white font-mono font-semibold text-xs tracking-wide">
              Empresa e Legal
            </div>
            <ul className="space-y-2 text-[11px]">
              <li>
                <Link href="/sobre" className="hover:text-[#a7f432] transition-colors">
                  Sobre Nós (Quem Somos)
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-[#a7f432] transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-[#a7f432] transition-colors">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-[#a7f432] transition-colors">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="hover:text-[#a7f432] transition-colors">
                  Aviso Legal &amp; Isenção
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-[#a7f432] transition-colors">
                  Direitos Autorais e DMCA
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-[#a7f432] transition-colors">
                  Contato &amp; Relatar Abuso
                </Link>
              </li>
            </ul>
          </div>

          {/* Diretrizes */}
          <div className="space-y-2.5 text-[11px] text-zinc-500">
            <div className="text-white font-mono font-semibold text-xs tracking-wide">
              Uso Responsável
            </div>
            <p className="leading-relaxed">
              O BaixarReels não armazena arquivos em servidores nem possui catálogo de mídias. O download destina-se a fins pessoais com a autorização dos respectivos autores.
            </p>
          </div>
        </div>

        {/* Popular Search Keywords / Topics Pill Cloud for Internal Relevance */}
        <div className="mt-10 pt-6 border-t border-[#1f1f1f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
            Pesquisas Frequentes
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-zinc-400">
            <Link href="/" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              baixar reels grátis
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              baixar reels instagram 1080p
            </Link>
            <Link href="/facebook" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              baixar reels facebook sem marca d&apos;água
            </Link>
            <Link href="/como-baixar-reels-do-instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              como salvar reels no iphone
            </Link>
            <Link href="/como-baixar-reels-do-facebook" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              como baixar video facebook celular
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-[#a7f432]/40 hover:text-white transition-colors">
              download reels instagram mp4
            </Link>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-8 pt-6 border-t border-[#1f1f1f] text-[11px] text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            O BaixarReels não é afiliado ou endossado pela Meta Platforms, Instagram ou Facebook.
          </p>
          <p className="font-mono">
            &copy; {currentYear} BaixarReels. Built for Brazil &amp; global web.
          </p>
        </div>
      </div>
    </footer>
  );
}
