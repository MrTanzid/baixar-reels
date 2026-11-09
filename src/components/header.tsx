"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { Menu, X, HelpCircle, BookOpen, Home } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isEnglish = pathname.startsWith("/en");

  const navLinks = isEnglish
    ? [
        { href: "/en", label: "Home", icon: Home },
        { href: "/en/instagram", label: "Instagram", icon: InstagramIcon },
        { href: "/en/facebook", label: "Facebook", icon: FacebookIcon },
        { href: "/en/how-to-download-instagram-reels", label: "Guide", icon: BookOpen },
        { href: "/en/blog", label: "Blog", icon: BookOpen },
        { href: "/en#faq", label: "FAQ", icon: HelpCircle },
      ]
    : [
        { href: "/", label: "Início", icon: Home },
        { href: "/instagram", label: "Instagram", icon: InstagramIcon },
        { href: "/facebook", label: "Facebook", icon: FacebookIcon },
        { href: "/como-baixar-reels-do-instagram", label: "Guia", icon: BookOpen },
        { href: "/blog", label: "Blog", icon: BookOpen },
        { href: "/#faq", label: "Dúvidas", icon: HelpCircle },
      ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1f1f1f] bg-black/80 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href={isEnglish ? "/en" : "/"} className="shrink-0">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação Principal">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded-lg transition-all ${
                    isActive
                      ? "text-lime bg-lime/10 border border-lime/30 shadow-2xs"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-[#141414]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 opacity-80" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-[#141414] border border-transparent hover:border-[#27272a] transition-colors"
                aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-[#1f1f1f] bg-black/95 px-4 py-3 space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 text-sm font-mono font-medium rounded-lg transition-colors ${
                  isActive
                    ? "text-lime bg-lime/10 border border-lime/30"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-[#141414]"
                }`}
              >
                <Icon className="w-4 h-4 text-zinc-400" />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
