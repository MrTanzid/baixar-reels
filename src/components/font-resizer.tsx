"use client";

import React, { useState, useEffect } from "react";

export function FontResizer({ targetSelector = "article" }: { targetSelector?: string }) {
  const [sizeLevel, setSizeLevel] = useState<"normal" | "large" | "xlarge">("normal");

  useEffect(() => {
    const el = document.querySelector(targetSelector) as HTMLElement;
    if (!el) return;

    el.classList.remove("text-base", "text-lg", "text-xl");

    if (sizeLevel === "large") {
      el.classList.add("text-lg");
    } else if (sizeLevel === "xlarge") {
      el.classList.add("text-xl");
    }
  }, [sizeLevel, targetSelector]);

  return (
    <div className="inline-flex items-center gap-1 bg-[#141414] p-1 rounded-xl border border-[#27272a] text-xs font-mono">
      <span className="text-[10px] text-zinc-500 px-1 hidden xs:inline">Texto:</span>
      <button
        type="button"
        onClick={() => setSizeLevel("normal")}
        className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
          sizeLevel === "normal" ? "bg-black text-[#a7f432] font-bold" : "text-zinc-400 hover:text-white"
        }`}
        title="Tamanho padrão de fonte"
      >
        A
      </button>
      <button
        type="button"
        onClick={() => setSizeLevel("large")}
        className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer text-sm font-semibold ${
          sizeLevel === "large" ? "bg-black text-[#a7f432] font-bold" : "text-zinc-400 hover:text-white"
        }`}
        title="Fonte maior"
      >
        A+
      </button>
      <button
        type="button"
        onClick={() => setSizeLevel("xlarge")}
        className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer text-base font-bold ${
          sizeLevel === "xlarge" ? "bg-black text-[#a7f432] font-bold" : "text-zinc-400 hover:text-white"
        }`}
        title="Fonte extra grande"
      >
        A++
      </button>
    </div>
  );
}

