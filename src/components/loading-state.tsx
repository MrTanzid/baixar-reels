import React from "react";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  statusText?: string;
  subText?: string;
}

export function LoadingState({
  statusText = "Verificando o link do vídeo...",
  subText = "Consultando disponibilidade de download...",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] p-6 shadow-2xs flex flex-col items-center justify-center text-center animate-in fade-in duration-150"
    >
      <Loader2 className="w-5 h-5 text-[#a7f432] animate-spin mb-3 stroke-[2.2]" />
      <div className="text-xs font-mono font-medium text-zinc-100 mb-0.5">
        {statusText}
      </div>
      <div className="text-[11px] font-mono text-zinc-400">
        {subText}
      </div>
    </div>
  );
}
