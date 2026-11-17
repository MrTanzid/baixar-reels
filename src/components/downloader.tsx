"use client";

import React, { useState, useId } from "react";
import { ArrowRight, AlertCircle, RefreshCw, X, Clipboard, Check } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { LoadingState } from "@/components/loading-state";
import { VideoPreview, VideoMetadataResult } from "@/components/video-preview";

type PlatformType = "instagram" | "facebook" | "unknown";

interface DownloaderProps {
  initialPlatform?: "instagram" | "facebook" | "all";
  placeholderText?: string;
  buttonText?: string;
  pasteText?: string;
  className?: string;
  lang?: "pt" | "en";
}

export function Downloader({
  placeholderText = "Cole o link do Instagram Reel ou Facebook Reel...",
  buttonText = "Baixar Vídeo MP4",
  pasteText = "Colar",
  className = "w-full max-w-5xl mx-auto",
  lang = "pt",
}: DownloaderProps) {
  const inputId = useId();
  const errorId = useId();
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"idle" | "validating" | "processing" | "completed" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<VideoMetadataResult | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const isMac = React.useSyncExternalStore(
    () => () => {},
    () => typeof navigator !== "undefined" && navigator.userAgent.includes("Mac"),
    () => false
  );

  const detectedPlatform: PlatformType = React.useMemo(() => {
    const trimmed = url.trim().toLowerCase();
    if (!trimmed) return "unknown";
    if (trimmed.includes("instagram.com") || trimmed.includes("instagr.am")) {
      return "instagram";
    }
    if (
      trimmed.includes("facebook.com") ||
      trimmed.includes("fb.watch") ||
      trimmed.includes("fb.com")
    ) {
      return "facebook";
    }
    return "unknown";
  }, [url]);

  const handlePaste = async () => {
    try {
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(20);
      }
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setUrl(text.trim());
          setErrorMessage(null);
          setCopiedNotification(true);
          setTimeout(() => setCopiedNotification(false), 2000);
        }
      }
    } catch {
      // Fallback
    }
  };

  const handleClear = () => {
    setUrl("");
    setState("idle");
    setErrorMessage(null);
    setResult(null);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanUrl = url.trim();

    if (!cleanUrl) {
      setErrorMessage("Cole um link para continuar.");
      setState("error");
      return;
    }

    let parsed: URL;
    try {
      parsed = new URL(cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`);
    } catch {
      setErrorMessage("O link inserido não é válido.");
      setState("error");
      return;
    }

    const host = parsed.hostname.toLowerCase();
    const isInstagram = host.includes("instagram.com") || host.includes("instagr.am");
    const isFacebook =
      host.includes("facebook.com") ||
      host.includes("fb.watch") ||
      host.includes("fb.com") ||
      host.includes("m.facebook.com");

    if (!isInstagram && !isFacebook) {
      setErrorMessage("Plataforma não suportada. Use um link do Instagram ou Facebook.");
      setState("error");
      return;
    }

    setState("validating");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/v1/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: cleanUrl }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setState("error");
        setErrorMessage(data.error?.message || "Não foi possível processar este vídeo.");
        return;
      }

      setResult({
        platform: data.platform || detectedPlatform,
        title: data.video?.title || "Reel encontrado",
        thumbnail: data.video?.thumbnail || null,
        duration: data.video?.duration || null,
        outputFormat: data.video?.outputFormat || "MP4",
        downloadAvailable: true,
        downloadUrl: data.video?.downloadUrl || undefined,
        options: data.video?.options || undefined,
        jobId: data.jobId,
      });
      setState("completed");
    } catch {
      setState("error");
      setErrorMessage("Serviço temporariamente indisponível. Verifique sua conexão e tente novamente.");
    }
  };

  return (
    <div className={className}>
      {/* Precision TTech-style Dark Console Deck */}
      <div className="bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-[0_0_50px_-15px_rgba(167,244,50,0.08)] p-2.5 sm:p-3 transition-all">
        <form onSubmit={handleSubmit}>
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5">
            {/* Input field */}
            <div className="relative flex-1 flex items-center">
              <label htmlFor={inputId} className="sr-only">
                URL do Reel
              </label>
              <input
                id={inputId}
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (state === "error") setErrorMessage(null);
                }}
                placeholder={placeholderText}
                className="w-full h-12 sm:h-13 pl-4 pr-24 rounded-xl bg-black border border-[#27272a] text-zinc-100 placeholder:text-zinc-500 text-base sm:text-sm focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all outline-none font-mono"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                enterKeyHint="go"
                inputMode="url"
                spellCheck="false"
                aria-invalid={state === "error" ? "true" : undefined}
                aria-describedby={state === "error" && errorMessage ? errorId : undefined}
                aria-busy={state === "validating" || state === "processing" ? "true" : undefined}
                disabled={state === "validating" || state === "processing"}
              />

              {/* Right side inline controls */}
              <div className="absolute right-2.5 flex items-center gap-1.5">
                {url ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    title="Limpar campo"
                    aria-label="Limpar campo"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-[#141414] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    title={lang === "en" ? "Paste link" : "Colar link"}
                    aria-label={lang === "en" ? "Paste link from clipboard" : "Colar link copiado"}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#27272a] text-xs font-mono font-medium text-zinc-300 hover:text-lime hover:border-lime/40 active:scale-95 transition-all shadow-2xs"
                  >
                    {copiedNotification ? (
                      <Check className="w-3.5 h-3.5 text-lime" />
                    ) : (
                      <Clipboard className="w-3.5 h-3.5 text-lime" />
                    )}
                    <span>{pasteText}</span>
                    <span className="hidden md:inline kbd ml-0.5">{isMac ? "⌘V" : "Ctrl+V"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={state === "validating" || state === "processing"}
              className="w-full sm:w-auto h-12 sm:h-13 px-6 sm:px-7 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-sm tracking-tight transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-black shadow-[0_0_24px_rgba(167,244,50,0.22)] hover:shadow-[0_0_32px_rgba(167,244,50,0.35)] cursor-pointer"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Under-input status and recognition row */}
          <div className="mt-2.5 pt-2.5 border-t border-[#1f1f1f] flex items-center justify-between px-1 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              {detectedPlatform === "instagram" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime shadow-[0_0_6px_#a7f432]" />
                  <InstagramIcon className="w-3.5 h-3.5 text-lime" />
                  <span className="font-mono text-[11px] text-lime">
                    {lang === "en" ? "instagram.com detected" : "instagram.com detectado"}
                  </span>
                </span>
              ) : detectedPlatform === "facebook" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime shadow-[0_0_6px_#a7f432]" />
                  <FacebookIcon className="w-3.5 h-3.5 text-lime" />
                  <span className="font-mono text-[11px] text-lime">
                    {lang === "en" ? "facebook.com detected" : "facebook.com detectado"}
                  </span>
                </span>
              ) : (
                <span className="text-[11px] font-mono text-zinc-500">
                  Compatível com Reels públicos do Instagram e Facebook
                </span>
              )}
            </div>

            <div className="text-[11px] font-mono text-zinc-500 hidden sm:block">
              {lang === "en" ? "No signup · MP4 & MP3 Audio" : "Sem cadastro · MP4 & Áudio MP3"}
            </div>
          </div>
        </form>
      </div>

      {/* State: Validating or Processing */}
      {(state === "validating" || state === "processing") && (
        <div className="mt-4">
          <LoadingState
            statusText={
              state === "validating"
                ? lang === "en"
                  ? "Verifying reel link..."
                  : "Verificando o link do vídeo..."
                : lang === "en"
                ? "Fetching download streams..."
                : "Obtendo opções de download..."
            }
          />
        </div>
      )}

      {/* State: Error */}
      {state === "error" && errorMessage && (
        <div
          id={errorId}
          role="alert"
          aria-live="polite"
          className="mt-4 p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-start gap-3 text-zinc-100 animate-in fade-in duration-150"
        >
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <div className="flex-1 text-xs sm:text-sm text-zinc-300 leading-snug">
            {errorMessage}
          </div>
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 transition-colors shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            {lang === "en" ? "Retry" : "Tentar"}
          </button>
        </div>
      )}

      {/* State: Completed Result Card */}
      {state === "completed" && result && (
        <div className="mt-4">
          <VideoPreview video={result} onReset={handleClear} lang={lang} />
        </div>
      )}
    </div>
  );
}
