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
      className="w-full bg-zinc-900/90 rounded-xl border border-zinc-800 p-6 shadow-2xs flex flex-col items-center justify-center text-center animate-in fade-in duration-150"
    >
      <Loader2 className="w-5 h-5 text-zinc-200 animate-spin mb-3 stroke-[2.2]" />
      <div className="text-xs font-medium text-zinc-100 mb-0.5">
        {statusText}
      </div>
      <div className="text-[11px] text-zinc-400">
        {subText}
      </div>
    </div>
  );
}
