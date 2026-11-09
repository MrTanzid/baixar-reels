"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Clipboard } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

export function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const isEn = pathname.startsWith("/en");

  const homeHref = isEn ? "/en" : "/";
  const igHref = isEn ? "/en/instagram" : "/instagram";
  const fbHref = isEn ? "/en/facebook" : "/facebook";
  const blogHref = isEn ? "/en/blog" : "/blog";

  const isHomeActive = isEn ? pathname === "/en" : pathname === "/";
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

    // Fallback: scroll to downloader input
    const target = document.querySelector('input[type="url"], input[type="text"]') as HTMLElement;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.focus();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-xl border-t border-[#1f1f1f] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* Home */}
        <Link
          href={homeHref}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[10px] font-mono transition-colors ${
            isHomeActive
              ? "text-lime font-semibold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>{isEn ? "Home" : "Início"}</span>
        </Link>

        {/* Instagram */}
        <Link
          href={igHref}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[10px] font-mono transition-colors ${
            isIgActive
              ? "text-lime font-semibold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <InstagramIcon className="w-4 h-4" />
          <span>Instagram</span>
        </Link>

        {/* Center Quick Paste / Action Button */}
        <button
          type="button"
          onClick={handleQuickPaste}
          className="flex flex-col items-center justify-center -mt-5 w-11 h-11 rounded-full bg-lime text-black shadow-[0_0_20px_rgba(167,244,50,0.4)] active:scale-95 transition-transform cursor-pointer"
          aria-label={isEn ? "Paste Reel link" : "Colar link de Reel"}
          title={isEn ? "Quick Paste Link" : "Colar Link Direto"}
        >
          <Clipboard className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Facebook */}
        <Link
          href={fbHref}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[10px] font-mono transition-colors ${
            isFbActive
              ? "text-lime font-semibold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <FacebookIcon className="w-4 h-4" />
          <span>Facebook</span>
        </Link>

        {/* Blog */}
        <Link
          href={blogHref}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[10px] font-mono transition-colors ${
            isBlogActive
              ? "text-lime font-semibold"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Blog</span>
        </Link>
      </div>
    </div>
  );
}

