import React from "react";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  statusText?: string;
  subText?: string;
}

export function LoadingState({
  statusText = "Verificando o link do vídeo...",
  subText = "Consultando disponibilidade e formatos autorizados...",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="w-full bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col items-center justify-center text-center animate-in fade-in duration-200"
    >
      <div className="relative mb-4">
        <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center">
          <Loader2 className="w-7 h-7 text-blue-600 animate-spin" />
        </div>
      </div>
      <h3 className="text-base font-semibold text-slate-900 mb-1">
        {statusText}
      </h3>
      <p className="text-sm text-slate-500 max-w-sm">
        {subText}
      </p>
    </div>
  );
}

