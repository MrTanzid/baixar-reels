"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Clipboard } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

export function MobileBottomNav({ lang }: { lang?: "pt" | "en" }) {
  const pathname = usePathname() || "/";
  const isEn = lang ? lang === "en" : !pathname.startsWith("/pt");

  const homeHref = isEn ? "/" : "/pt";
  const igHref = isEn ? "/instagram" : "/pt/instagram";
  const fbHref = isEn ? "/facebook" : "/pt/facebook";
  const blogHref = isEn ? "/blog" : "/pt/blog";

  const isHomeActive = isEn ? pathname === "/" : pathname === "/pt";
  const isIgActive = pathname === igHref;
  const isFbActive = pathname === fbHref;
  const isBlogActive = pathname.startsWith(blogHref);

  const handleQuickPaste = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        const text = await navigator.clipboard.readText();
        if (text && (text.includes("instagram.com") || text.includes("facebook.com") || text.includes("fb.watch"))) {
          const input = document.querySelector('input[type="url"], input[type="text"]') as HTMLInputElement;
          if (input) {
            input.value = text.trim();
            input.dispatchEvent(new Event("input", { bubbles: true }));
            input.focus();
            if ("vibrate" in navigator) navigator.vibrate(20);
            return;
          }
        }
      }
    } catch {
      // User permission dismissed
    }

    const target = document.querySelector('input[type="url"], input[type="text"]') as HTMLElement;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.focus();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label={isEn ? "Quick Mobile Navigation" : "Navegação Rápida Móvel"}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black border-t border-[#1f1f23] px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Link
          href={homeHref}
          className={`min-h-[44px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2 rounded-lg text-[11px] font-medium transition-colors ${
            isHomeActive ? "text-white" : "text-zinc-400 hover:text-white"
          }`}
        >
          <Home className={`w-4 h-4 ${isHomeActive ? "text-lime" : ""}`} />
          <span>{isEn ? "Home" : "Início"}</span>
        </Link>

        <Link
          href={igHref}
          className={`min-h-[44px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2 rounded-lg text-[11px] font-medium transition-colors ${
            isIgActive ? "text-white" : "text-zinc-400 hover:text-white"
          }`}
        >
          <InstagramIcon className={`w-4 h-4 ${isIgActive ? "text-lime" : ""}`} />
          <span>Instagram</span>
        </Link>

        <button
          type="button"
          onClick={handleQuickPaste}
          className="min-h-[44px] min-w-[52px] flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-xl bg-lime text-black font-semibold text-[11px] active:scale-[0.97] transition-transform cursor-pointer"
          aria-label={isEn ? "Paste Reel link" : "Colar link de Reel"}
        >
          <Clipboard className="w-4 h-4 stroke-[2.25]" />
          <span>{isEn ? "Paste" : "Colar"}</span>
        </button>

        <Link
          href={fbHref}
          className={`min-h-[44px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2 rounded-lg text-[11px] font-medium transition-colors ${
            isFbActive ? "text-white" : "text-zinc-400 hover:text-white"
          }`}
        >
          <FacebookIcon className={`w-4 h-4 ${isFbActive ? "text-lime" : ""}`} />
          <span>Facebook</span>
        </Link>

        <Link
          href={blogHref}
          className={`min-h-[44px] min-w-[48px] flex flex-col items-center justify-center gap-1 px-2 rounded-lg text-[11px] font-medium transition-colors ${
            isBlogActive ? "text-white" : "text-zinc-400 hover:text-white"
          }`}
        >
          <BookOpen className={`w-4 h-4 ${isBlogActive ? "text-lime" : ""}`} />
          <span>Blog</span>
        </Link>
      </div>
    </nav>
  );
}
