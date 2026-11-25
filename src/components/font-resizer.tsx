"use client";

import React, { useState, useEffect } from "react";

export function FontResizer({
  targetSelector = "article",
  lang = "pt",
}: {
  targetSelector?: string;
  lang?: "pt" | "en";
}) {
  const isEn = lang === "en";
  const [sizeLevel, setSizeLevel] = useState<"normal" | "large" | "xlarge">("normal");

  useEffect(() => {
    const el = document.querySelector(targetSelector) as HTMLElement | null;
    if (!el) return;

    el.classList.remove("text-base", "text-lg", "text-xl");

    if (sizeLevel === "large") {
      el.classList.add("text-lg");
    } else if (sizeLevel === "xlarge") {
      el.classList.add("text-xl");
    }
  }, [sizeLevel, targetSelector]);

  return (
    <div className="inline-flex items-center gap-1 bg-[#141417] p-1 rounded-xl border border-[#27272a] text-xs font-mono">
      <span className="text-[11px] text-zinc-400 px-1.5 hidden sm:inline">
        {isEn ? "Text:" : "Texto:"}
      </span>
      <button
        type="button"
        onClick={() => setSizeLevel("normal")}
        className={`min-w-[36px] min-h-[36px] px-2 rounded-lg transition-colors cursor-pointer ${
          sizeLevel === "normal" ? "bg-black text-lime font-bold" : "text-zinc-300 hover:text-white"
        }`}
        title={isEn ? "Default text size" : "Tamanho padrão de fonte"}
        aria-label={isEn ? "Default text size" : "Tamanho padrão de fonte"}
      >
        A
      </button>
      <button
        type="button"
        onClick={() => setSizeLevel("large")}
        className={`min-w-[36px] min-h-[36px] px-2 rounded-lg transition-colors cursor-pointer text-sm font-semibold ${
          sizeLevel === "large" ? "bg-black text-lime font-bold" : "text-zinc-300 hover:text-white"
        }`}
        title={isEn ? "Larger text size" : "Fonte maior"}
        aria-label={isEn ? "Larger text size" : "Fonte maior"}
      >
        A+
      </button>
      <button
        type="button"
        onClick={() => setSizeLevel("xlarge")}
        className={`min-w-[36px] min-h-[36px] px-2 rounded-lg transition-colors cursor-pointer text-base font-bold ${
          sizeLevel === "xlarge" ? "bg-black text-lime font-bold" : "text-zinc-300 hover:text-white"
        }`}
        title={isEn ? "Extra large text size" : "Fonte extra grande"}
        aria-label={isEn ? "Extra large text size" : "Fonte extra grande"}
      >
        A++
      </button>
    </div>
  );
}
