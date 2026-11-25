"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function EnglishGlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Next.js Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-black text-white">
      <div className="max-w-md w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f23] p-8 text-center shadow-xl space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6 stroke-2" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Temporary issue detected
          </h1>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
            We couldn&apos;t load the requested page. Please try again or return to the homepage.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-mono">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-lime text-black font-bold hover:bg-[#bbf758] transition-colors active:scale-[0.97] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#27272a] bg-[#141417] text-zinc-200 font-medium hover:text-lime hover:border-lime/40 transition-colors active:scale-[0.97]"
          >
            <Home className="w-3.5 h-3.5 text-zinc-400" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
