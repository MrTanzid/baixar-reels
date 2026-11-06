import Link from "next/link";
import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="BaixarReels - Página Inicial"
      className={`inline-flex items-center gap-3 group transition-opacity hover:opacity-90 ${className}`}
    >
      {/* Precision Mechanical Aperture Mark */}
      <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-150 group-hover:scale-[1.02]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" className="opacity-40" />
          <circle cx="12" cy="12" r="5" stroke="currentColor" className="opacity-70" />
          <circle cx="12" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="12" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="6.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
          <polygon points="10.5,9.5 14.5,12 10.5,14.5" fill="#2563eb" stroke="none" />
        </svg>
      </div>

      {showText && (
        <span className="flex items-center gap-1.5 font-bold tracking-tight text-zinc-950 text-base">
          <span>Baixar</span>
          <span className="text-zinc-500 font-normal">Reels</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-0.5" />
        </span>
      )}
    </Link>
  );
}
