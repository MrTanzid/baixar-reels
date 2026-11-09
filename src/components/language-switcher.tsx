"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const isEnglish = pathname.startsWith("/en");

  // Route mapping between PT and EN
  const getTargetUrl = (targetLang: "pt" | "en"): string => {
    if (targetLang === "en") {
      if (isEnglish) return pathname;
      if (pathname === "/") return "/en";
      if (pathname === "/instagram") return "/en/instagram";
      if (pathname === "/facebook") return "/en/facebook";
      if (pathname === "/como-baixar-reels-do-instagram") return "/en/how-to-download-instagram-reels";
      if (pathname === "/como-baixar-reels-do-facebook") return "/en/how-to-download-facebook-reels";
      if (pathname === "/blog") return "/en/blog";
      return `/en${pathname}`;
    } else {
      if (!isEnglish) return pathname;
      if (pathname === "/en") return "/";
      if (pathname === "/en/instagram") return "/instagram";
      if (pathname === "/en/facebook") return "/facebook";
      if (pathname === "/en/how-to-download-instagram-reels") return "/como-baixar-reels-do-instagram";
      if (pathname === "/en/how-to-download-facebook-reels") return "/como-baixar-reels-do-facebook";
      if (pathname === "/en/blog") return "/blog";
      return pathname.replace(/^\/en/, "") || "/";
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-xl bg-[#141414] border border-[#27272a] text-xs font-mono ${className}`}
      role="group"
      aria-label="Selecionar Idioma / Select Language"
    >
      <Link
        href={getTargetUrl("pt")}
        className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
          !isEnglish
            ? "bg-lime text-black font-bold shadow-xs"
            : "text-zinc-400 hover:text-white"
        }`}
        title="Versão em Português (Brasil)"
        aria-current={!isEnglish ? "page" : undefined}
      >
        <span>PT</span>
      </Link>
      <Link
        href={getTargetUrl("en")}
        className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
          isEnglish
            ? "bg-lime text-black font-bold shadow-xs"
            : "text-zinc-400 hover:text-white"
        }`}
        title="English Version (Global / US)"
        aria-current={isEnglish ? "page" : undefined}
      >
        <Globe className="w-3 h-3 opacity-75" />
        <span>EN</span>
      </Link>
    </div>
  );
}
