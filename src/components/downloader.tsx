"use client";

import React, { useState, useEffect, useId } from "react";
import { ArrowRight, AlertCircle, RefreshCw, X, Clipboard, Check } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { LoadingState } from "@/components/loading-state";
import { VideoPreview, VideoMetadataResult } from "@/components/video-preview";

type PlatformType = "instagram" | "facebook" | "unknown";

interface DownloaderProps {
  initialPlatform?: "instagram" | "facebook" | "all";
  placeholderText?: string;
}

export function Downloader({
  placeholderText = "Cole o link do Instagram Reel ou Facebook Reel...",
}: DownloaderProps) {
  const inputId = useId();
  const [url, setUrl] = useState("");
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformType>("unknown");
  const [state, setState] = useState<"idle" | "validating" | "processing" | "completed" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<VideoMetadataResult | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.userAgent.includes("Mac")) {
      setIsMac(true);
    }
  }, []);

  useEffect(() => {
    const trimmed = url.trim().toLowerCase();
    if (!trimmed) {
      setDetectedPlatform("unknown");
      return;
    }
    if (trimmed.includes("instagram.com") || trimmed.includes("instagr.am")) {
      setDetectedPlatform("instagram");
    } else if (
      trimmed.includes("facebook.com") ||
      trimmed.includes("fb.watch") ||
      trimmed.includes("fb.com")
    ) {
      setDetectedPlatform("facebook");
    } else {
      setDetectedPlatform("unknown");
    }
  }, [url]);

  const handlePaste = async () => {
    try {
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
        jobId: data.jobId,
      });
      setState("completed");
    } catch {
      setState("error");
      setErrorMessage("Serviço temporariamente indisponível. Verifique sua conexão e tente novamente.");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Precision Dark Console Deck */}
      <div className="bg-zinc-900/90 rounded-xl border border-zinc-800 shadow-xl p-2 sm:p-2.5 transition-all">
        <form onSubmit={handleSubmit}>
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2">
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
                className="w-full h-12 pl-3.5 pr-20 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 text-sm focus:bg-zinc-950 focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all outline-none"
                autoComplete="off"
                spellCheck="false"
                disabled={state === "validating" || state === "processing"}
              />

              {/* Right side inline controls */}
              <div className="absolute right-2 flex items-center gap-1">
                {url ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    title="Limpar campo"
                    aria-label="Limpar campo"
                    className="p-1 rounded text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    title="Colar link"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-zinc-800/60 border border-zinc-700/60 text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors shadow-2xs"
                  >
                    {copiedNotification ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Clipboard className="w-3 h-3 text-zinc-400" />
                    )}
                    <span className="hidden sm:inline">Colar</span>
                    <span className="hidden md:inline kbd ml-0.5">{isMac ? "⌘V" : "Ctrl+V"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Primary Action Button - High Contrast Off-White on Dark */}
            <button
              type="submit"
              disabled={state === "validating" || state === "processing"}
              className="h-12 px-6 rounded-lg bg-white hover:bg-zinc-200 active:bg-zinc-300 text-zinc-950 font-semibold text-sm transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 shadow-sm"
            >
              <span>Baixar</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          </div>

          {/* Under-input status and recognition row */}
          <div className="mt-2 pt-2 border-t border-zinc-800/80 flex items-center justify-between px-1 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              {detectedPlatform === "instagram" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                  <InstagramIcon className="w-3 h-3 opacity-70" />
                  <span className="font-mono text-[11px]">instagram.com</span>
                </span>
              ) : detectedPlatform === "facebook" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <FacebookIcon className="w-3 h-3 opacity-70" />
                  <span className="font-mono text-[11px]">facebook.com</span>
                </span>
              ) : (
                <span className="text-[11px] text-zinc-500">
                  Compatível com Reels públicos do Instagram e Facebook
                </span>
              )}
            </div>

            <div className="text-[11px] text-zinc-500 hidden sm:block">
              Sem cadastro · MP4 original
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
                ? "Verificando o link do vídeo..."
                : "Obtendo opções de download..."
            }
          />
        </div>
      )}

      {/* State: Error */}
      {state === "error" && errorMessage && (
        <div
          role="alert"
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
            Tentar
          </button>
        </div>
      )}

      {/* State: Completed Result Card */}
      {state === "completed" && result && (
        <div className="mt-4">
          <VideoPreview video={result} onReset={handleClear} />
        </div>
      )}
    </div>
  );
}
