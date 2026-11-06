"use client";

import React, { useState, useEffect } from "react";
import { ListOrdered, ChevronDown, ChevronUp, Hash } from "lucide-react";

export interface TOCItem {
  id: string;
  title: string;
  level?: 2 | 3;
}

interface TableOfContentsProps {
  items: TOCItem[];
  className?: string;
}

export function TableOfContents({ items, className = "" }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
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
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(10);
      }

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  if (!items.length) return null;

  return (
    <div className={`p-4 sm:p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] ${className}`}>
      {/* Header / Mobile Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left cursor-pointer group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-[#141414] border border-[#27272a] flex items-center justify-center text-[#a7f432]">
            <ListOrdered className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <span>Neste Artigo</span>
              <span className="text-[10px] text-zinc-500 font-normal">({items.length} tópicos)</span>
            </div>
          </div>
        </div>

        <div className="sm:hidden text-zinc-400 group-hover:text-white transition-colors">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Topics List: Collapsible on mobile, always visible on tablet/desktop */}
      <nav
        aria-label="Sumário do Conteúdo"
        className={`mt-4 space-y-1 ${isOpen ? "block" : "hidden sm:block"}`}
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
                  className={`w-full text-left flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#a7f432]/10 text-[#a7f432] font-semibold border-l-2 border-[#a7f432]"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-[#141414]"
                  } ${item.level === 3 ? "pl-6" : ""}`}
                >
                  <span className="font-mono text-[10px] opacity-70 shrink-0 pt-0.5">{itemNum}</span>
                  <span className="line-clamp-2 leading-relaxed">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

