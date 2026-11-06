"use client";

import React, { useState } from "react";
import { Share2, Check, Copy, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
  className?: string;
}

export function ShareButtons({ title, url, className = "" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (url) return url;
    if (typeof window !== "undefined") return window.location.href;
    return "https://www.baixarreels.bond";
  };

  const shareData = {
    title: title,
    text: `${title} - BaixarReels`,
    url: getShareUrl(),
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        if ("vibrate" in navigator) navigator.vibrate(10);
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled
      }
    }
    handleCopyLink();
  };

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(getShareUrl());
        if ("vibrate" in navigator) navigator.vibrate(15);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Fallback
    }
  };

  const encodedUrl = encodeURIComponent(getShareUrl());
  const encodedText = encodeURIComponent(`${title} - BaixarReels`);

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {/* Primary Native Share Button (optimized for mobile) */}
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] border border-[#27272a] text-xs font-mono text-zinc-200 hover:text-white transition-all cursor-pointer active:scale-95 touch-manipulation"
        title="Compartilhar"
      >
        <Share2 className="w-3.5 h-3.5 text-[#a7f432]" />
        <span>Compartilhar</span>
      </button>

      {/* Copy Link Button */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] border border-[#27272a] text-xs font-mono text-zinc-200 hover:text-white transition-all cursor-pointer active:scale-95 touch-manipulation"
        title="Copiar Link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#a7f432]" />
            <span className="text-[#a7f432]">Copiado!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-zinc-400" />
            <span>Copiar Link</span>
          </>
        )}
      </button>

      {/* Direct WhatsApp Share (huge in Brazil / mobile) */}
      <a
        href={`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#141414] hover:bg-[#25D366]/20 border border-[#27272a] hover:border-[#25D366]/50 text-zinc-300 hover:text-[#25D366] transition-all cursor-pointer active:scale-95"
        title="Compartilhar no WhatsApp"
        aria-label="Compartilhar no WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* X / Twitter Share */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#141414] hover:bg-white/10 border border-[#27272a] hover:border-zinc-500 text-zinc-300 hover:text-white transition-all cursor-pointer active:scale-95"
        title="Compartilhar no X"
        aria-label="Compartilhar no X"
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
    </div>
  );
}
