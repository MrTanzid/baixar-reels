"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Monitor,
  Check,
  X,
  ArrowRight,
  ChevronDown,
  Volume2,
  VolumeX,
  Film,
} from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { FAQStructuredData, HowToStructuredData } from "@/components/structured-data";

type Lang = "pt" | "en";

// =========================================================================
// 1. WORKFLOW PIPELINE + INTERACTIVE 9:16 VIDEO SPECIMEN FRAME
// =========================================================================
export function WorkflowPipeline({ lang = "pt" }: { lang?: Lang }) {
  const isEn = lang === "en";
  const [activeStep, setActiveStep] = useState(0);
  const [specimenMode, setSpecimenMode] = useState<"original" | "recording">("original");

  const steps = isEn
    ? [
        {
          id: "1",
          title: "Copy the public Reel link",
          desc: "Open Instagram or Facebook, tap Share on any public Reel, and select Copy Link.",
          badge: "URL Verified",
        },
        {
          id: "2",
          title: "Paste into BaixarReels",
          desc: "The console detects the platform automatically and locates the direct 1080p CDN stream.",
          badge: "1080×1920 MP4",
        },
        {
          id: "3",
          title: "Save clean MP4 or Cover JPG",
          desc: "Download the untouched video with 48 kHz stereo audio straight to your Camera Roll or Downloads.",
          badge: "Zero Watermark",
        },
      ]
    : [
        {
          id: "1",
          title: "Copie o link do Reel público",
          desc: "Abra o Instagram ou Facebook, toque em Compartilhar e selecione Copiar Link.",
          badge: "URL Validada",
        },
        {
          id: "2",
          title: "Cole na busca do BaixarReels",
          desc: "A ferramenta detecta a rede automaticamente e localiza o fluxo direto de 1080p na CDN.",
          badge: "1080×1920 MP4",
        },
        {
          id: "3",
          title: "Salve o MP4 limpo ou a Capa JPG",
          desc: "Baixe o vídeo original com áudio estéreo 48 kHz direto para a galeria do celular ou PC.",
          badge: "Sem Marca d'Água",
        },
      ];

  return (
    <section className="py-18 sm:py-22 bg-black border-b border-[#1f1f23] heavy-section-deferred">
      <HowToStructuredData
        title={
          isEn
            ? "How to Download Instagram and Facebook Reels Online"
            : "Como Baixar Reels do Instagram e Facebook Online"
        }
        description={
          isEn
            ? "Step-by-step guide to saving Reels in 1080p MP4 without watermarks on mobile or desktop."
            : "Guia passo a passo de como salvar vídeos Reels em MP4 1080p sem marca d'água no celular ou PC."
        }
        totalTime="PT1M"
        inLanguage={isEn ? "en" : "pt-BR"}
        steps={steps.map((s) => ({
          name: s.title,
          text: s.desc,
          url: isEn ? "https://www.baixarreels.bond" : "https://www.baixarreels.bond/pt",
        }))}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {isEn
                ? "Download any Reel in three clean steps"
                : "Baixe qualquer Reel em três passos simples"}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              {isEn
                ? "No apps to install, no account login, and no re-encoding quality loss."
                : "Sem instalar aplicativos, sem criar conta e sem perder nitidez de imagem."}
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
            {isEn ? "Output: H.264 MP4 · AAC 48 kHz" : "Saída: MP4 H.264 · AAC 48 kHz"}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Step List (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-[#1f1f23] border-y border-[#1f1f23]">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    if (idx === 2) setSpecimenMode("original");
                  }}
                  className={`w-full text-left py-5 px-3 sm:px-4 transition-colors flex items-start gap-4 cursor-pointer rounded-xl my-1 ${
                    isSelected ? "bg-[#09090b]" : "hover:bg-[#09090b]/60"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-xs font-semibold flex items-center justify-center shrink-0 border transition-colors tabular-nums ${
                      isSelected
                        ? "bg-lime text-black border-lime"
                        : "bg-[#141417] text-zinc-300 border-[#27272a]"
                    }`}
                  >
                    {step.id}
                  </span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-white">{step.title}</h3>
                      <span
                        className={`text-[11px] font-mono tabular-nums px-2 py-0.5 rounded border ${
                          isSelected
                            ? "border-lime/40 text-lime bg-[#141417]"
                            : "border-[#27272a] text-zinc-400 bg-[#141417]"
                        }`}
                      >
                        {step.badge}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: True 9:16 Reel Specimen Comparison (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#27272a] bg-[#09090b] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Film className="w-4 h-4 text-zinc-400" />
                <span>{isEn ? "Output Frame Preview" : "Prévia do Arquivo"}</span>
              </span>

              <div className="inline-flex p-0.5 rounded-lg bg-black border border-[#27272a] text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setSpecimenMode("original")}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    specimenMode === "original"
                      ? "bg-[#141417] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isEn ? "1080p CDN" : "1080p Direto"}
                </button>
                <button
                  type="button"
                  onClick={() => setSpecimenMode("recording")}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    specimenMode === "recording"
                      ? "bg-[#141417] text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isEn ? "Screen Rec" : "Gravação"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-5">
              {/* 9:16 Aspect Ratio Specimen */}
              <div className="relative w-28 aspect-[9/16] rounded-xl bg-black border border-[#27272a] overflow-hidden shrink-0 flex flex-col justify-between p-2.5">
                <div className="flex items-center justify-between text-[9px] font-mono tabular-nums">
                  <span className={specimenMode === "original" ? "text-lime" : "text-zinc-400"}>
                    {specimenMode === "original" ? "1080p" : "720p"}
                  </span>
                  <span className="text-zinc-400">9:16</span>
                </div>

                <div className="my-auto text-center space-y-1">
                  {specimenMode === "original" ? (
                    <>
                      <div className="text-[10px] font-semibold text-white">
                        {isEn ? "Clean Frame" : "Quadro Limpo"}
                      </div>
                      <div className="text-[9px] font-mono text-zinc-400">
                        {isEn ? "0 Watermark" : "Sem marca"}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-[10px] font-semibold text-zinc-300">
                        {isEn ? "UI Cropped" : "Com Ícones"}
                      </div>
                      <div className="text-[9px] font-mono text-zinc-400">
                        {isEn ? "Likes + Text" : "Botões na tela"}
                      </div>
                    </>
                  )}
                </div>

                {/* Simulated UI overlay clutter only in recording mode */}
                {specimenMode === "recording" ? (
                  <div className="space-y-1 pt-1 border-t border-zinc-800 text-[8px] font-mono text-zinc-400">
                    <div className="flex justify-between">
                      <span>@handle</span>
                      <span>♥ 12.4k</span>
                    </div>
                    <div className="h-1 w-3/4 rounded bg-zinc-700" />
                  </div>
                ) : (
                  <div className="flex items-center justify-between pt-1 border-t border-zinc-900 text-[8px] font-mono text-zinc-300">
                    <span>AAC 48kHz</span>
                    <span className="text-lime">MP4</span>
                  </div>
                )}
              </div>

              {/* Technical readout beside the frame */}
              <div className="flex-1 space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="text-zinc-400">
                    {isEn ? "Video Container" : "Contêiner de Vídeo"}
                  </div>
                  <div className="font-mono font-semibold text-white tabular-nums">
                    {specimenMode === "original"
                      ? "1080×1920 · H.264 MP4"
                      : isEn
                      ? "720×1280 · Re-encoded"
                      : "720×1280 · Recomprimido"}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-zinc-400">{isEn ? "Audio Track" : "Faixa de Áudio"}</div>
                  <div className="flex items-center gap-1.5 font-mono text-zinc-200 tabular-nums">
                    {specimenMode === "original" ? (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-lime shrink-0" />
                        <span>48 kHz Stereo AAC</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span>{isEn ? "Mic noise / Mono" : "Ruído externo / Mono"}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-zinc-400">{isEn ? "Visual Integrity" : "Integridade"}</div>
                  <div className="text-zinc-200">
                    {specimenMode === "original"
                      ? isEn
                        ? "Zero watermarks or player UI"
                        : "Zero marcas d'água ou botões"
                      : isEn
                      ? "Bakes in captions & status bar"
                      : "Grava legendas e barra de status"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 2. PLATFORM SHOWCASE (Instagram vs Facebook)
// =========================================================================
export function PlatformShowcase({ lang = "pt" }: { lang?: Lang }) {
  const isEn = lang === "en";

  return (
    <section className="py-18 sm:py-22 bg-[#09090b] border-b border-[#1f1f23] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {isEn
              ? "Dedicated support for Instagram and Facebook"
              : "Suporte nativo para Instagram e Facebook"}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            {isEn
              ? "Vertical 1080p Reels, Watch videos, and mobile share redirects resolved directly."
              : "Reels verticais em 1080p, vídeos do Watch e links móveis processados na hora."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Instagram */}
          <div className="lg:col-span-7 rounded-2xl border border-[#27272a] bg-black p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#141417] border border-[#27272a] text-white flex items-center justify-center">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-zinc-300 tabular-nums">
                  9:16 · 1080p Full HD
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {isEn ? "Instagram Reels" : "Reels do Instagram"}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {isEn
                    ? "Save public Instagram Reels, video posts, and cover JPG thumbnails in original bitrate with stereo audio."
                    : "Baixe qualquer Reel público do Instagram e a capa JPG em alta resolução com áudio estéreo sincronizado."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs text-zinc-300">
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  instagram.com/reel/
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  instagram.com/reels/
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  instagram.com/p/
                </span>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#1f1f23] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-zinc-400">
                {isEn ? "MP4 Video & Cover JPG" : "Vídeo MP4 e Capa JPG"}
              </span>
              <Link
                href={isEn ? "/instagram" : "/pt/instagram"}
                className="min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-[#141417] border border-[#27272a] hover:border-zinc-500 text-white font-semibold text-xs transition-colors"
              >
                <span>{isEn ? "Open Instagram Downloader" : "Baixar Reels do Instagram"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-lime" />
              </Link>
            </div>
          </div>

          {/* Facebook */}
          <div className="lg:col-span-5 rounded-2xl border border-[#27272a] bg-black p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#141417] border border-[#27272a] text-white flex items-center justify-center">
                  <FacebookIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-zinc-300 tabular-nums">
                  HD &amp; SD MP4
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {isEn ? "Facebook Reels & Watch" : "Reels e Vídeos do Facebook"}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {isEn
                    ? "Resolves mobile /share/r/ links, Watch URLs, and fb.watch short links in HD or lightweight SD."
                    : "Compatível com links móveis /share/r/, páginas Watch e links curtos fb.watch em qualidade HD ou SD."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs text-zinc-300">
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  fb.watch/
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  /share/r/
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-[#27272a]">
                  /watch/?v=
                </span>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#1f1f23] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-zinc-400">
                {isEn ? "Original HD Stream" : "Qualidade Original HD"}
              </span>
              <Link
                href={isEn ? "/facebook" : "/pt/facebook"}
                className="min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-[#141417] border border-[#27272a] hover:border-zinc-500 text-white font-semibold text-xs transition-colors"
              >
                <span>{isEn ? "Open Facebook Downloader" : "Baixar Vídeos do Facebook"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-lime" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 3. TACTILE DEVICE SWITCHER (Clean 0-Bounce Motion)
// =========================================================================
export function DeviceSwitcher({ lang = "pt" }: { lang?: Lang }) {
  const isEn = lang === "en";
  const [device, setDevice] = useState<"iphone" | "android" | "pc">("iphone");

  const deviceData = isEn
    ? {
        iphone: {
          label: "iPhone & iPad (Safari)",
          icon: Smartphone,
          highlight: "Save straight to Apple Photos",
          badge: "iOS 14+",
          steps: [
            {
              num: "1",
              title: "Paste link in Safari",
              desc: "Open Safari on your iPhone, paste the copied Reel URL, and tap Download Video.",
            },
            {
              num: "2",
              title: "Confirm download",
              desc: "Tap Download when Safari prompts and open the Downloads arrow in the address bar.",
            },
            {
              num: "3",
              title: "Save to Camera Roll",
              desc: "Open the MP4 file, tap the Share icon, and select Save Video to move it into Photos.",
            },
          ],
          tip: "Use Apple Safari rather than Instagram's in-app browser so the Save Video option appears.",
        },
        android: {
          label: "Android (Chrome & Samsung Internet)",
          icon: Smartphone,
          highlight: "Direct download to Downloads folder",
          badge: "Android 8+",
          steps: [
            {
              num: "1",
              title: "Paste URL in Chrome",
              desc: "Open Google Chrome on Android, paste the link, and tap Download Video.",
            },
            {
              num: "2",
              title: "Instant MP4 save",
              desc: "The browser saves the MP4 directly into your device's Downloads folder.",
            },
            {
              num: "3",
              title: "Play in Gallery",
              desc: "Open the file immediately in Google Photos, Gallery, or CapCut for offline viewing.",
            },
          ],
          tip: "Standard H.264 MP4 plays natively across Android gallery apps, WhatsApp, and editors.",
        },
        pc: {
          label: "Desktop (Windows, macOS, Linux)",
          icon: Monitor,
          highlight: "Full-speed browser download",
          badge: "Chrome, Edge, Safari, Firefox",
          steps: [
            {
              num: "1",
              title: "Copy URL from browser",
              desc: "Open the public Reel on Instagram or Facebook web and copy the address bar URL.",
            },
            {
              num: "2",
              title: "Paste with Ctrl+V / ⌘V",
              desc: "Paste into the console above and press Enter to resolve the stream.",
            },
            {
              num: "3",
              title: "Save MP4 or Cover JPG",
              desc: "Click Download Video (MP4) or Cover (JPG) to store the files in your Downloads folder.",
            },
          ],
          tip: "Press Ctrl+V (Windows) or ⌘V (Mac) anywhere inside the console input to paste immediately.",
        },
      }
    : {
        iphone: {
          label: "iPhone e iPad (Safari)",
          icon: Smartphone,
          highlight: "Salvar no rolo da câmera pelo Safari",
          badge: "iOS 14+",
          steps: [
            {
              num: "1",
              title: "Cole a URL no Safari",
              desc: "Abra o Safari no iPhone, cole o link copiado e toque em Baixar Vídeo.",
            },
            {
              num: "2",
              title: "Confirme o download",
              desc: "Quando o Safari pedir confirmação, toque em Baixar e abra a seta de downloads.",
            },
            {
              num: "3",
              title: "Mova para o app Fotos",
              desc: "Abra o vídeo baixado, toque em Compartilhar e selecione Salvar Vídeo.",
            },
          ],
          tip: "Use sempre o Safari (em vez do navegador interno de outros apps) para que a opção Salvar Vídeo apareça.",
        },
        android: {
          label: "Android (Chrome e Samsung Internet)",
          icon: Smartphone,
          highlight: "Download direto na pasta Downloads",
          badge: "Android 8+",
          steps: [
            {
              num: "1",
              title: "Cole a URL no Chrome",
              desc: "Abra o Google Chrome no celular, insira o link do Reel e toque em Baixar.",
            },
            {
              num: "2",
              title: "Gravação em 1 toque",
              desc: "O arquivo MP4 é salvo diretamente na pasta Downloads do aparelho.",
            },
            {
              num: "3",
              title: "Pronto na Galeria",
              desc: "O vídeo aparece na hora na Galeria ou no Google Fotos para assistir offline.",
            },
          ],
          tip: "O arquivo MP4 H.264 é compatível nativamente com WhatsApp, CapCut e qualquer player.",
        },
        pc: {
          label: "Computador (Windows, Mac e Linux)",
          icon: Monitor,
          highlight: "Download em alta resolução pelo navegador",
          badge: "Chrome, Edge, Safari, Firefox",
          steps: [
            {
              num: "1",
              title: "Copie a URL no navegador",
              desc: "No Instagram ou Facebook web, copie o endereço do Reel na barra superior.",
            },
            {
              num: "2",
              title: "Cole com Ctrl+V / ⌘V",
              desc: "Cole o link no campo de busca acima e pressione Enter para resolver o fluxo.",
            },
            {
              num: "3",
              title: "Salve MP4 ou Capa JPG",
              desc: "Clique em Baixar Vídeo (MP4) ou Capa (JPG) para gravar direto no seu disco.",
            },
          ],
          tip: "Use o atalho Ctrl+V (Windows) ou ⌘V (Mac) para colar o endereço rapidamente.",
        },
      };

  const active = deviceData[device];
  const Icon = active.icon;

  return (
    <section className="py-18 sm:py-22 bg-black border-b border-[#1f1f23] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {isEn ? "Save Reels on any device" : "Como salvar Reels no seu aparelho"}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              {isEn
                ? "Select your platform to view the exact browser steps."
                : "Escolha seu sistema operacional para ver as instruções exatas."}
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1 rounded-xl bg-[#09090b] border border-[#27272a] gap-1 self-start max-w-full">
            {(["iphone", "android", "pc"] as const).map((key) => {
              const isSelected = device === key;
              const DIcon = deviceData[key].icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDevice(key)}
                  className={`min-h-[42px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-lime text-black font-semibold"
                      : "text-zinc-400 hover:text-white font-medium"
                  }`}
                >
                  <DIcon className="w-3.5 h-3.5" />
                  <span>{key === "iphone" ? "iPhone" : key === "android" ? "Android" : "PC / Mac"}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#27272a] bg-[#09090b] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#1f1f23] gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141417] border border-[#27272a] text-white flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{active.label}</h3>
                <p className="text-xs text-zinc-400">{active.highlight}</p>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#141417] text-zinc-200 border border-[#27272a] self-start sm:self-auto">
              {active.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1f1f23] my-6">
            {active.steps.map((st, idx) => (
              <div
                key={st.num}
                className={`py-4 md:py-2 space-y-2 ${
                  idx === 0 ? "md:pr-6" : idx === 1 ? "md:px-6" : "md:pl-6"
                }`}
              >
                <div className="text-xs font-mono font-semibold text-lime tabular-nums">
                  0{st.num}
                </div>
                <h4 className="text-sm font-semibold text-white">{st.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#1f1f23] text-xs text-zinc-300 leading-relaxed">
            <span className="font-semibold text-white">{isEn ? "Tip: " : "Dica: "}</span>
            {active.tip}
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 4. COMPARISON LEDGER (Clean Contrast-Verified Table)
// =========================================================================
export function ComparisonLedger({ lang = "pt" }: { lang?: Lang }) {
  const isEn = lang === "en";

  const comparisons = isEn
    ? [
        {
          feature: "Pop-ups & deceptive redirects",
          us: "None",
          them: "Forced ad tabs & fake buttons",
        },
        {
          feature: "Video watermark",
          us: "100% clean original stream",
          them: "Added logos or UI overlays",
        },
        {
          feature: "Output resolution",
          us: "Up to 1080p Full HD MP4",
          them: "Downscaled to 480p / 720p",
        },
        {
          feature: "Account login",
          us: "Not required",
          them: "Prompts for account sign-in",
        },
        {
          feature: "Software or APK install",
          us: "Runs in browser",
          them: "Requires risky extensions or APKs",
        },
      ]
    : [
        {
          feature: "Pop-ups e redirecionamentos",
          us: "Zero pop-ups enganosos",
          them: "Abas invasivas e botões falsos",
        },
        {
          feature: "Marca d'água no vídeo",
          us: "100% limpo e original",
          them: "Logotipos ou tarjas adicionadas",
        },
        {
          feature: "Resolução de saída",
          us: "Até 1080p Full HD MP4",
          them: "Comprimido para 480p / 720p",
        },
        {
          feature: "Exige cadastro ou senha",
          us: "Sem login ou cadastro",
          them: "Pedem e-mail ou login social",
        },
        {
          feature: "Instalar aplicativo ou APK",
          us: "Direto no navegador",
          them: "Exigem extensões ou APKs",
        },
      ];

  return (
    <section className="py-18 sm:py-22 bg-[#09090b] border-b border-[#1f1f23] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {isEn
              ? "BaixarReels vs. typical downloader sites"
              : "BaixarReels comparado a baixadores comuns"}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            {isEn
              ? "Direct CDN delivery without login prompts, watermarks, or forced compression."
              : "Entrega direta da CDN sem pedidos de senha, marcas d'água ou compressão."}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#27272a] bg-black">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#141417] border-b border-[#27272a] text-zinc-300 font-semibold">
                <th className="py-3.5 px-4 sm:px-6">{isEn ? "Criteria" : "Critério"}</th>
                <th className="py-3.5 px-4 sm:px-6 text-white">BaixarReels</th>
                <th className="py-3.5 px-4 sm:px-6 text-zinc-400">
                  {isEn ? "Typical Sites" : "Outros Baixadores"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f1f23]">
              {comparisons.map((item) => (
                <tr key={item.feature} className="hover:bg-[#09090b] transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-white">{item.feature}</td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-100">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-lime shrink-0" />
                      <span>{item.us}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-400">
                    <span className="inline-flex items-center gap-2">
                      <X className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>{item.them}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 5. OBJECTION-FIRST FAQ (All Categories Mounted in DOM + Visible Focus Ring)
// =========================================================================
export function InteractiveFAQ({ lang = "pt" }: { lang?: Lang }) {
  const isEn = lang === "en";
  const [activeCategory, setActiveCategory] = useState<
    "geral" | "instagram" | "facebook" | "seguranca"
  >("geral");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = isEn
    ? [
        { id: "geral" as const, label: "General" },
        { id: "instagram" as const, label: "Instagram" },
        { id: "facebook" as const, label: "Facebook" },
        { id: "seguranca" as const, label: "Privacy" },
      ]
    : [
        { id: "geral" as const, label: "Geral" },
        { id: "instagram" as const, label: "Instagram" },
        { id: "facebook" as const, label: "Facebook" },
        { id: "seguranca" as const, label: "Segurança" },
      ];

  const faqsByCategory = isEn
    ? {
        geral: [
          {
            question: "Is BaixarReels completely free to use?",
            answer:
              "Yes. BaixarReels is 100% free with no daily limits, no paid subscriptions, and no account registration.",
          },
          {
            question: "Do I need to install an app or browser extension?",
            answer:
              "No. Everything runs inside Safari, Chrome, Edge, or Firefox on iPhone, Android, Windows, and macOS.",
          },
          {
            question: "Do downloaded Reels have any watermark?",
            answer:
              "No. We deliver the clean MP4 stream published by the creator with zero added logos or watermarks.",
          },
        ],
        instagram: [
          {
            question: "How do I copy an Instagram Reel link?",
            answer:
              "Open the Reel in the Instagram app or browser, tap the Share icon, and select Copy Link.",
          },
          {
            question: "Are Instagram Reels downloaded with original audio?",
            answer:
              "Yes. The MP4 file preserves the original 48 kHz AAC stereo audio track synchronized with the video.",
          },
          {
            question: "How do I save Reels to my iPhone Camera Roll?",
            answer:
              "Paste the URL in Safari and download the MP4. Tap the Safari Downloads icon, open the file, tap Share, and select Save Video.",
          },
        ],
        facebook: [
          {
            question: "Which Facebook URL formats are supported?",
            answer:
              "We support facebook.com/reel/, mobile /share/r/ and /share/v/ links, /watch/?v= URLs, and short fb.watch links.",
          },
          {
            question: "Can I choose between HD and SD quality on Facebook?",
            answer:
              "Yes. Whenever Facebook serves an HD stream, both HD (720p/1080p) and SD options are displayed.",
          },
        ],
        seguranca: [
          {
            question: "Is BaixarReels safe? Do you log my downloads?",
            answer:
              "Yes, connections use TLS 1.3 HTTPS. We never ask for passwords, and recent history stays strictly in your browser's local storage.",
          },
          {
            question: "Can I download Reels from private accounts?",
            answer:
              "No. Respecting user privacy and Meta security policies, only public Reels are accessible.",
          },
        ],
      }
    : {
        geral: [
          {
            question: "O BaixarReels é gratuito?",
            answer:
              "Sim. O BaixarReels é 100% gratuito, sem planos pagos, sem limite diário e sem necessidade de cadastro.",
          },
          {
            question: "Preciso instalar algum aplicativo no celular ou PC?",
            answer:
              "Não. A ferramenta funciona direto no navegador (Safari, Chrome, Firefox ou Edge) sem precisar instalar aplicativos nem extensões.",
          },
          {
            question: "O vídeo baixado vem com marca d'água?",
            answer:
              "Não. O arquivo MP4 entregue é 100% limpo, exatamente na qualidade original publicada pelo autor, sem logotipos ou carimbos.",
          },
        ],
        instagram: [
          {
            question: "Como copiar o link do Reel no Instagram?",
            answer:
              "No aplicativo do Instagram, abra o Reel desejado, clique no botão Compartilhar (seta ou aviãozinho) e toque em 'Copiar link'.",
          },
          {
            question: "O áudio do Reel vem junto com o vídeo?",
            answer:
              "Sim. O arquivo MP4 preserva a faixa sonora estéreo AAC 48 kHz original com som sincronizado ao vídeo.",
          },
          {
            question: "Como salvar Reels do Instagram no rolo da câmera do iPhone?",
            answer:
              "Abra o Safari, cole o link no BaixarReels e faça o download. Abra o vídeo nos downloads do Safari, toque em Compartilhar e selecione 'Salvar Vídeo'.",
          },
        ],
        facebook: [
          {
            question: "Quais links do Facebook são aceitos?",
            answer:
              "Suportamos links facebook.com/reel/, links do aplicativo móvel facebook.com/share/r/, facebook.com/watch/?v= e links curtos oficiais fb.watch.",
          },
          {
            question: "Posso escolher entre qualidade HD e SD no Facebook?",
            answer:
              "Sim. Sempre que o Facebook disponibilizar a versão em Alta Resolução (HD), oferecemos ambas as opções (HD e SD) para download direto.",
          },
        ],
        seguranca: [
          {
            question: "É seguro usar o BaixarReels? Vocês guardam meus dados?",
            answer:
              "Sim, é 100% seguro. Toda a conexão é criptografada por HTTPS. Não coletamos senhas, não exigimos cadastro e não armazenamos vídeos em nossos servidores.",
          },
          {
            question: "Dá para baixar vídeos de perfis privados?",
            answer:
              "Não. Por respeito à privacidade dos usuários da Meta, conteúdos de perfis fechados ou com restrição não são acessados.",
          },
        ],
      };

  return (
    <section id="faq" className="py-18 sm:py-22 bg-black heavy-section-deferred">
      <FAQStructuredData
        items={Object.values(faqsByCategory).flat()}
        inLanguage={isEn ? "en" : "pt-BR"}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            {isEn ? "Frequently asked questions" : "Perguntas frequentes"}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            {isEn
              ? "Direct answers about formats, audio preservation, and privacy."
              : "Respostas diretas sobre formatos, áudio e segurança."}
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenIndex(0);
                  }}
                  className={`min-h-[42px] sm:min-h-[38px] px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#141417] border border-lime/40 text-white font-semibold"
                      : "border border-transparent text-zinc-400 hover:text-white font-medium"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* All categories & answers stay mounted in DOM so FAQPage JSON-LD matches rendered HTML */}
        {categories.map((cat) => {
          const isCatActive = activeCategory === cat.id;
          const catFaqs = faqsByCategory[cat.id];
          return (
            <div
              key={cat.id}
              className={`divide-y divide-[#1f1f23] border-y border-[#1f1f23] max-w-3xl mx-auto ${
                isCatActive ? "block" : "hidden"
              }`}
            >
              {catFaqs.map((faq, idx) => {
                const isOpen = isCatActive && openIndex === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className={`w-full min-h-[48px] text-left flex items-center justify-between gap-4 py-2 text-sm sm:text-base font-medium transition-colors rounded-md cursor-pointer ${
                        isOpen ? "text-white" : "text-zinc-300 hover:text-white"
                      }`}
                      aria-expanded={isOpen}
                    >
                      <span className="leading-snug">{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 shrink-0 ${
                          isOpen ? "rotate-180 text-lime" : "text-zinc-400"
                        }`}
                      />
                    </button>
                    <div
                      className={`pt-3 pb-1 text-zinc-400 text-xs sm:text-sm leading-relaxed ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
