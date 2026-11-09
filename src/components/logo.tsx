import Link from "next/link";
import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  href?: string;
}

export function Logo({ className = "", showText = true, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="BaixarReels - Página Inicial"
      className={`inline-flex items-center gap-2.5 group select-none ${className}`}
    >
      {/* Precision Mechanical Aperture Mark with TTech-style Neon Lime Accent */}
      <div className="w-8 h-8 relative rounded-xl bg-[#141414] text-foreground border border-[#27272a] flex items-center justify-center shadow-xs shrink-0 overflow-hidden group-hover:scale-105 group-hover:border-zinc-500 transition-all">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" className="opacity-40" />
          <circle cx="12" cy="12" r="5" stroke="currentColor" className="opacity-70" />
          <circle cx="12" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="12" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="6.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
          <polygon points="10.5,9.5 14.5,12 10.5,14.5" fill="#a7f432" stroke="none" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-base sm:text-lg font-bold font-mono tracking-tight text-foreground">
              Baixar<span className="text-lime">Reels</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-lime shadow-[0_0_8px_#a7f432]" />
          </div>
          <span className="text-[10px] tracking-wider uppercase font-mono font-medium text-muted-foreground hidden sm:inline mt-0.5">
            Online Downloader
          </span>
        </div>
      )}
    </Link>
  );
}
