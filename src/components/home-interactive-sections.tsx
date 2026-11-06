"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Monitor,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Terminal,
  Layers,
  Copy,
  Download,
  Share2,
  Film,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons";
import { FAQStructuredData } from "@/components/structured-data";

// ==========================================
// 1. WORKFLOW PIPELINE (Horizontal Stream + Live Inspector)
// ==========================================
export function WorkflowPipeline() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "01",
      title: "Captura da URL",
      tag: "ORIGEM",
      desc: "Você copia o link público diretamente do aplicativo do Instagram ou Facebook (ex: instagram.com/reel/... ou fb.watch/...).",
      terminalTitle: "probe --target=url",
      terminalOutput: [
        "> URL detectada: instagram.com/reel/C8xk92...",
        "> Protocolo: HTTPS/2 TLS 1.3 seguro",
        "> Visibilidade do perfil: Pública (validado)",
        "> Status: Pronto para resolução de fluxo",
      ],
    },
    {
      id: "02",
      title: "Extração do Fluxo MP4",
      tag: "PROCESSAMENTO",
      desc: "Nossos servidores analisam o container do vídeo e localizam a faixa de máxima resolução (1080p/720p) e o áudio AAC sincronizado.",
      terminalTitle: "extract --stream=highest_bitrate",
      terminalOutput: [
        "> Container de mídia: MP4 / H.264 (AVC)",
        "> Resolução nativa: 1080 x 1920 (Full HD vertical 9:16)",
        "> Faixa de áudio: AAC Stereo 48kHz (320kbps)",
        "> Marca d'água: Nenhuma (fluxo original limpo)",
      ],
    },
    {
      id: "03",
      title: "Download Direto",
      tag: "ENTREGA",
      desc: "O arquivo é transferido diretamente para a memória do seu smartphone ou PC, sem passar por intermediários nem exibir anúncios invasivos.",
      terminalTitle: "handoff --client=direct_download",
      terminalOutput: [
        "> Rota CDN: Servidor mais próximo selecionado",
        "> Velocidade de transferência: ~35 MB/s",
        "> Destino: Salvar em Fotos / Pasta Downloads",
        "> Concluído em 1.4s · 0 bytes retidos no servidor",
      ],
    },
  ];

  return (
    <section className="py-20 bg-black border-b border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#141414] text-[#a7f432] border border-[#27272a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432] animate-pulse" />
              <span>Engenharia de Processamento</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Como funciona o pipeline do BaixarReels
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Entenda exatamente o que acontece nos bastidores quando você cola um link. Sem truques, sem compressão destrutiva e sem malware.
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-500">
            Tempo médio de resposta: <span className="text-[#a7f432] font-semibold">1.2s</span>
          </div>
        </div>

        {/* Pipeline Layout: Interactive Tabs Left + Terminal Inspector Right */}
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
                  className={`w-full text-left p-5 rounded-2xl border transition-all relative overflow-hidden flex items-start gap-4 ${
                    isSelected
                      ? "bg-[#0c0c0c] border-[#a7f432]/60 shadow-[0_0_30px_rgba(167,244,50,0.08)]"
                      : "bg-[#0c0c0c]/50 border-[#1f1f1f] hover:border-[#27272a] hover:bg-[#0c0c0c]"
                  }`}
                >
                  {/* Left glowing bar indicator */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#a7f432]" />
                  )}

                  <div
                    className={`w-10 h-10 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 border transition-all ${
                      isSelected
                        ? "bg-[#a7f432] text-black border-[#a7f432]"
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
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#a7f432]/10 text-[#a7f432] border border-[#a7f432]/30">
                            ATIVO
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {step.tag}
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
            {/* Window Chrome Header */}
            <div className="h-10 px-4 bg-[#141414] border-b border-[#1f1f1f] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27272a]" />
              </div>
              <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#a7f432]" />
                <span>telemetry.inspector</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Terminal Body */}
            <div className="p-5 flex-1 flex flex-col justify-between font-mono text-xs space-y-4">
              <div className="space-y-2">
                <div className="text-zinc-500 text-[11px]">
                  $ {steps[activeStep].terminalTitle}
                </div>
                <div className="space-y-1.5 pt-2">
                  {steps[activeStep].terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith(">")
                          ? line.includes("1080") || line.includes("Pública") || line.includes("Concluído")
                            ? "text-[#a7f432]"
                            : "text-zinc-300"
                          : "text-zinc-500"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status pill at bottom */}
              <div className="pt-4 border-t border-[#1f1f1f] flex items-center justify-between text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#a7f432] animate-ping" />
                  <span>Pipeline operacional</span>
                </div>
                <span className="text-zinc-500">Etapa {activeStep + 1} de 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 2. ASYMMETRIC PLATFORM DECK (Instagram vs Facebook)
// ==========================================
export function PlatformShowcase() {
  return (
    <section className="py-20 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#141414] text-[#a7f432] border border-[#27272a] mb-2">
            Plataformas Nativas
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Compatibilidade total com Instagram e Facebook
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
            Sistemas otimizados separadamente para cada protocolo de CDN da Meta.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Instagram Bento Card (7 cols - Featured) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#a7f432]/40 transition-all shadow-lg">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#141414] text-zinc-300 border border-[#27272a]">
                  9:16 Vertical · Full HD 1080p
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#a7f432] transition-colors">
                  Instagram Reels &amp; Vídeos
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  Extração precisa de publicações públicas do Instagram. Preserva o áudio original integrado, taxa de 60 quadros por segundo e resolução máxima original sem compressão de tela.
                </p>
              </div>

              {/* Supported URLs Matrix */}
              <div className="pt-2 space-y-1.5 font-mono text-xs">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider">
                  URLs Suportadas:
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/reel/
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/reels/
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    instagram.com/p/
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex items-center justify-between relative z-10">
              <span className="text-xs text-zinc-400">
                Sem marca d&apos;água · Com áudio estéreo
              </span>
              <Link
                href="/instagram"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#a7f432] text-black text-xs font-bold font-mono hover:bg-[#bbf758] transition-colors"
              >
                <span>Baixar Reels Instagram</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Facebook Bento Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#a7f432]/40 transition-all shadow-lg">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#141414] text-zinc-300 border border-[#27272a]">
                  HD &amp; SD Options
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#a7f432] transition-colors">
                  Facebook Reels &amp; Watch
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  Compatível com links do app móvel e links curtos. Permite selecionar entre resolução HD (Alta Resolução) e SD (Padrão leve).
                </p>
              </div>

              {/* Supported URLs Matrix */}
              <div className="pt-2 space-y-1.5 font-mono text-xs">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider">
                  URLs Suportadas:
                </div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    fb.watch/
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    facebook.com/share/r/
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#141414] text-zinc-300 border border-[#27272a]">
                    facebook.com/reel/
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex items-center justify-between relative z-10">
              <span className="text-xs text-zinc-400">
                Qualidade original HD
              </span>
              <Link
                href="/facebook"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141414] border border-[#27272a] text-zinc-200 hover:text-[#a7f432] hover:border-[#a7f432]/40 text-xs font-mono font-medium transition-colors"
              >
                <span>Acessar Facebook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 3. INTERACTIVE DEVICE SWITCHER (iPhone vs Android vs PC)
// ==========================================
export function DeviceSwitcher() {
  const [device, setDevice] = useState<"iphone" | "android" | "pc">("iphone");

  const deviceData = {
    iphone: {
      label: "iPhone (iOS)",
      icon: Smartphone,
      highlight: "Salvar no rolo da câmera (Fotos) com o Safari",
      badge: "iOS 14+",
      steps: [
        {
          num: "1",
          title: "Abra o Safari e cole o link",
          desc: "No Safari, cole a URL copiada do Instagram ou Facebook e clique em 'Baixar'.",
        },
        {
          num: "2",
          title: "Confirme o download do arquivo",
          desc: "Quando o Safari abrir o diálogo 'Deseja baixar?', toque no botão azul 'Baixar'.",
        },
        {
          num: "3",
          title: "Mover para o app Fotos",
          desc: "Toque na seta de downloads no canto do Safari, abra o vídeo, toque em Compartilhar e selecione 'Salvar Vídeo'. Pronto!",
        },
      ],
      tip: "Dica Pro: Não utilize navegadores embutidos de outros apps; use o Safari nativo da Apple para que a opção 'Salvar Vídeo' fique visível imediatamente.",
    },
    android: {
      label: "Android (Samsung, Xiaomi, etc.)",
      icon: Smartphone,
      highlight: "Download direto na pasta Downloads do Chrome",
      badge: "Android 8+",
      steps: [
        {
          num: "1",
          title: "Cole a URL no Google Chrome",
          desc: "Abra o Chrome no celular, cole a URL copiada do Reels e toque no botão 'Baixar'.",
        },
        {
          num: "2",
          title: "Download automático em 1 toque",
          desc: "O arquivo MP4 é transferido e gravado diretamente na pasta Downloads do aparelho.",
        },
        {
          num: "3",
          title: "Acesso offline imediato",
          desc: "O vídeo aparecerá imediatamente na Galeria ou no app Google Fotos, pronto para ser enviado pelo WhatsApp.",
        },
      ],
      tip: "Dica Pro: O vídeo baixado é salvo no formato MP4 padrão, 100% compatível com reprodutores de mídia e editores como CapCut e InShot.",
    },
    pc: {
      label: "Computador (PC / Mac)",
      icon: Monitor,
      highlight: "Download em velocidade máxima no navegador",
      badge: "Chrome, Edge, Safari, Firefox",
      steps: [
        {
          num: "1",
          title: "Copie a URL da barra do navegador",
          desc: "Acesse o Instagram ou Facebook web no PC, copie o endereço completo do Reel.",
        },
        {
          num: "2",
          title: "Processe no BaixarReels",
          desc: "Cole a URL no campo de busca e clique em 'Baixar'. Nosso sistema extrai a mídia limpa.",
        },
        {
          num: "3",
          title: "Salvar no disco rígido",
          desc: "Clique no botão de download para salvar o MP4 em 1080p Full HD diretamente na sua pasta de arquivos.",
        },
      ],
      tip: "Dica Pro: Pressione CTRL + V (Windows) ou CMD + V (Mac) para colar a URL instantaneamente e tecle Enter para processar.",
    },
  };

  const active = deviceData[device];
  const Icon = active.icon;

  return (
    <section className="py-20 bg-black border-b border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#141414] text-[#a7f432] border border-[#27272a]">
            Instruções por Sistema
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Como salvar Reels no seu dispositivo
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Selecione o seu aparelho abaixo para ver o passo a passo adaptado.
          </p>

          {/* Tactile Device Switcher Pills */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] gap-1.5 mt-2">
            {(["iphone", "android", "pc"] as const).map((key) => {
              const isSelected = device === key;
              const DIcon = deviceData[key].icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDevice(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    isSelected
                      ? "bg-[#a7f432] text-black font-bold shadow-sm"
                      : "text-zinc-400 hover:text-white hover:bg-[#141414]"
                  }`}
                >
                  <DIcon className="w-3.5 h-3.5" />
                  <span>{key === "iphone" ? "iPhone" : key === "android" ? "Android" : "PC / Mac"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Device Card Deck */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Top Info Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#1f1f1f] gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{active.label}</h3>
                <p className="text-xs text-zinc-400">{active.highlight}</p>
              </div>
            </div>
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#141414] text-[#a7f432] border border-[#a7f432]/30 self-start sm:self-auto">
              {active.badge}
            </span>
          </div>

          {/* 3 Interactive Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            {active.steps.map((st) => (
              <div
                key={st.num}
                className="p-5 rounded-2xl bg-[#141414] border border-[#1f1f1f] hover:border-[#27272a] space-y-2 transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-[#0c0c0c] border border-[#27272a] font-mono text-xs font-bold text-[#a7f432] flex items-center justify-center">
                  {st.num}
                </div>
                <h4 className="text-sm font-semibold text-white pt-1">{st.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Pro Tip Box */}
          <div className="p-4 rounded-xl bg-[#141414] border border-[#27272a] text-xs text-zinc-300 leading-relaxed flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-[#a7f432] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-mono">Orientação:</strong> {active.tip}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 4. COMPARISON LEDGER (BaixarReels vs Other Downloader Sites)
// ==========================================
export function ComparisonLedger() {
  const comparisons = [
    {
      feature: "Anúncios Invasivos & Pop-ups",
      us: "Zero anúncios intrusivos",
      them: "Pop-ups enganosos e abas abrindo",
      isUsGood: true,
    },
    {
      feature: "Marca d'Água no Vídeo",
      us: "100% Sem marca d'água",
      them: "Adicionam logotipos ou tarjas",
      isUsGood: true,
    },
    {
      feature: "Qualidade Original 1080p Full HD",
      us: "Preservada em MP4 original",
      them: "Comprimem para 480p/720p",
      isUsGood: true,
    },
    {
      feature: "Exigência de Cadastro ou Senha",
      us: "Nenhum cadastro ou login",
      them: "Pedem e-mail, cartão ou login",
      isUsGood: true,
    },
    {
      feature: "Limite Diário de Downloads",
      us: "Ilimitado e 100% Gratuito",
      them: "Bloqueiam após 3 a 5 downloads",
      isUsGood: true,
    },
    {
      feature: "Instalação de Aplicativos / APKs",
      us: "Funciona 100% no navegador",
      them: "Exigem baixar APKs arriscados",
      isUsGood: true,
    },
  ];

  return (
    <section className="py-20 bg-[#0c0c0c]/40 border-b border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#141414] text-[#a7f432] border border-[#27272a]">
            Auditoria Comparativa
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Por que o BaixarReels é diferente
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Veja a comparação objetiva entre a nossa ferramenta e os sites comuns de download.
          </p>
        </div>

        {/* Modern Ledger Table */}
        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c] shadow-xl">
          <div className="grid grid-cols-12 bg-[#141414] border-b border-[#1f1f1f] py-4 px-4 sm:px-6 font-mono text-xs text-zinc-300 font-semibold">
            <div className="col-span-6 sm:col-span-5">Critério de Avaliação</div>
            <div className="col-span-6 sm:col-span-4 text-[#a7f432] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#a7f432]" />
              <span>BaixarReels</span>
            </div>
            <div className="hidden sm:block sm:col-span-3 text-zinc-500">
              Outros Serviços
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
                  <Check className="w-4 h-4 text-[#a7f432] shrink-0" />
                  <span className="font-medium text-[#a7f432]">{item.us}</span>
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

// ==========================================
// 5. ENHANCED CATEGORIZED FAQ WITH ACCORDION
// ==========================================
export function InteractiveFAQ() {
  const [activeCategory, setActiveCategory] = useState<"geral" | "instagram" | "facebook" | "seguranca">("geral");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: "geral" as const, label: "Geral" },
    { id: "instagram" as const, label: "Instagram" },
    { id: "facebook" as const, label: "Facebook" },
    { id: "seguranca" as const, label: "Segurança & Privacidade" },
  ];

  const faqsByCategory = {
    geral: [
      {
        question: "O BaixarReels é gratuito?",
        answer: "Sim. O BaixarReels é 100% gratuito. Você não paga nada, não precisa assinar planos e não tem limite diário de downloads.",
      },
      {
        question: "Preciso instalar algum software ou aplicativo no aparelho?",
        answer: "Não. A ferramenta funciona diretamente no navegador web (Safari, Chrome, Firefox, Edge) no celular ou computador sem extensões ou APKs.",
      },
      {
        question: "Os vídeos baixados possuem marca d'água?",
        answer: "Não. Entregamos o arquivo MP4 original limpo, exatamente como publicado pelo autor original, sem marcas d'água ou logotipos.",
      },
    ],
    instagram: [
      {
        question: "Como copiar o link do Reel no Instagram?",
        answer: "No app do Instagram, abra o Reel desejado, clique no ícone de compartilhamento (seta ou aviãozinho) e toque em 'Copiar link'.",
      },
      {
        question: "O áudio do Reel vem junto com o vídeo?",
        answer: "Sim! O arquivo MP4 preserva a faixa sonora estéreo original de alta fidelidade com áudio sincronizado.",
      },
      {
        question: "Como salvar Reels do Instagram no rolo da câmera do iPhone?",
        answer: "Abra o Safari, cole o link no BaixarReels e faça o download. Abra o vídeo nos downloads do Safari, toque em Compartilhar e selecione 'Salvar Vídeo'.",
      },
    ],
    facebook: [
      {
        question: "Quais links do Facebook são suportados?",
        answer: "Suportamos links facebook.com/reel/, links do app mobile facebook.com/share/r/ e links curtos oficiais fb.watch.",
      },
      {
        question: "Posso escolher entre qualidade HD e SD no Facebook?",
        answer: "Sim. Sempre que o Facebook disponibilizar a versão em Alta Resolução (HD), nós a oferecemos para download direto.",
      },
    ],
    seguranca: [
      {
        question: "É seguro usar o BaixarReels? Vocês armazenam meus dados?",
        answer: "Sim, é 100% seguro. Toda a conexão é criptografada por SSL (HTTPS). Não coletamos senhas, não guardamos cookies de rastreamento e não armazenamos vídeos em nossos servidores.",
      },
      {
        question: "É possível baixar vídeos de contas privadas?",
        answer: "Não. Por respeito estrito à privacidade e às políticas de proteção dos usuários da Meta, conteúdos de perfis fechados ou com restrição não são acessados.",
      },
    ],
  };

  const currentFaqs = faqsByCategory[activeCategory];

  return (
    <section id="faq" className="py-20 bg-black border-t border-[#1f1f1f]">
      {/* Inject Structured Data for SEO */}
      <FAQStructuredData
        items={Object.values(faqsByCategory).flat()}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#141414] text-[#a7f432] border border-[#27272a]">
            Dúvidas Frequentes
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Perguntas Frequentes
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Respostas diretas sobre formatos, compatibilidade e privacidade.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setOpenIndex(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#141414] text-[#a7f432] border border-[#a7f432]/40 shadow-xs"
                    : "text-zinc-400 hover:text-zinc-200 border border-transparent hover:border-[#1f1f1f]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion Deck */}
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f] max-w-3xl mx-auto">
          {currentFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4.5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full text-left flex items-center justify-between gap-4 text-sm font-medium transition-colors focus-visible:outline-none ${
                    isOpen ? "text-[#a7f432]" : "text-zinc-200 hover:text-white"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 shrink-0 ${
                      isOpen ? "rotate-180 text-[#a7f432]" : "text-zinc-500"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-3 pb-1 text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

