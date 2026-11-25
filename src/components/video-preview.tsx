"use client";

import React, { useState } from "react";
import { Download, RefreshCw, Check, Clock, Video, Image as ImageIcon, Copy } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

export interface VideoMetadataResult {
  title?: string | null;
  thumbnail?: string | null;
  thumbnailSig?: string | null;
  duration?: number | null;
  platform: "instagram" | "facebook" | "unknown";
  outputFormat?: string;
  downloadAvailable: boolean;
  downloadUrl?: string;
  downloadSig?: string;
  jobId?: string;
  options?: Array<{ url: string; sig?: string; quality?: string; format?: string }>;
}

interface VideoPreviewProps {
  video: VideoMetadataResult;
  onReset: () => void;
  lang?: "pt" | "en";
}

type DownloadFormat = "mp4" | "jpg";

function getDownloadFilename(platform: string, format: DownloadFormat = "mp4") {
  const ext = format === "jpg" ? "cover.jpg" : "video.mp4";
  return `baixarreels-${platform}-${ext}`;
}

export function VideoPreview({ video, onReset, lang = "pt" }: VideoPreviewProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadType, setDownloadType] = useState<"video" | "cover" | null>(null);
  const [copiedTitle, setCopiedTitle] = useState(false);

  const isEn = lang === "en";

  const formatDuration = (seconds?: number | null) => {
    if (!seconds || seconds <= 0) return null;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const triggerDownload = (
    targetUrl: string | undefined,
    sig: string | undefined,
    format: DownloadFormat
  ) => {
    setDownloading(true);
    setDownloadType(format === "jpg" ? "cover" : "video");

    if (video.jobId && targetUrl && sig) {
      const endpoint = `/api/v1/jobs/${video.jobId}/download?format=${format}&url=${encodeURIComponent(
        targetUrl
      )}&sig=${encodeURIComponent(sig)}`;
      const anchor = document.createElement("a");
      anchor.href = endpoint;
      anchor.setAttribute("download", getDownloadFilename(video.platform, format));
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else if (video.jobId && !targetUrl) {
      const endpoint = `/api/v1/jobs/${video.jobId}/download?format=${format}`;
      const anchor = document.createElement("a");
      anchor.href = endpoint;
      anchor.setAttribute("download", getDownloadFilename(video.platform, format));
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else if (targetUrl) {
      const anchor = document.createElement("a");
      anchor.href = targetUrl;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("download", getDownloadFilename(video.platform, format));
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }

    setTimeout(() => {
      setDownloading(false);
      setDownloadType(null);
    }, 2200);
  };

  const handleCopyTitle = async () => {
    if (!video.title) return;
    try {
      await navigator.clipboard.writeText(video.title);
      setCopiedTitle(true);
      setTimeout(() => setCopiedTitle(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const isImageOnly = (video.outputFormat || "").toLowerCase().includes("jpg");
  const hasMultipleOptions = Boolean(video.options && video.options.length > 1);
  const allSameQuality =
    hasMultipleOptions &&
    video.options!.every((o) => o.quality === video.options![0].quality);

  const isGenericTitle =
    !video.title ||
    ["Instagram Reel", "Facebook Reel", "Reel encontrado", "Reel ready"].includes(video.title);

  return (
    <div className="w-full bg-[#09090b] rounded-2xl border border-[#27272a] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in duration-200 text-left">
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-[5.25rem_1fr] sm:grid-cols-[7rem_1fr] gap-x-3.5 gap-y-3 sm:gap-x-5 sm:gap-y-4 items-start">
          {/* True 9:16 Vertical Reel Thumbnail Frame with crisp 1px white/10 inset outline */}
          <div className="relative sm:row-span-2 w-[5.25rem] sm:w-28 aspect-[9/16] rounded-xl bg-black overflow-hidden shrink-0 flex items-center justify-center outline-1 -outline-offset-1 outline-white/10">
            {video.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.thumbnail}
                alt={video.title || (isEn ? "Reel preview thumbnail" : "Miniatura do Reel")}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-zinc-400 p-2 text-center">
                <Video className="w-5 h-5 mb-1 stroke-1" />
                <span className="text-[11px] font-mono">{isEn ? "No preview" : "Sem prévia"}</span>
              </div>
            )}

            <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 px-1.5 py-0.5 rounded bg-black/85 text-zinc-100 text-[10px] font-mono tracking-tight flex items-center gap-1 border border-white/15">
              {video.platform === "instagram" ? (
                <InstagramIcon className="w-2.5 h-2.5 text-white" />
              ) : (
                <FacebookIcon className="w-2.5 h-2.5 text-white" />
              )}
              <span>{video.platform}</span>
            </div>
          </div>

          {/* Details */}
          <div className="min-w-0 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm sm:text-base font-semibold text-white line-clamp-2 leading-snug">
                {video.title || (isEn ? "Verified Public Reel" : "Reel público verificado")}
              </h3>

              {!isGenericTitle && (
                <button
                  type="button"
                  onClick={handleCopyTitle}
                  title={isEn ? "Copy caption / title" : "Copiar legenda / título"}
                  aria-label={isEn ? "Copy caption or title" : "Copiar legenda ou título"}
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141417] border border-[#27272a] text-xs font-medium text-zinc-300 hover:text-white hover:border-zinc-500 shrink-0 cursor-pointer transition-colors"
                >
                  {copiedTitle ? (
                    <Check className="w-3.5 h-3.5 text-lime" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {copiedTitle ? (isEn ? "Copied" : "Copiado") : isEn ? "Copy" : "Copiar"}
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-mono tabular-nums">
              {video.duration ? (
                <span className="inline-flex items-center gap-1 bg-[#141417] border border-[#27272a] px-2 py-0.5 rounded text-[11px] text-zinc-200">
                  <Clock className="w-3 h-3 text-zinc-400" />
                  {formatDuration(video.duration)}
                </span>
              ) : null}

              <span className="bg-[#141417] border border-[#27272a] px-2 py-0.5 rounded text-[11px] text-zinc-200">
                {video.outputFormat || "MP4"}
              </span>

              <span className="text-zinc-200 text-xs font-sans flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5 text-lime" />
                {isEn ? "Ready to download" : "Pronto para download"}
              </span>
            </div>
          </div>

          {/* Action Buttons — full card width on narrow mobile, aligned beside thumbnail on sm+ */}
          <div className="col-span-2 sm:col-span-1 sm:col-start-2 pt-3 border-t border-[#1f1f23] flex flex-wrap items-stretch sm:items-center gap-2 w-full">
              {hasMultipleOptions ? (
                video.options!.map((opt, i) => {
                  const optIsImage = (opt.format || "").toLowerCase().includes("jpg");
                  const baseLabel = opt.quality || (optIsImage ? "JPG" : "MP4");
                  const label = allSameQuality
                    ? `${isEn ? "Clip" : "Parte"} ${i + 1} · ${baseLabel}`
                    : baseLabel;

                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() =>
                        triggerDownload(opt.url, opt.sig, optIsImage ? "jpg" : "mp4")
                      }
                      disabled={downloading}
                      className={`w-full sm:w-auto h-11 inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-xs sm:text-sm transition-all disabled:opacity-75 cursor-pointer active:scale-[0.97] ${
                        i === 0
                          ? "bg-lime hover:bg-[#bbf758] text-black"
                          : "border border-[#27272a] bg-[#141417] hover:border-zinc-500 text-zinc-200"
                      }`}
                    >
                      <Download className="w-4 h-4 stroke-[2.25]" />
                      {downloading && downloadType === "video"
                        ? isEn
                          ? "Starting..."
                          : "Iniciando..."
                        : isEn
                        ? `Download ${label}`
                        : `Baixar ${label}`}
                    </button>
                  );
                })
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(
                      video.options?.[0]?.url || video.downloadUrl,
                      video.options?.[0]?.sig || video.downloadSig,
                      isImageOnly ? "jpg" : "mp4"
                    )
                  }
                  disabled={downloading}
                  className="w-full sm:w-auto h-11 inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.97] text-black font-semibold text-sm transition-all disabled:opacity-75 cursor-pointer"
                >
                  <Download className="w-4 h-4 stroke-[2.25]" />
                  {downloading && downloadType === "video"
                    ? isEn
                      ? "Starting..."
                      : "Iniciando..."
                    : isImageOnly
                    ? isEn
                      ? "Download Photo (JPG)"
                      : "Baixar Foto (JPG)"
                    : isEn
                    ? "Download Video (MP4)"
                    : "Baixar Vídeo (MP4)"}
                </button>
              )}

              {/* Download Cover / Thumbnail JPG when available */}
              {!isImageOnly && video.thumbnail && video.thumbnailSig && (
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(video.thumbnail || undefined, video.thumbnailSig || undefined, "jpg")
                  }
                  disabled={downloading}
                  className="w-full sm:w-auto h-11 inline-flex items-center justify-center gap-2 px-4 rounded-xl border border-[#27272a] bg-[#141417] hover:border-zinc-500 text-zinc-200 font-medium text-xs sm:text-sm transition-all disabled:opacity-75 cursor-pointer active:scale-[0.97]"
                  title={isEn ? "Download Reel cover thumbnail (JPG)" : "Baixar capa do Reel em JPG"}
                >
                  <ImageIcon className="w-4 h-4 text-zinc-300" />
                  <span>
                    {downloading && downloadType === "cover"
                      ? isEn
                        ? "Saving..."
                        : "Salvando..."
                      : isEn
                      ? "Cover (JPG)"
                      : "Capa (JPG)"}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onReset}
                className="w-full sm:w-auto h-11 inline-flex items-center justify-center gap-1.5 px-4 rounded-xl border border-[#27272a] bg-black text-zinc-300 font-medium text-xs hover:border-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
                {isEn ? "New link" : "Outro link"}
              </button>
          </div>
        </div>
      </div>
    </div>
  );
}
