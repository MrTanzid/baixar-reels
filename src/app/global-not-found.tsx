import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baixarreels.bond"),
  title: "404 - Page Not Found | BaixarReels",
  description: "The requested page could not be found on BaixarReels.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex items-center justify-center bg-black text-zinc-100 px-4">
        <div className="max-w-md w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f23] p-8 text-center space-y-5 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#141417] border border-[#27272a] text-lime flex items-center justify-center mx-auto font-mono font-bold">
            404
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold font-mono text-white">
              Page not found · Página não encontrada
            </h1>
            <p className="text-xs text-zinc-400 leading-relaxed">
              The requested URL does not exist or has been moved. Choose your preferred language below.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 text-xs font-mono pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-lime text-black font-bold hover:bg-[#bbf758] transition-colors"
            >
              Home (English)
            </Link>
            <Link
              href="/pt"
              className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-[#27272a] bg-[#141417] text-zinc-200 hover:text-lime hover:border-lime/40 transition-colors"
            >
              Início (Português)
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
