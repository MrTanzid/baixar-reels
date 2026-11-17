"use client";

import React, { useState } from "react";
import { Download, RefreshCw, Check, Clock, Video, Music } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";

export interface VideoMetadataResult {
  title?: string | null;
  thumbnail?: string | null;
  duration?: number | null;
  platform: "instagram" | "facebook" | "unknown";
  outputFormat?: string;
  downloadAvailable: boolean;
  downloadUrl?: string;
  jobId?: string;
  options?: Array<{ url: string; quality?: string; format?: string }>;
}

interface VideoPreviewProps {
  video: VideoMetadataResult;
  onReset: () => void;
  lang?: "pt" | "en";
}

type DownloadFormat = "mp4" | "mp3" | "jpg";

function getDownloadFilename(platform: string, format: DownloadFormat = "mp4") {
  const ext = format === "mp3" ? "audio.mp3" : format === "jpg" ? "photo.jpg" : "video.mp4";
  return `baixarreels-${platform}-${ext}`;
}

export function VideoPreview({ video, onReset, lang = "pt" }: VideoPreviewProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadType, setDownloadType] = useState<"video" | "audio" | null>(null);

  const isEn = lang === "en";

  const formatDuration = (seconds?: number | null) => {
    if (!seconds || seconds <= 0) return null;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDownload = (customUrl?: string, format: DownloadFormat = "mp4") => {
    setDownloading(true);
    setDownloadType(format === "mp3" ? "audio" : "video");

    const isImageFormat =
      (video.outputFormat || "").toLowerCase().includes("jpg") ||
      (video.outputFormat || "").toLowerCase().includes("image");

    const effectiveFormat: DownloadFormat = isImageFormat ? "jpg" : format;

    // Use same-origin proxy download endpoint whenever jobId is present.
    // This delivers Content-Disposition: attachment, forcing the browser
    // to save the actual MP4 video file rather than displaying an image or opening a tab.
    if (video.jobId) {
      const endpoint = `/api/v1/jobs/${video.jobId}/download?format=${effectiveFormat}${
        customUrl ? `&url=${encodeURIComponent(customUrl)}` : ""
      }`;
      const anchor = document.createElement("a");
      anchor.href = endpoint;
      anchor.setAttribute("download", getDownloadFilename(video.platform, effectiveFormat));
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else {
      const targetUrl = customUrl || video.downloadUrl;
      if (targetUrl) {
        const anchor = document.createElement("a");
        anchor.href = targetUrl;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.setAttribute("download", getDownloadFilename(video.platform, effectiveFormat));
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }
    }

    setTimeout(() => {
      setDownloading(false);
      setDownloadType(null);
    }, 2500);
  };

  const isImageOnly = (video.outputFormat || "").toLowerCase().includes("jpg");

  return (
    <div className="w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-xl overflow-hidden animate-in fade-in duration-200">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          {/* Thumbnail Module */}
          <div className="relative w-full sm:w-36 aspect-video sm:aspect-square max-h-52 sm:max-h-none rounded-xl bg-black border border-[#27272a] overflow-hidden shrink-0 flex items-center justify-center">
            {video.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.thumbnail}
                alt={video.title || (isEn ? "Reel preview thumbnail" : "Miniatura do Reel")}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-zinc-500 p-2 text-center">
                <Video className="w-6 h-6 mb-1 stroke-1" />
                <span className="text-[10px] font-mono">{isEn ? "No preview" : "Sem prévia"}</span>
              </div>
            )}

            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/90 text-zinc-200 text-[10px] font-mono tracking-tight flex items-center gap-1 border border-[#27272a] backdrop-blur-xs">
              {video.platform === "instagram" ? (
                <InstagramIcon className="w-2.5 h-2.5 text-lime" />
              ) : (
                <FacebookIcon className="w-2.5 h-2.5 text-lime" />
              )}
              <span>{video.platform}</span>
            </div>
          </div>

          {/* Details & Download Action */}
          <div className="flex-1 flex flex-col justify-between w-full h-full min-h-[140px]">
            <div className="space-y-2">
              <h3 className="text-sm sm:text-base font-semibold text-zinc-100 line-clamp-2 leading-snug">
                {video.title || (isEn ? "Verified Public Reel" : "Reel público verificado")}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-mono">
                {video.duration ? (
                  <span className="inline-flex items-center gap-1 bg-[#141414] border border-[#27272a] px-2 py-0.5 rounded text-[11px] tabular-nums text-zinc-300">
                    <Clock className="w-3 h-3 text-zinc-400" />
                    {formatDuration(video.duration)}
                  </span>
                ) : null}

                <span className="bg-[#141414] border border-[#27272a] px-2 py-0.5 rounded text-[11px] text-zinc-300">
                  {video.outputFormat || "MP4 / MP3"}
                </span>

                <span className="text-lime text-[11px] flex items-center gap-1 font-medium">
                  <Check className="w-3 h-3" />
                  {isEn ? "Ready to download" : "Pronto para download"}
                </span>
              </div>
            </div>

            {/* Action Buttons: Full Width Touch Targets on Mobile */}
            <div className="pt-4 mt-2 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full">
              {video.options && video.options.length > 1 ? (
                video.options.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleDownload(opt.url, "mp4")}
                    disabled={downloading}
                    className={`w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all disabled:opacity-75 focus-visible:ring-2 cursor-pointer ${
                      i === 0
                        ? "bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black focus-visible:ring-lime shadow-[0_0_20px_rgba(167,244,50,0.2)]"
                        : "border border-[#27272a] bg-[#141414] hover:bg-[#1a1a1a] hover:border-lime/40 text-zinc-200"
                    }`}
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    {downloading && downloadType === "video"
                      ? isEn
                        ? "Starting..."
                        : "Iniciando..."
                      : isEn
                      ? `Download ${opt.quality || "MP4"}`
                      : `Baixar ${opt.quality || "MP4"}`}
                  </button>
                ))
              ) : (
                <button
                  type="button"
                  onClick={() => handleDownload(undefined, isImageOnly ? "jpg" : "mp4")}
                  disabled={downloading}
                  className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-sm transition-all disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-lime shadow-[0_0_20px_rgba(167,244,50,0.2)] cursor-pointer"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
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

              {/* Direct Audio/MP3 Option - only when media has an audio track */}
              {!isImageOnly && (
                <button
                  type="button"
                  onClick={() => handleDownload(undefined, "mp3")}
                  disabled={downloading}
                  className="w-full sm:w-auto h-12 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-lime/30 bg-[#121c08] hover:bg-[#1a2c0c] hover:border-lime/60 text-lime font-bold text-sm transition-all disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-lime cursor-pointer"
                  title={isEn ? "Extract and download audio in MP3" : "Extrair e baixar áudio em MP3"}
                >
                  <Music className="w-4 h-4 text-lime" />
                  {downloading && downloadType === "audio"
                    ? isEn
                      ? "Extracting..."
                      : "Extraindo..."
                    : isEn
                    ? "Download Audio (MP3)"
                    : "Baixar Áudio (MP3)"}
                </button>
              )}

              <button
                type="button"
                onClick={onReset}
                className="w-full sm:w-auto h-11 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#27272a] bg-[#141414] text-zinc-300 font-medium text-xs hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
                {isEn ? "New link" : "Outro link"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
