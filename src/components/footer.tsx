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
              Online Reels Downloader &bull; 1080p Full HD
            </div>
            <div className="pt-1">
              <a
                href="mailto:suporte@baixarreels.bond"
                className="text-xs font-mono text-zinc-300 hover:text-lime hover:underline transition-colors"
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
                <Link href="/instagram" className="hover:text-lime transition-colors">
                  Baixar Reels do Instagram
                </Link>
              </li>
              <li>
                <Link href="/facebook" className="hover:text-lime transition-colors">
                  Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-instagram" className="hover:text-lime transition-colors">
                  Como Baixar Reels no Celular e PC
                </Link>
              </li>
              <li>
                <Link href="/como-baixar-reels-do-facebook" className="hover:text-lime transition-colors">
                  Como Baixar Reels do Facebook
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-lime transition-colors">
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
                <Link href="/sobre" className="hover:text-lime transition-colors">
                  Sobre Nós (Quem Somos)
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-lime transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-lime transition-colors">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-lime transition-colors">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="hover:text-lime transition-colors">
                  Aviso Legal &amp; Isenção
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-lime transition-colors">
                  Direitos Autorais e DMCA
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-lime transition-colors">
                  Contato &amp; Relatar Abuso
                </Link>
              </li>
            </ul>
          </div>

          {/* Diretrizes & Rede TTech */}
          <div className="space-y-4 text-[11px] text-zinc-500">
            <div className="space-y-2">
              <div className="text-white font-mono font-semibold text-xs tracking-wide">
                Uso Responsável
              </div>
              <p className="leading-relaxed">
                O BaixarReels não armazena arquivos em servidores nem possui catálogo de mídias. O download destina-se a fins pessoais com a autorização dos respectivos autores.
              </p>
            </div>

            {/* TTech Network Card */}
            <div>
              <a
                href="https://www.ttech.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/60 transition-all shadow-2xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                    <span className="text-xs font-semibold text-zinc-200 group-hover:text-lime transition-colors">
                      Rede TTech
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500">
                    430+ calculadoras, conversores e utilitários online gratuitos.
                  </p>
                </div>
                <span className="text-[11px] text-zinc-500 group-hover:text-white font-mono ml-2 shrink-0">
                  ttech.bond ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Popular Search Keywords / Topics Pill Cloud for Internal Relevance */}
        <div className="mt-10 pt-6 border-t border-[#1f1f1f]">
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
            Pesquisas Frequentes &bull; Popular Searches
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-zinc-400">
            <Link href="/" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              baixar reels grátis
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              baixar reels instagram 1080p
            </Link>
            <Link href="/facebook" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              baixar reels facebook sem marca d&apos;água
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              instagram reel downloader
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              download instagram reels
            </Link>
            <Link href="/facebook" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              facebook reel downloader
            </Link>
            <Link href="/como-baixar-reels-do-instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              como salvar reels no iphone
            </Link>
            <Link href="/como-baixar-reels-do-facebook" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              como baixar video facebook celular
            </Link>
            <Link href="/instagram" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              save instagram reels 1080p
            </Link>
            <Link href="/" className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors">
              reels to mp4 converter
            </Link>
            <a
              href="https://www.ttech.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-md bg-[#0c0c0c] border border-[#1f1f1f] hover:border-lime/40 hover:text-white transition-colors flex items-center gap-1 text-lime"
            >
              <span>ttech ferramentas</span>
              <span className="text-[9px]">↗</span>
            </a>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-8 pt-6 border-t border-[#1f1f1f] text-[11px] text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            O BaixarReels não é afiliado ou endossado pela Meta Platforms, Instagram ou Facebook.
          </p>
          <p className="font-mono">
            &copy; {currentYear} BaixarReels &bull; Uma ferramenta da rede{" "}
            <a
              href="https://www.ttech.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-lime transition-colors underline underline-offset-2"
            >
              TTech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
