import React from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer({ lang = "pt" }: { lang?: "pt" | "en" }) {
  const currentYear = 2026;
  const isEn = lang === "en";

  return (
    <footer className="mt-auto bg-black text-zinc-400 border-t border-[#1f1f23] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <Logo href={isEn ? "/" : "/pt"} />
            <p className="text-zinc-400 leading-relaxed text-xs pt-1">
              {isEn
                ? "Independent web utility to download public Instagram and Facebook Reels in clean Full HD MP4 with original synchronized audio."
                : "Downloader independente de Reels públicos do Instagram e Facebook. Baixe vídeos em MP4 Full HD sem marca d'água e com áudio original."}
            </p>
            <div className="text-[11px] font-mono text-zinc-400 tabular-nums">
              {isEn
                ? "1080×1920 MP4 · AAC 48 kHz"
                : "MP4 1080×1920 · AAC 48 kHz"}
            </div>
            <div className="pt-1">
              <a
                href="mailto:suporte@baixarreels.bond"
                className="text-xs font-mono text-zinc-200 hover:text-white underline decoration-zinc-600 hover:decoration-lime transition-colors"
              >
                suporte@baixarreels.bond
              </a>
            </div>
          </div>

          {/* Tools & Guides */}
          <div className="space-y-3">
            <div className="text-white font-semibold text-xs tracking-wide">
              {isEn ? "Tools & Guides" : "Ferramentas e Guias"}
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href={isEn ? "/" : "/pt"}
                  className="hover:text-white transition-colors"
                >
                  {isEn ? "Universal Reels Downloader" : "Downloader Universal"}
                </Link>
              </li>
              <li>
                <Link
                  href={isEn ? "/instagram" : "/pt/instagram"}
                  className="hover:text-white transition-colors"
                >
                  {isEn ? "Instagram Reel Downloader" : "Baixar Reels do Instagram"}
                </Link>
              </li>
              <li>
                <Link
                  href={isEn ? "/facebook" : "/pt/facebook"}
                  className="hover:text-white transition-colors"
                >
                  {isEn ? "Facebook Reel Downloader" : "Baixar Reels do Facebook"}
                </Link>
              </li>
              <li>
                <Link
                  href={isEn ? "/blog" : "/pt/blog"}
                  className="hover:text-white transition-colors"
                >
                  {isEn ? "Blog & Troubleshooting" : "Blog & Guias Técnicos"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-3">
            <div className="text-white font-semibold text-xs tracking-wide">
              {isEn ? "Trust & Legal" : "Empresa e Legal"}
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/sobre" className="hover:text-white transition-colors">
                  {isEn ? "About Us" : "Sobre Nós (Quem Somos)"}
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-white transition-colors">
                  {isEn ? "Terms of Use" : "Termos de Uso"}
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-white transition-colors">
                  {isEn ? "Privacy Policy (LGPD)" : "Política de Privacidade (LGPD)"}
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-white transition-colors">
                  {isEn ? "Cookie Policy" : "Política de Cookies"}
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="hover:text-white transition-colors">
                  {isEn ? "Legal Disclaimer" : "Aviso Legal & Isenção"}
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-white transition-colors">
                  {isEn ? "Copyright & DMCA" : "Direitos Autorais e DMCA"}
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-white transition-colors">
                  {isEn ? "Contact & Report Abuse" : "Contato & Relatar Abuso"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Responsible Use & Network */}
          <div className="space-y-4 text-xs text-zinc-400">
            <div className="space-y-2">
              <div className="text-white font-semibold text-xs tracking-wide">
                {isEn ? "Responsible Use" : "Uso Responsável"}
              </div>
              <p className="leading-relaxed">
                {isEn
                  ? "BaixarReels does not host copyrighted media or maintain a public video index. Downloads are intended for personal use with creator permission."
                  : "O BaixarReels não armazena arquivos em servidores nem possui catálogo de mídias. O download destina-se a fins pessoais com autorização dos autores."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-zinc-400">{isEn ? "Language:" : "Idioma:"}</span>
              <Link
                href="/"
                hrefLang="en"
                className={`min-h-[40px] inline-flex items-center px-3 py-1.5 rounded-lg border transition-colors ${
                  isEn
                    ? "border-lime/50 text-white bg-[#141417]"
                    : "border-[#27272a] text-zinc-400 hover:text-white"
                }`}
              >
                English
              </Link>
              <Link
                href="/pt"
                hrefLang="pt-BR"
                className={`min-h-[40px] inline-flex items-center px-3 py-1.5 rounded-lg border transition-colors ${
                  !isEn
                    ? "border-lime/50 text-white bg-[#141417]"
                    : "border-[#27272a] text-zinc-400 hover:text-white"
                }`}
              >
                Português
              </Link>
            </div>

            <div className="pt-1 border-t border-[#1f1f23]">
              <a
                href="https://www.ttech.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-2 text-zinc-300 hover:text-white transition-colors"
              >
                <div>
                  <div className="text-xs font-semibold text-zinc-200 group-hover:text-white">
                    {isEn ? "TTech Network" : "Rede TTech"}
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    {isEn
                      ? "430+ free media & web utilities"
                      : "430+ utilitários e calculadoras"}
                  </p>
                </div>
                <span className="text-xs text-zinc-400 group-hover:text-lime font-mono ml-2 shrink-0">
                  ttech.bond ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-[#1f1f23] text-xs text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            {isEn
              ? "BaixarReels is not affiliated with or endorsed by Meta Platforms, Instagram, or Facebook."
              : "O BaixarReels não é afiliado ou endossado pela Meta Platforms, Instagram ou Facebook."}
          </p>
          <p className="font-mono text-[11px]">
            &copy; {currentYear} BaixarReels &bull;{" "}
            {isEn ? "Part of " : "Rede "}
            <a
              href="https://www.ttech.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white transition-colors underline"
            >
              TTech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
