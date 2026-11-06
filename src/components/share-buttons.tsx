"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Share2, Check, Copy, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
  className?: string;
}

const emptySubscribe = () => () => {};

export function ShareButtons({ title, url, className = "" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  // useSyncExternalStore is the React 19 idiomatic standard for client-only browser properties
  // It guarantees zero hydration mismatches and causes no setState-in-effect lint warnings
  const clientLocationHref = useSyncExternalStore(
    emptySubscribe,
    () => window.location.href,
    () => "https://www.baixarreels.bond"
  );

  const activeUrl = url || clientLocationHref;
  const encodedUrl = encodeURIComponent(activeUrl);
  const encodedText = encodeURIComponent(`${title} - BaixarReels`);

  const handleNativeShare = async () => {
    const finalUrl = url || (typeof window !== "undefined" ? window.location.href : activeUrl);
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        if ("vibrate" in navigator) navigator.vibrate(10);
        await navigator.share({
          title,
          text: `${title} - BaixarReels`,
          url: finalUrl,
        });
        return;
      } catch {
        // User cancelled or share dismissed
      }
    }
    handleCopyLink();
  };

  const handleCopyLink = async () => {
    try {
      const finalUrl = url || (typeof window !== "undefined" ? window.location.href : activeUrl);
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(finalUrl);
        if ("vibrate" in navigator) navigator.vibrate(15);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard write failed
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {/* Primary Native Share Button (optimized for mobile) */}
      <button
        onClick={handleNativeShare}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-lime-400 text-black font-semibold text-xs hover:bg-lime-300 transition-colors shadow-sm active:scale-95"
        aria-label="Compartilhar este artigo"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>Compartilhar</span>
      </button>

      {/* Copy Link Button */}
      <button
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/80 hover:text-white text-xs font-mono transition-colors active:scale-95"
        aria-label={copied ? "Link copiado" : "Copiar link do artigo"}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-lime-400" />
            <span className="text-lime-400 font-semibold">Copiado!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-white/60" />
            <span>Copiar Link</span>
          </>
        )}
      </button>

      {/* Direct WhatsApp Share */}
      <a
        href={`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] transition-colors"
        aria-label="Compartilhar no WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* Direct X / Twitter Share */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white transition-colors"
        aria-label="Compartilhar no X (Twitter)"
      >
        <span className="font-bold text-xs">𝕏</span>
      </a>
    </div>
  );
}
