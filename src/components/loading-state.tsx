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
      className="w-full bg-[#09090b] rounded-2xl border border-[#27272a] p-6 flex flex-col items-center justify-center text-center"
    >
      <Loader2 className="w-5 h-5 text-lime animate-spin mb-3 stroke-[2]" />
      <div className="text-sm font-medium text-zinc-100 mb-1">
        {statusText}
      </div>
      <div className="text-xs font-mono text-zinc-400">
        {subText}
      </div>
    </div>
  );
}
