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

  // Platform detection logic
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
      {/* Precision Input Console Deck */}
      <div className="bg-white rounded-xl border border-zinc-200 shadow-2xs p-2 sm:p-2.5 transition-all">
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
                className="w-full h-12 pl-3.5 pr-20 rounded-lg bg-zinc-50/70 border border-transparent text-zinc-900 placeholder:text-zinc-400 text-sm focus:bg-white focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/5 transition-all outline-none"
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
                    className="p-1 rounded text-zinc-400 hover:text-zinc-600 hover:bg-zinc-200/50 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    title="Colar link"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                  >
                    {copiedNotification ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Clipboard className="w-3 h-3 text-zinc-400" />
                    )}
                    <span className="hidden sm:inline">Colar</span>
                    <span className="hidden md:inline kbd ml-0.5">{isMac ? "⌘V" : "Ctrl+V"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={state === "validating" || state === "processing"}
              className="h-12 px-5 rounded-lg bg-zinc-950 hover:bg-zinc-800 active:bg-black text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 shrink-0 disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
            >
              <span>Baixar</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          </div>

          {/* Under-input status and recognition row */}
          <div className="mt-2 pt-2 border-t border-zinc-100 flex items-center justify-between px-1 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              {detectedPlatform === "instagram" ? (
                <span className="inline-flex items-center gap-1 text-zinc-900 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                  <InstagramIcon className="w-3 h-3 opacity-60" />
                  <span className="font-mono text-[11px]">instagram.com</span>
                </span>
              ) : detectedPlatform === "facebook" ? (
                <span className="inline-flex items-center gap-1 text-zinc-900 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <FacebookIcon className="w-3 h-3 opacity-60" />
                  <span className="font-mono text-[11px]">facebook.com</span>
                </span>
              ) : (
                <span className="text-[11px] text-zinc-400">
                  Compatível com Reels públicos do Instagram e Facebook
                </span>
              )}
            </div>

            <div className="text-[11px] text-zinc-400 hidden sm:block">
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
                ? "Verificando o link..."
                : "Obtendo opções de download..."
            }
          />
        </div>
      )}

      {/* State: Error */}
      {state === "error" && errorMessage && (
        <div
          role="alert"
          className="mt-4 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 flex items-start gap-3 text-zinc-900 animate-in fade-in duration-150"
        >
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 text-xs sm:text-sm text-zinc-700 leading-snug">
            {errorMessage}
          </div>
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 transition-colors shrink-0"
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
