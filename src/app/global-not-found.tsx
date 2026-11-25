import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baixarreels.bond"),
  title: "404 - Página Não Encontrada | BaixarReels",
  description: "O endereço solicitado não foi encontrado no BaixarReels.",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex items-center justify-center bg-black text-zinc-100 px-4">
        <div className="max-w-md w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] p-8 text-center space-y-5 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center mx-auto font-mono font-bold">
            404
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold font-mono text-white">
              Página não encontrada · Page not found
            </h1>
            <p className="text-xs text-zinc-400 leading-relaxed">
              O endereço informado não existe ou foi movido. Choose your language below to continue.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 text-xs font-mono pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-lime text-black font-bold hover:bg-[#bbf758] transition-colors"
            >
              Início (Português)
            </Link>
            <Link
              href="/en"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#27272a] bg-[#141414] text-zinc-200 hover:text-lime hover:border-lime/40 transition-colors"
            >
              Home (English)
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
