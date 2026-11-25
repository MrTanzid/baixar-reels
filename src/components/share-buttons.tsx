"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Share2, Check, Copy, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url?: string;
  lang?: "pt" | "en";
  className?: string;
}

const emptySubscribe = () => () => {};

export function ShareButtons({ title, url, lang = "pt", className = "" }: ShareButtonsProps) {
  const isEn = lang === "en";
  const [copied, setCopied] = useState(false);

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
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard write failed
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {/* Primary Native Share Button (44px mobile touch target) */}
      <button
        type="button"
        onClick={handleNativeShare}
        className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-lime hover:bg-[#bbf758] text-black font-semibold text-xs transition-colors active:scale-[0.97] cursor-pointer"
        aria-label={isEn ? "Share this article" : "Compartilhar este artigo"}
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>{isEn ? "Share" : "Compartilhar"}</span>
      </button>

      {/* Copy Link Button */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#27272a] bg-[#141417] hover:border-zinc-500 text-zinc-200 hover:text-white text-xs font-mono transition-colors active:scale-[0.97] cursor-pointer"
        aria-label={
          copied
            ? isEn
              ? "Link copied"
              : "Link copiado"
            : isEn
            ? "Copy article link"
            : "Copiar link do artigo"
        }
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-lime" />
            <span className="text-lime font-semibold">{isEn ? "Copied!" : "Copiado!"}</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-zinc-400" />
            <span>{isEn ? "Copy Link" : "Copiar Link"}</span>
          </>
        )}
      </button>

      {/* Direct WhatsApp Share */}
      <a
        href={`https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#27272a] bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] transition-colors"
        aria-label={isEn ? "Share on WhatsApp" : "Compartilhar no WhatsApp"}
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* Direct X / Twitter Share */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#27272a] bg-[#141417] hover:border-zinc-500 text-zinc-200 hover:text-white transition-colors"
        aria-label={isEn ? "Share on X (Twitter)" : "Compartilhar no X (Twitter)"}
      >
        <span className="font-bold text-xs">𝕏</span>
      </a>
    </div>
  );
}
