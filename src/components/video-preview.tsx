"use client";

import React, { useState } from "react";
import { Download, RefreshCw, CheckCircle2, Video, Clock, ShieldCheck, ExternalLink } from "lucide-react";

export interface VideoMetadataResult {
  title?: string | null;
  thumbnail?: string | null;
  duration?: number | null;
  platform: "instagram" | "facebook" | "unknown";
  outputFormat?: string;
  downloadAvailable: boolean;
  downloadUrl?: string;
  jobId?: string;
}

interface VideoPreviewProps {
  video: VideoMetadataResult;
  onReset: () => void;
}

export function VideoPreview({ video, onReset }: VideoPreviewProps) {
  const [downloading, setDownloading] = useState(false);

  // Format seconds to mm:ss
  const formatDuration = (seconds?: number | null) => {
    if (!seconds || seconds <= 0) return null;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDownload = () => {
    setDownloading(true);
    if (video.downloadUrl) {
      // Direct or signed proxy download
      const anchor = document.createElement("a");
      anchor.href = video.downloadUrl;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("download", `baixarreels-${video.platform}-${Date.now()}.mp4`);
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else if (video.jobId) {
      // Use internal download endpoint
      window.open(`/api/v1/jobs/${video.jobId}/download`, "_blank");
    }
    setTimeout(() => setDownloading(false), 2000);
  };

  const platformLabel =
    video.platform === "instagram"
      ? "Instagram Reel"
      : video.platform === "facebook"
      ? "Facebook Reel"
      : "Reel";

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-200">
      {/* Success banner */}
      <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-3 flex items-center gap-2.5 text-emerald-800 text-sm font-medium">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Vídeo disponível para baixar</span>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          {/* Thumbnail Preview */}
          <div className="relative w-full sm:w-48 aspect-[9/16] sm:aspect-square max-h-64 sm:max-h-none rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
            {video.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.thumbnail}
                alt={video.title || "Miniatura do Reel"}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                <Video className="w-10 h-10 mb-2 stroke-1" />
                <span className="text-xs">Prévia indisponível</span>
              </div>
            )}
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-900/80 text-white backdrop-blur-sm">
              {platformLabel}
            </span>
          </div>

          {/* Details & Actions */}
          <div className="flex-1 flex flex-col justify-between w-full h-full">
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 line-clamp-2 leading-snug">
                {video.title || `Vídeo ${platformLabel} verificado`}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                {video.duration ? (
                  <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md font-medium tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    {formatDuration(video.duration)}
                  </span>
                ) : null}

                <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md font-medium">
                  Formato: {video.outputFormat || "MP4 (HD)"}
                </span>

                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verificado e Seguro
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pt-1">
                Lembre-se de respeitar os direitos autorais do criador original ao salvar este conteúdo.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 mt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 active:bg-blue-800 transition-all shadow-sm disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4" />
                {downloading ? "Iniciando download..." : "Baixar vídeo"}
              </button>

              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium text-sm hover:bg-slate-50 active:bg-slate-100 transition-colors focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                <RefreshCw className="w-4 h-4 text-slate-500" />
                Novo download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

