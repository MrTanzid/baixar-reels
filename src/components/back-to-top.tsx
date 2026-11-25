"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ lang = "pt" }: { lang?: "pt" | "en" }) {
  const isEn = lang === "en";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const shouldShow = window.scrollY > 320;
        setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      aria-label={isEn ? "Back to top" : "Voltar ao topo da página"}
      className={`fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 w-11 h-11 rounded-full bg-[#141417] md:bg-[#141417]/90 md:backdrop-blur-md border border-[#27272a] text-zinc-200 hover:text-black hover:bg-lime hover:border-lime active:scale-[0.97] shadow-lg flex items-center justify-center transition-all duration-200 cursor-pointer group touch-manipulation ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
      <span className="sr-only">{isEn ? "Back to Top" : "Voltar ao Topo"}</span>
    </button>
  );
}
