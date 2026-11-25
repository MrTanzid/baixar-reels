"use client";

import React, { useState, useId } from "react";
import { ArrowRight, AlertCircle, RefreshCw, X, Clipboard, Check, History } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { LoadingState } from "@/components/loading-state";
import { VideoPreview, VideoMetadataResult } from "@/components/video-preview";

type PlatformType = "instagram" | "facebook" | "unknown";

interface RecentEntry {
  url: string;
  platform: "instagram" | "facebook";
  title: string;
}

const RECENT_STORAGE_KEY = "bxr_recent_links_v1";
const RECENT_EVENT = "bxr-recent-links-updated";

let cachedRecentRaw: string | null = null;
let cachedRecentParsed: RecentEntry[] = [];
const EMPTY_RECENT: RecentEntry[] = [];

function getRecentSnapshot(): RecentEntry[] {
  if (typeof window === "undefined") return EMPTY_RECENT;
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (raw === cachedRecentRaw) return cachedRecentParsed;
    cachedRecentRaw = raw;
    if (!raw) {
      cachedRecentParsed = EMPTY_RECENT;
      return cachedRecentParsed;
    }
    const parsed = JSON.parse(raw);
    cachedRecentParsed = Array.isArray(parsed) ? parsed.slice(0, 4) : EMPTY_RECENT;
    return cachedRecentParsed;
  } catch {
    return EMPTY_RECENT;
  }
}

function subscribeRecent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(RECENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(RECENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getQueryUrlSnapshot(): string {
  if (typeof window === "undefined") return "";
  try {
    return new URLSearchParams(window.location.search).get("url")?.trim() || "";
  } catch {
    return "";
  }
}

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
  const isEn = lang === "en";
  const inputId = useId();
  const errorId = useId();

  const queryUrl = React.useSyncExternalStore(
    () => () => {},
    getQueryUrlSnapshot,
    () => ""
  );
  const recentLinks = React.useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    () => EMPTY_RECENT
  );

  const [editedUrl, setEditedUrl] = useState<string | null>(null);
  const url = editedUrl !== null ? editedUrl : queryUrl;

  const [state, setState] = useState<"idle" | "validating" | "processing" | "completed" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<VideoMetadataResult | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const isMac = React.useSyncExternalStore(
    () => () => {},
    () => typeof navigator !== "undefined" && navigator.userAgent.includes("Mac"),
    () => false
  );

  const saveRecentLink = (cleanUrl: string, platform: "instagram" | "facebook", title: string) => {
    try {
      const current = getRecentSnapshot();
      const filtered = current.filter((item) => item.url !== cleanUrl);
      const updated = [{ url: cleanUrl, platform, title }, ...filtered].slice(0, 4);
      const serialized = JSON.stringify(updated);
      localStorage.setItem(RECENT_STORAGE_KEY, serialized);
      cachedRecentRaw = serialized;
      cachedRecentParsed = updated;
      window.dispatchEvent(new Event(RECENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const clearRecentLinks = () => {
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
      cachedRecentRaw = null;
      cachedRecentParsed = EMPTY_RECENT;
      window.dispatchEvent(new Event(RECENT_EVENT));
    } catch {}
  };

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
          setEditedUrl(text.trim());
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
    setEditedUrl("");
    setState("idle");
    setErrorMessage(null);
    setResult(null);
  };

  const handleSubmit = async (e?: React.FormEvent, overrideUrl?: string) => {
    if (e) e.preventDefault();
    const cleanUrl = (overrideUrl ?? url).trim();
    if (overrideUrl !== undefined) setEditedUrl(overrideUrl);

    if (!cleanUrl) {
      setErrorMessage(isEn ? "Paste a link to continue." : "Cole um link para continuar.");
      setState("error");
      return;
    }

    let parsed: URL;
    try {
      parsed = new URL(cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`);
    } catch {
      setErrorMessage(isEn ? "The entered URL is not valid." : "O link inserido não é válido.");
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
      setErrorMessage(
        isEn
          ? "Unsupported platform. Please enter an Instagram or Facebook Reel URL."
          : "Plataforma não suportada. Use um link do Instagram ou Facebook."
      );
      setState("error");
      return;
    }

    setState("validating");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/v1/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: cleanUrl, lang }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setState("error");
        setErrorMessage(
          data.error?.message ||
            (isEn
              ? "Unable to process this video. Check if the Reel is public."
              : "Não foi possível processar este vídeo.")
        );
        return;
      }

      const resolvedPlatform: "instagram" | "facebook" =
        data.platform === "facebook" ? "facebook" : "instagram";
      const resolvedTitle =
        data.video?.title || (isEn ? "Reel ready" : "Reel encontrado");

      setResult({
        platform: resolvedPlatform,
        title: resolvedTitle,
        thumbnail: data.video?.thumbnail || null,
        thumbnailSig: data.video?.thumbnailSig || null,
        duration: data.video?.duration || null,
        outputFormat: data.video?.outputFormat || "MP4",
        downloadAvailable: true,
        downloadUrl: data.video?.downloadUrl || undefined,
        downloadSig: data.video?.downloadSig || undefined,
        options: data.video?.options || undefined,
        jobId: data.jobId,
      });
      setState("completed");
      saveRecentLink(cleanUrl, resolvedPlatform, resolvedTitle);
    } catch {
      setState("error");
      setErrorMessage(
        isEn
          ? "Service temporarily unavailable. Check your connection and try again."
          : "Serviço temporariamente indisponível. Verifique sua conexão e tente novamente."
      );
    }
  };

  return (
    <div className={className}>
      {/* Precision Media Console (Concentric: 20px outer = 8px pad + 12px inner) */}
      <div className="bg-[#09090b] rounded-[20px] border border-[#27272a] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] p-2 transition-colors focus-within:border-zinc-500">
        <form onSubmit={handleSubmit}>
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2">
            {/* Input field */}
            <div className="relative flex-1 flex items-center">
              <label htmlFor={inputId} className="sr-only">
                {isEn ? "Reel URL" : "URL do Reel"}
              </label>
              <input
                id={inputId}
                type="url"
                value={url}
                onChange={(e) => {
                  setEditedUrl(e.target.value);
                  if (state === "error") setErrorMessage(null);
                }}
                placeholder={placeholderText}
                className="w-full h-12 sm:h-13 pl-4 pr-28 rounded-xl bg-black border border-[#27272a] text-zinc-100 placeholder:text-zinc-400 text-base sm:text-sm focus:border-lime focus:ring-2 focus:ring-lime/25 transition-colors outline-none font-mono"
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
              <div className="absolute right-1.5 flex items-center">
                {url ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    title={isEn ? "Clear input" : "Limpar campo"}
                    aria-label={isEn ? "Clear input" : "Limpar campo"}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-[#141417] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    title={isEn ? "Paste link" : "Colar link"}
                    aria-label={isEn ? "Paste link from clipboard" : "Colar link copiado"}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141417] border border-[#27272a] text-xs font-medium text-zinc-200 hover:text-white hover:border-zinc-500 active:scale-[0.97] transition-all cursor-pointer"
                  >
                    {copiedNotification ? (
                      <Check className="w-3.5 h-3.5 text-lime" />
                    ) : (
                      <Clipboard className="w-3.5 h-3.5 text-zinc-300" />
                    )}
                    <span>{pasteText}</span>
                    <span className="hidden md:inline kbd ml-0.5">{isMac ? "⌘V" : "Ctrl+V"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Primary Action Button (Sole filled accent action) */}
            <button
              type="submit"
              disabled={state === "validating" || state === "processing"}
              className="w-full sm:w-auto h-12 sm:h-13 px-6 sm:px-7 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.97] text-black font-semibold text-sm tracking-tight transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-60 cursor-pointer"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.25]" />
            </button>
          </div>

          {/* Under-input status and recognition row */}
          <div className="mt-2 pt-2 border-t border-[#1f1f23] flex items-center justify-between px-2 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              {detectedPlatform === "instagram" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-100 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  <InstagramIcon className="w-3.5 h-3.5 text-lime" />
                  <span className="font-mono text-[11px]">
                    {isEn ? "instagram.com detected" : "instagram.com detectado"}
                  </span>
                </span>
              ) : detectedPlatform === "facebook" ? (
                <span className="inline-flex items-center gap-1.5 text-zinc-100 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  <FacebookIcon className="w-3.5 h-3.5 text-lime" />
                  <span className="font-mono text-[11px]">
                    {isEn ? "facebook.com detected" : "facebook.com detectado"}
                  </span>
                </span>
              ) : (
                <span className="text-xs text-zinc-400">
                  {isEn
                    ? "Supports public Instagram & Facebook Reels"
                    : "Compatível com Reels públicos do Instagram e Facebook"}
                </span>
              )}
            </div>

            <div className="text-[11px] font-mono text-zinc-400 hidden sm:block tabular-nums">
              {isEn ? "MP4 1080p · Cover JPG" : "MP4 1080p · Capa JPG"}
            </div>
          </div>
        </form>
      </div>

      {/* On-Device Recent History (Privacy-Safe, Zero Server Logs) */}
      {recentLinks.length > 0 && state === "idle" && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-zinc-400 mr-1">
              <History className="w-3.5 h-3.5 text-zinc-400" />
              <span>{isEn ? "Recent:" : "Recentes:"}</span>
            </span>
            {recentLinks.map((item) => (
              <button
                key={item.url}
                type="button"
                onClick={() => handleSubmit(undefined, item.url)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#09090b] border border-[#27272a] hover:border-zinc-500 text-zinc-300 hover:text-white transition-colors max-w-[200px] truncate cursor-pointer"
                title={item.url}
              >
                {item.platform === "instagram" ? (
                  <InstagramIcon className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                ) : (
                  <FacebookIcon className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                )}
                <span className="truncate">{item.title}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={clearRecentLinks}
            className="px-2 py-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {isEn ? "Clear" : "Limpar"}
          </button>
        </div>
      )}

      {/* State: Validating or Processing */}
      {(state === "validating" || state === "processing") && (
        <div className="mt-4">
          <LoadingState
            statusText={
              state === "validating"
                ? isEn
                  ? "Verifying reel link..."
                  : "Verificando o link do vídeo..."
                : isEn
                ? "Fetching download streams..."
                : "Obtendo opções de download..."
            }
            subText={
              isEn
                ? "Checking public stream availability..."
                : "Consultando disponibilidade do stream..."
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
          <div className="flex-1 text-xs sm:text-sm text-zinc-300 leading-snug text-left">
            {errorMessage}
          </div>
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 border border-zinc-700 text-zinc-200 hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            {isEn ? "Retry" : "Tentar"}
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
