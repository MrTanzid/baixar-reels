"use client";

import React, { useState } from "react";
import { Download, RefreshCw, Check, Clock, Video } from "lucide-react";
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
}

function getDownloadFilename(platform: string) {
  return `baixarreels-${platform}-video.mp4`;
}

export function VideoPreview({ video, onReset }: VideoPreviewProps) {
  const [downloading, setDownloading] = useState(false);

  const formatDuration = (seconds?: number | null) => {
    if (!seconds || seconds <= 0) return null;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDownload = (customUrl?: string) => {
    setDownloading(true);
    const targetUrl = customUrl || video.downloadUrl;
    if (targetUrl) {
      const anchor = document.createElement("a");
      anchor.href = targetUrl;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("download", getDownloadFilename(video.platform));
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else if (video.jobId) {
      window.open(`/api/v1/jobs/${video.jobId}/download`, "_blank");
    }
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <div className="w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] shadow-xl overflow-hidden animate-in fade-in duration-200">
      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          {/* Thumbnail Module */}
          <div className="relative w-full sm:w-36 aspect-[9/16] sm:aspect-square rounded-xl bg-black border border-[#27272a] overflow-hidden shrink-0 flex items-center justify-center">
            {video.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.thumbnail}
                alt={video.title || "Miniatura do Reel"}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-zinc-500 p-2 text-center">
                <Video className="w-6 h-6 mb-1 stroke-1" />
                <span className="text-[10px] font-mono">Sem prévia</span>
              </div>
            )}

            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/90 text-zinc-200 text-[10px] font-mono tracking-tight flex items-center gap-1 border border-[#27272a] backdrop-blur-xs">
              {video.platform === "instagram" ? (
                <InstagramIcon className="w-2.5 h-2.5 text-[#a7f432]" />
              ) : (
                <FacebookIcon className="w-2.5 h-2.5 text-[#a7f432]" />
              )}
              <span>{video.platform}</span>
            </div>
          </div>

          {/* Details & Download Action */}
          <div className="flex-1 flex flex-col justify-between w-full h-full min-h-[140px]">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2 leading-snug">
                {video.title || "Reel público verificado"}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-mono">
                {video.duration ? (
                  <span className="inline-flex items-center gap-1 bg-[#141414] border border-[#27272a] px-2 py-0.5 rounded text-[11px] tabular-nums text-zinc-300">
                    <Clock className="w-3 h-3 text-zinc-400" />
                    {formatDuration(video.duration)}
                  </span>
                ) : null}

                <span className="bg-[#141414] border border-[#27272a] px-2 py-0.5 rounded text-[11px] text-zinc-300">
                  {video.outputFormat || "MP4"}
                </span>

                <span className="text-[#a7f432] text-[11px] flex items-center gap-1 font-medium">
                  <Check className="w-3 h-3" />
                  Pronto para download
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 mt-2 border-t border-[#1f1f1f] flex flex-wrap gap-2">
              {video.options && video.options.length > 1 ? (
                video.options.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleDownload(opt.url)}
                    disabled={downloading}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all disabled:opacity-75 focus-visible:ring-2 cursor-pointer ${
                      i === 0
                        ? "bg-[#a7f432] hover:bg-[#bbf758] active:scale-[0.98] text-black focus-visible:ring-[#a7f432] shadow-[0_0_20px_rgba(167,244,50,0.2)]"
                        : "border border-[#27272a] bg-[#141414] hover:bg-[#1a1a1a] hover:border-[#a7f432]/40 text-zinc-200"
                    }`}
                  >
                    <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                    {downloading ? "Iniciando..." : `Baixar ${opt.quality || "MP4"}`}
                  </button>
                ))
              ) : (
                <button
                  type="button"
                  onClick={() => handleDownload()}
                  disabled={downloading}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#a7f432] hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs transition-all disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-[#a7f432] shadow-[0_0_20px_rgba(167,244,50,0.2)] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  {downloading ? "Iniciando..." : "Baixar vídeo"}
                </button>
              )}

              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#27272a] bg-[#141414] text-zinc-300 font-medium text-xs hover:bg-[#1a1a1a] hover:text-white transition-colors"
              >
                <RefreshCw className="w-3 h-3 text-zinc-400" />
                Outro link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
