"use client";

import React, { useState, useEffect, useId } from "react";
import { Clipboard, X, ArrowRight, AlertCircle, RefreshCw, Sparkles } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { LoadingState } from "@/components/loading-state";
import { VideoPreview, VideoMetadataResult } from "@/components/video-preview";

type PlatformType = "instagram" | "facebook" | "unknown";

interface DownloaderProps {
  initialPlatform?: "instagram" | "facebook" | "all";
  placeholderText?: string;
}

export function Downloader({
  initialPlatform = "all",
  placeholderText = "Cole o link do Reels do Instagram ou Facebook aqui...",
}: DownloaderProps) {
  const inputId = useId();
  const [url, setUrl] = useState("");
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformType>("unknown");
  const [state, setState] = useState<"idle" | "validating" | "processing" | "completed" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<VideoMetadataResult | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState(false);

  // Auto-detect platform from URL input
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
        }
      } else {
        showClipboardNotice();
      }
    } catch {
      showClipboardNotice();
    }
  };

  const showClipboardNotice = () => {
    setClipboardNotice(true);
    setTimeout(() => setClipboardNotice(false), 3000);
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

    // 1. Empty check
    if (!cleanUrl) {
      setErrorMessage("Cole um link para continuar.");
      setState("error");
      return;
    }

    // 2. URL format check
    let parsed: URL;
    try {
      parsed = new URL(cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`);
    } catch {
      setErrorMessage("O link inserido não é válido.");
      setState("error");
      return;
    }

    // 3. Supported platform check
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

    // Start resolution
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
    <div className="w-full max-w-3xl mx-auto">
      {/* Downloader Form Box */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 mb-6 transition-all duration-200">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor={inputId}
              className="text-xs font-semibold uppercase tracking-wider text-slate-500"
            >
              Cole o link do Reel
            </label>

            {/* Platform Detection Pill */}
            {detectedPlatform === "instagram" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-pink-50 text-pink-700 border border-pink-200">
                <InstagramIcon className="w-3.5 h-3.5" />
                Instagram detectado
              </span>
            )}
            {detectedPlatform === "facebook" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                <FacebookIcon className="w-3.5 h-3.5" />
                Facebook detectado
              </span>
            )}
            {detectedPlatform === "unknown" && url.trim().length > 0 && (
              <span className="text-xs text-slate-400">
                Detectando plataforma...
              </span>
            )}
          </div>

          <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <input
                id={inputId}
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (state === "error") setErrorMessage(null);
                }}
                placeholder={placeholderText}
                className="w-full h-14 pl-4 pr-24 rounded-xl border border-slate-300 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 text-sm sm:text-base focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                autoComplete="off"
                spellCheck="false"
                disabled={state === "validating" || state === "processing"}
              />

              {/* In-input Action Controls */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {url && (
                  <button
                    type="button"
                    onClick={handleClear}
                    title="Limpar campo"
                    aria-label="Limpar campo"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handlePaste}
                  title="Colar link da área de transferência"
                  aria-label="Colar link"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors shadow-2xs"
                >
                  <Clipboard className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">Colar</span>
                </button>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={state === "validating" || state === "processing"}
              className="h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-base transition-all flex items-center justify-center gap-2 shadow-sm shrink-0 disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Baixar agora</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Clipboard fallback notice */}
          {clipboardNotice && (
            <p className="text-xs text-amber-600">
              Pressione Ctrl+V (ou Command+V) para colar diretamente o link no campo.
            </p>
          )}

          {/* Quick Guidance */}
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Suporta: instagram.com/reel e facebook.com/reel
            </span>
            <span>Gratuito · Sem cadastro · Sem limites</span>
          </div>
        </form>
      </div>

      {/* State: Validating or Processing */}
      {(state === "validating" || state === "processing") && (
        <div className="mt-6">
          <LoadingState
            statusText={
              state === "validating"
                ? "Verificando o link do vídeo..."
                : "Processando as opções de download..."
            }
          />
        </div>
      )}

      {/* State: Error */}
      {state === "error" && errorMessage && (
        <div
          role="alert"
          className="mt-6 p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3.5 text-red-900 animate-in fade-in duration-150"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <h4 className="text-sm font-semibold">Atenção</h4>
            <p className="text-sm text-red-800 leading-relaxed">{errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-red-200 text-red-700 hover:bg-red-100 transition-colors shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Tentar novamente
          </button>
        </div>
      )}

      {/* State: Completed Result Card */}
      {state === "completed" && result && (
        <div className="mt-6">
          <VideoPreview video={result} onReset={handleClear} />
        </div>
      )}
    </div>
  );
}

