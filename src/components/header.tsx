"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { Menu, X, HelpCircle, BookOpen, Home, Globe } from "lucide-react";

const ROUTE_LOCALE_PAIRS: Array<[string, string]> = [
  ["/pt", "/"],
  ["/pt/instagram", "/instagram"],
  ["/pt/facebook", "/facebook"],
  ["/pt/blog", "/blog"],
  [
    "/pt/blog/por-que-reels-baixado-fica-sem-audio-como-resolver",
    "/blog/why-downloaded-instagram-reels-have-no-audio",
  ],
  [
    "/pt/blog/por-que-nao-consigo-baixar-reels-do-instagram-solucoes",
    "/blog/instagram-reel-download-button-missing-how-to-save",
  ],
  [
    "/pt/blog/como-baixar-capa-thumbnail-reels-instagram-hd",
    "/blog/how-to-download-instagram-reel-cover-thumbnail-hd",
  ],
  [
    "/pt/blog/como-baixar-videos-e-reels-do-facebook-share-r-fb-watch",
    "/blog/how-to-download-facebook-reels-fb-watch-share-links",
  ],
];

function getAlternateLocalePath(pathname: string, targetLocale: "pt" | "en"): string {
  for (const [ptPath, enPath] of ROUTE_LOCALE_PAIRS) {
    if (pathname === ptPath || pathname === enPath) {
      return targetLocale === "en" ? enPath : ptPath;
    }
  }
  if (pathname.startsWith("/pt/blog/")) {
    return targetLocale === "en" ? "/blog" : pathname;
  }
  if (pathname.startsWith("/blog/")) {
    return targetLocale === "en" ? pathname : "/pt/blog";
  }
  return targetLocale === "en" ? "/" : "/pt";
}

export function Header({ lang }: { lang?: "pt" | "en" }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isEnglish = lang ? lang === "en" : !pathname.startsWith("/pt");

  const navLinks = isEnglish
    ? [
        { href: "/", label: "Home", icon: Home },
        { href: "/instagram", label: "Instagram", icon: InstagramIcon },
        { href: "/facebook", label: "Facebook", icon: FacebookIcon },
        { href: "/blog", label: "Blog", icon: BookOpen },
        { href: "/#faq", label: "FAQ", icon: HelpCircle },
      ]
    : [
        { href: "/pt", label: "Início", icon: Home },
        { href: "/pt/instagram", label: "Instagram", icon: InstagramIcon },
        { href: "/pt/facebook", label: "Facebook", icon: FacebookIcon },
        { href: "/pt/blog", label: "Blog", icon: BookOpen },
        { href: "/pt#faq", label: "Dúvidas", icon: HelpCircle },
      ];

  const switchTarget = getAlternateLocalePath(pathname, isEnglish ? "pt" : "en");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1f1f23] bg-black/95 md:bg-black/90 md:backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Logo href={isEnglish ? "/" : "/pt"} />

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label={isEnglish ? "Main Navigation" : "Navegação Principal"}
          >
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    isActive
                      ? "text-white bg-[#141417] border border-[#27272a]"
                      : "text-zinc-400 hover:text-white hover:bg-[#09090b]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-lime" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Language Switcher */}
            <Link
              href={switchTarget}
              hrefLang={isEnglish ? "pt-BR" : "en"}
              className="ml-2 min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#09090b] border border-[#27272a] text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors"
              title={isEnglish ? "Mudar para Português" : "Switch to English"}
              aria-label={isEnglish ? "Switch language to Portuguese" : "Mudar idioma para Inglês"}
            >
              <Globe className="w-3.5 h-3.5 text-zinc-400" />
              <span>{isEnglish ? "PT" : "EN"}</span>
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href={switchTarget}
              hrefLang={isEnglish ? "pt-BR" : "en"}
              className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#09090b] border border-[#27272a] text-zinc-300 hover:text-white"
              aria-label={isEnglish ? "Switch language to Portuguese" : "Mudar idioma para Inglês"}
            >
              <Globe className="w-3.5 h-3.5 text-zinc-400" />
              <span>{isEnglish ? "PT" : "EN"}</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-zinc-300 hover:text-white hover:bg-[#141417] border border-transparent hover:border-[#27272a] transition-colors cursor-pointer"
              aria-label={
                isOpen
                  ? isEnglish
                    ? "Close menu"
                    : "Fechar menu"
                  : isEnglish
                  ? "Open menu"
                  : "Abrir menu"
              }
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-[#1f1f23] bg-black px-4 py-3 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "text-white bg-[#141417] border border-[#27272a]"
                    : "text-zinc-400 hover:text-white hover:bg-[#09090b]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-lime" : "text-zinc-400"}`} />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
