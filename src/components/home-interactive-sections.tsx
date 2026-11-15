"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Smartphone,
  Monitor,
  Check,
  X,
  ArrowRight,
  Terminal,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { FAQStructuredData, HowToStructuredData } from "@/components/structured-data";

// =========================================================================
// 1. WORKFLOW PIPELINE (Benefit-First 3-Step Stream + Live Telemetry)
// =========================================================================
export function WorkflowPipeline() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "01",
      title: "Copie o link do Reel",
      pill: "Etapa 1",
      desc: "Abra o Instagram ou Facebook, toque em Compartilhar e clique em Copiar Link.",
      outputTitle: "probe --target=url",
      outputLines: [
        "> Link recebido: instagram.com/reel/C8xk...",
        "> Conexão criptografada: HTTPS TLS 1.3",
        "> Perfil público verificado com sucesso",
        "> Fluxo pronto para extração imediata",
      ],
    },
    {
      id: "02",
      title: "Cole na caixa de busca",
      pill: "Etapa 2",
      desc: "O BaixarReels detecta a rede social automaticamente e localiza o arquivo em alta resolução.",
      outputTitle: "extract --quality=max",
      outputLines: [
        "> Resolução detectada: 1080 x 1920 Full HD",
        "> Formato de saída: MP4 H.264",
        "> Áudio estéreo AAC sincronizado",
        "> Sem nenhuma marca d'água adicionada",
      ],
    },
    {
      id: "03",
      title: "Baixe o vídeo em MP4",
      pill: "Etapa 3",
      desc: "Clique no botão e salve o arquivo original direto na galeria de fotos ou na pasta de downloads.",
      outputTitle: "download --direct=true",
      outputLines: [
        "> Rota CDN direta em alta velocidade",
        "> Arquivo transferido em ~1.2 segundo",
        "> Salvo na memória local do seu aparelho",
        "> Zero dados retidos no servidor",
      ],
    },
  ];

  return (
    <section className="py-20 bg-black border-b border-[#1f1f1f] heavy-section-deferred">
      <HowToStructuredData
        title="Como Baixar Reels do Instagram e Facebook Online"
        description="Guia passo a passo de como salvar vídeos Reels em MP4 1080p sem marca d'água no celular ou PC."
        totalTime="PT1M"
        steps={[
          {
            name: "Copie o link do Reel",
            text: "Abra o Instagram ou Facebook, toque em Compartilhar e clique em Copiar Link.",
            url: "https://www.baixarreels.bond",
          },
          {
            name: "Cole na caixa de busca",
            text: "Acesse o BaixarReels e cole a URL do Reel no campo de pesquisa para detecção automática e localização do stream em alta resolução.",
            url: "https://www.baixarreels.bond",
          },
          {
            name: "Baixe o vídeo em MP4",
            text: "Clique no botão de download para salvar o arquivo original 1080p Full HD com áudio sincronizado direto na memória do seu aparelho.",
            url: "https://www.baixarreels.bond",
          },
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header: Specific headline, punchy, benefit-first */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>Simples e Rápido</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Baixe qualquer Reel em 3 passos simples.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
              Você não precisa baixar aplicativos nem criar conta. Cole o link e receba o vídeo limpo.
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-400">
            Tempo médio: <span className="text-lime font-semibold">1.2 segundo</span>
          </div>
        </div>

        {/* 2-Column Split: Step Selectors (Left) + Interactive Telemetry Inspector (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Step Selectors (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all relative overflow-hidden flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                    isSelected
                      ? "bg-[#0c0c0c] border-lime/60 shadow-[0_0_30px_rgba(167,244,50,0.08)]"
                      : "bg-[#0c0c0c]/50 border-[#1f1f1f] hover:border-[#27272a] hover:bg-[#0c0c0c]"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="stepHighlight"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-lime"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  <div
                    className={`w-11 h-11 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 border transition-all ${
                      isSelected
                        ? "bg-lime text-black border-lime"
                        : "bg-[#141414] text-zinc-400 border-[#27272a]"
                    }`}
                  >
                    {step.id}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-semibold text-white flex items-center gap-2">
                        <span>{step.title}</span>
                        {isSelected && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-lime/10 text-lime border border-lime/30">
                            ATIVO
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {step.pill}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Inspector Console (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] flex flex-col overflow-hidden shadow-2xl relative">
            {/* Console Header */}
            <div className="h-10 px-4 bg-[#141414] border-b border-[#1f1f1f] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
              </div>
              <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-lime" />
                <span>teste.verificacao</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Console Body with animated step readout */}
            <div className="p-5 flex-1 flex flex-col justify-between font-mono text-xs space-y-4">
              <div className="space-y-2">
                <div className="text-zinc-500 text-[11px]">
                  $ {steps[activeStep].outputTitle}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-1.5 pt-2"
                  >
                    {steps[activeStep].outputLines.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.includes("1080") ||
                          line.includes("sucesso") ||
                          line.includes("Zero dados") ||
                          line.includes("Sem nenhuma")
                            ? "text-lime"
                            : "text-zinc-300"
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Status pill at bottom */}
              <div className="pt-4 border-t border-[#1f1f1f] flex items-center justify-between text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-lime animate-ping" />
                  <span>Pronto para download</span>
                </div>
                <span className="text-zinc-500 font-mono">Passo {activeStep + 1} de 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 2. ASYMMETRIC BENTO PLATFORM SPOTLIGHT (Instagram vs Facebook)
// =========================================================================
export function PlatformShowcase() {
  return (
    <section className="py-20 bg-[#0c0c0c]/40 border-b border-[#1f1f1f] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a] mb-2">
            Compatibilidade
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Suporte nativo para Instagram e Facebook.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-1 max-w-xl">
            Vídeos verticais em 1080p e links de celular processados na hora.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Instagram Bento Card (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-lime/40 transition-all shadow-lg">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#141414] text-zinc-300 border border-[#27272a]">
                  Formato Vertical 9:16 · 1080p
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-lime transition-colors">
                  Reels do Instagram &bull; Instagram Reel Downloader
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  Baixe qualquer Reel público em MP4 com áudio original sincronizado. Save Instagram Reels in 1080p Full HD without watermarks, direct from official CDNs.
                </p>
              </div>

              {/* Supported URLs */}
              <div className="space-y-1.5 font-mono text-xs">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider">
                  Tipos de link suportados:
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/reel/
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/reels/
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/p/
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-zinc-400 font-mono">
                Sem marca d&apos;água · Áudio estéreo
              </span>
              <Link
                href="/instagram"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs transition-all shadow-[0_0_20px_rgba(167,244,50,0.2)]"
              >
                <span>Baixar Reels do Instagram</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Facebook Bento Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-lime/40 transition-all shadow-lg">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#141414] text-zinc-300 border border-[#27272a]">
                  Opções HD e SD
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-lime transition-colors">
                  Reels do Facebook &bull; Facebook Reel Downloader
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  Baixe Reels e vídeos compartilhados do Facebook. Download Facebook Reels and fb.watch clips online in high definition MP4 with original sound.
                </p>
              </div>

              {/* Supported URLs */}
              <div className="space-y-1.5 font-mono text-xs">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider">
                  Tipos de link suportados:
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    fb.watch/
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    facebook.com/share/r/
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#141414] text-zinc-300 border border-[#27272a]">
                    facebook.com/reel/
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-zinc-400 font-mono">
                Qualidade original HD
              </span>
              <Link
                href="/facebook"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#141414] border border-[#27272a] hover:border-lime/40 text-zinc-200 hover:text-lime active:scale-[0.98] text-xs font-mono font-medium transition-all"
              >
                <span>Baixar Vídeos do Facebook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 3. TACTILE DEVICE SWITCHER (Apple-Smooth Spring Animation)
// =========================================================================
export function DeviceSwitcher() {
  const [device, setDevice] = useState<"iphone" | "android" | "pc">("iphone");

  const deviceData = {
    iphone: {
      label: "iPhone (iOS)",
      icon: Smartphone,
      highlight: "Salvar no rolo da câmera pelo Safari",
      badge: "iOS 14+",
      steps: [
        {
          num: "1",
          title: "Cole a URL no Safari",
          desc: "Abra o navegador Safari no iPhone, cole o link copiado e toque em Baixar.",
        },
        {
          num: "2",
          title: "Confirme o arquivo",
          desc: "Quando o Safari abrir a confirmação, toque em Baixar para transferir o MP4.",
        },
        {
          num: "3",
          title: "Mover para o app Fotos",
          desc: "Toque na seta de downloads do Safari, abra o vídeo, toque em Compartilhar e selecione Salvar Vídeo.",
        },
      ],
      tip: "Dica: Use sempre o Safari oficial da Apple para que o botão Salvar Vídeo apareça na lista de compartilhamento.",
    },
    android: {
      label: "Android (Samsung, Xiaomi, Motorola)",
      icon: Smartphone,
      highlight: "Download direto na pasta Downloads",
      badge: "Android 8+",
      steps: [
        {
          num: "1",
          title: "Cole a URL no Chrome",
          desc: "Abra o Google Chrome no celular, insira o link do Reel e toque no botão Baixar.",
        },
        {
          num: "2",
          title: "Download em 1 toque",
          desc: "O arquivo MP4 é gravado diretamente na pasta Downloads do seu smartphone.",
        },
        {
          num: "3",
          title: "Pronto na Galeria",
          desc: "O vídeo fica visível imediatamente na Galeria ou no Google Fotos para assistir sem internet.",
        },
      ],
      tip: "Dica: O vídeo já vem em formato MP4 padrão, compatível com WhatsApp, CapCut e qualquer player.",
    },
    pc: {
      label: "Computador (PC Windows e Mac)",
      icon: Monitor,
      highlight: "Download em alta resolução pelo navegador",
      badge: "Chrome, Edge, Firefox, Safari",
      steps: [
        {
          num: "1",
          title: "Copie a URL no navegador",
          desc: "No Instagram ou Facebook web, copie o endereço do Reel direto da barra do navegador.",
        },
        {
          num: "2",
          title: "Processe no BaixarReels",
          desc: "Cole a URL no campo de busca e tecle Enter para extrair o vídeo limpo.",
        },
        {
          num: "3",
          title: "Salve no seu disco",
          desc: "Clique em Baixar para gravar o arquivo em 1080p Full HD direto na sua pasta de arquivos.",
        },
      ],
      tip: "Dica: Use o atalho Ctrl+V (Windows) ou Cmd+V (Mac) para colar a URL na hora.",
    },
  };

  const active = deviceData[device];
  const Icon = active.icon;

  return (
    <section className="py-20 bg-black border-b border-[#1f1f1f] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
            Guia Rápido
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Como salvar Reels no seu aparelho.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Toque no seu sistema operacional abaixo para ver as instruções exatas.
          </p>

          {/* Tactile Device Switcher with motion spring layout */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] gap-1.5 mt-2">
            {(["iphone", "android", "pc"] as const).map((key) => {
              const isSelected = device === key;
              const DIcon = deviceData[key].icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDevice(key)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                    isSelected ? "text-black font-bold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="deviceTab"
                      className="absolute inset-0 bg-lime rounded-xl shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <DIcon className="w-3.5 h-3.5" />
                    <span>{key === "iphone" ? "iPhone" : key === "android" ? "Android" : "PC / Mac"}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Device Deck with Animated Transition */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#1f1f1f] gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] text-lime flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{active.label}</h3>
                <p className="text-xs text-zinc-400">{active.highlight}</p>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#141414] text-lime border border-lime/30 self-start sm:self-auto">
              {active.badge}
            </span>
          </div>

          {/* 3 Step Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={device}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8"
            >
              {active.steps.map((st) => (
                <div
                  key={st.num}
                  className="p-5 rounded-2xl bg-[#141414] border border-[#1f1f1f] hover:border-[#27272a] space-y-2 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#0c0c0c] border border-[#27272a] font-mono text-xs font-bold text-lime flex items-center justify-center">
                    {st.num}
                  </div>
                  <h4 className="text-sm font-semibold text-white pt-1">{st.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pro Tip Box */}
          <div className="p-4 rounded-xl bg-[#141414] border border-[#27272a] text-xs text-zinc-300 leading-relaxed flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-lime shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-mono">Orientação:</strong> {active.tip}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 4. OBJECTIVE COMPARISON LEDGER (Direct Proof Next to Claim)
// =========================================================================
export function ComparisonLedger() {
  const comparisons = [
    {
      feature: "Anúncios chatos e pop-ups",
      us: "Zero anúncios",
      them: "Pop-ups enganosos e abas abrindo",
    },
    {
      feature: "Marca d'água no vídeo",
      us: "100% Sem marca d'água",
      them: "Adicionam logotipos ou tarjas",
    },
    {
      feature: "Qualidade de imagem",
      us: "1080p Full HD real",
      them: "Comprimem para 480p",
    },
    {
      feature: "Exige cadastro ou senha",
      us: "100% Anônimo e sem login",
      them: "Pedem e-mail, cartão ou senha",
    },
    {
      feature: "Limite de downloads",
      us: "Ilimitado e grátis",
      them: "Bloqueiam após 3 a 5 vídeos",
    },
    {
      feature: "Instalar programas",
      us: "Funciona direto no navegador",
      them: "Pedem para baixar APKs arriscados",
    },
  ];

  return (
    <section className="py-20 bg-[#0c0c0c]/40 border-b border-[#1f1f1f] heavy-section-deferred">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
            Comparativo Direto
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            BaixarReels contra baixadores comuns.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Veja a diferença na prática entre um serviço limpo e sites cheios de vírus.
          </p>
        </div>

        {/* Ledger Table */}
        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] shadow-xl">
          <div className="grid grid-cols-12 bg-[#141414] border-b border-[#1f1f1f] py-4 px-4 sm:px-6 font-mono text-xs text-zinc-300 font-semibold">
            <div className="col-span-6 sm:col-span-5">O que você precisa</div>
            <div className="col-span-6 sm:col-span-4 text-lime flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lime" />
              <span>BaixarReels</span>
            </div>
            <div className="hidden sm:block sm:col-span-3 text-zinc-500">
              Outros Baixadores
            </div>
          </div>

          <div className="divide-y divide-[#1f1f1f] text-xs">
            {comparisons.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 py-3.5 px-4 sm:px-6 hover:bg-[#141414]/40 transition-colors items-center"
              >
                <div className="col-span-6 sm:col-span-5 text-white font-medium">
                  {item.feature}
                </div>
                <div className="col-span-6 sm:col-span-4 flex items-center gap-2 text-zinc-200">
                  <Check className="w-4 h-4 text-lime shrink-0" />
                  <span className="font-medium text-lime">{item.us}</span>
                </div>
                <div className="hidden sm:flex sm:col-span-3 items-center gap-2 text-zinc-500">
                  <X className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span>{item.them}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 5. OBJECTION-FIRST FAQ (Accordion with Category Switcher)
// =========================================================================
export function InteractiveFAQ() {
  const [activeCategory, setActiveCategory] = useState<"geral" | "instagram" | "facebook" | "seguranca">("geral");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: "geral" as const, label: "Geral" },
    { id: "instagram" as const, label: "Instagram" },
    { id: "facebook" as const, label: "Facebook" },
    { id: "seguranca" as const, label: "Segurança" },
  ];

  const faqsByCategory = {
    geral: [
      {
        question: "O BaixarReels é gratuito?",
        answer: "Sim. O BaixarReels é 100% gratuito. Você não paga nada, não precisa assinar planos e não tem limite diário de downloads.",
      },
      {
        question: "Preciso instalar algum aplicativo no celular ou PC?",
        answer: "Não. A ferramenta funciona direto no navegador (Safari, Chrome, Firefox, Edge) sem precisar instalar aplicativos nem extensões.",
      },
      {
        question: "O vídeo vem com marca d'água? (Does it have a watermark?)",
        answer: "Não. O arquivo MP4 entregue é 100% limpo, sem marcas d'água ou carimbos. Our downloader delivers clean 1080p Full HD video without watermarks or logos.",
      },
    ],
    instagram: [
      {
        question: "Como copiar o link do Reel no Instagram? (How to copy link?)",
        answer: "No aplicativo do Instagram, abra o Reel desejado, clique no botão Compartilhar (seta ou aviãozinho) e toque em 'Copiar link'. On Instagram, tap Share and choose Copy Link.",
      },
      {
        question: "O áudio do Reel vem junto com o vídeo?",
        answer: "Sim. O arquivo MP4 preserva a faixa sonora estéreo original com som sincronizado (original synchronized stereo audio).",
      },
      {
        question: "Como salvar Reels do Instagram no rolo da câmera do iPhone?",
        answer: "Abra o Safari, cole o link no BaixarReels e faça o download. Abra o vídeo nos downloads do Safari, toque em Compartilhar e selecione 'Salvar Vídeo' (Save Video).",
      },
    ],
    facebook: [
      {
        question: "Quais links do Facebook são aceitos? (Supported FB URLs)",
        answer: "Suportamos links facebook.com/reel/, links do aplicativo móvel facebook.com/share/r/ e links curtos oficiais fb.watch. All public Facebook video formats are supported.",
      },
      {
        question: "Posso escolher entre qualidade HD e SD no Facebook?",
        answer: "Sim. Sempre que o Facebook disponibilizar a versão em Alta Resolução (HD), nós a oferecemos para download direto.",
      },
    ],
    seguranca: [
      {
        question: "É seguro usar o BaixarReels? Vocês guardam meus dados?",
        answer: "Sim, é 100% seguro. Toda a conexão é criptografada por SSL. Não coletamos senhas, não guardamos cookies de rastreamento e não armazenamos vídeos em nossos servidores.",
      },
      {
        question: "Dá para baixar vídeos de perfis privados?",
        answer: "Não. Por respeito à privacidade dos usuários da Meta, conteúdos de perfis fechados ou com restrição não são acessados.",
      },
    ],
  };

  const currentFaqs = faqsByCategory[activeCategory];

  return (
    <section id="faq" className="py-20 bg-black border-t border-[#1f1f1f] heavy-section-deferred">
      {/* Schema.org FAQ structured data */}
      <FAQStructuredData
        items={Object.values(faqsByCategory).flat()}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-lime border border-[#27272a]">
            Tire Suas Dúvidas
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Perguntas frequentes.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Respostas diretas sobre formatos, áudio e segurança.
          </p>

          {/* Category Tabs with motion spring indicator */}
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
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                    isActive ? "text-lime font-semibold" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="faqCategory"
                      className="absolute inset-0 bg-[#141414] border border-lime/40 rounded-xl"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accordion Deck */}
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f] max-w-3xl mx-auto">
          {currentFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full text-left flex items-center justify-between gap-4 text-sm font-medium transition-colors focus-visible:outline-none cursor-pointer ${
                    isOpen ? "text-lime" : "text-zinc-200 hover:text-white"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 shrink-0 ${
                      isOpen ? "rotate-180 text-lime" : "text-zinc-500"
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pb-1 text-zinc-400 text-xs sm:text-sm leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
