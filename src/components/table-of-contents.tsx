"use client";

import React, { useState, useEffect } from "react";
import { ListOrdered, ChevronDown, ChevronUp } from "lucide-react";

export interface TOCItem {
  id: string;
  title: string;
  level?: 2 | 3;
}

interface TableOfContentsProps {
  items: TOCItem[];
  lang?: "pt" | "en";
  className?: string;
}

export function TableOfContents({ items, lang = "pt", className = "" }: TableOfContentsProps) {
  const isEn = lang === "en";
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-80px 0% -60% 0%",
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const headerOffset = 90;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setIsOpen(false);
  };

  if (!items.length) return null;

  return (
    <div className={`p-4 sm:p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f23] ${className}`}>
      {/* Header / Mobile Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[44px] flex items-center justify-between text-left cursor-pointer group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#141417] border border-[#27272a] flex items-center justify-center text-lime shrink-0">
            <ListOrdered className="w-3.5 h-3.5" />
          </div>
          <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <span>{isEn ? "In This Article" : "Neste Artigo"}</span>
            <span className="text-[11px] text-zinc-400 font-normal normal-case">
              ({items.length} {isEn ? "topics" : "tópicos"})
            </span>
          </div>
        </div>

        <div className="sm:hidden text-zinc-400 group-hover:text-white transition-colors p-1">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Topics List: Collapsible on mobile, always visible on tablet/desktop */}
      <nav
        aria-label={isEn ? "Table of Contents" : "Sumário do Conteúdo"}
        className={`mt-3 space-y-1 ${isOpen ? "block" : "hidden sm:block"}`}
      >
        <ul className="space-y-1">
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            const itemNum = (idx + 1).toString().padStart(2, "0");

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleScrollTo(item.id)}
                  className={`w-full min-h-[40px] text-left flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#141417] border border-lime/40 text-lime font-semibold"
                      : "text-zinc-300 border border-transparent hover:text-white hover:bg-[#141417]"
                  } ${item.level === 3 ? "pl-6" : ""}`}
                >
                  <span className="font-mono text-[11px] text-zinc-400 shrink-0 tabular-nums">{itemNum}</span>
                  <span className="line-clamp-2 leading-snug">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
