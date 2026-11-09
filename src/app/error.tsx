"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors for client monitoring
    console.error("Next.js Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-black text-white">
      <div className="max-w-md w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] p-8 text-center shadow-xl space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto shadow-sm">
          <AlertTriangle className="w-6 h-6 stroke-[2]" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Ocorreu uma instabilidade temporária
          </h1>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
            Não foi possível carregar o conteúdo solicitado. O erro foi registrado e nossa equipe técnica monitora a integridade do sistema.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-mono">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#a7f432] text-black font-bold hover:bg-[#bbf758] transition-all shadow-[0_0_15px_rgba(167,244,50,0.2)] active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Tentar novamente</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#27272a] bg-[#141414] text-zinc-300 font-medium hover:text-[#a7f432] hover:border-[#a7f432]/40 transition-all active:scale-95"
          >
            <Home className="w-3.5 h-3.5 text-zinc-400" />
            <span>Ir para o Início</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

