"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    type: "support",
    email: "",
    url: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message.trim()) {
      setStatus("error");
      setFeedbackMsg("Por favor, preencha a mensagem detalhando sua solicitação.");
      return;
    }

    setStatus("submitting");
    setFeedbackMsg(null);

    try {
      const endpoint = formData.type === "dmca" ? "/api/v1/report" : "/api/v1/feedback";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ type: "support", email: "", url: "", message: "" });
      } else {
        setStatus("error");
        setFeedbackMsg(data.error?.message || "Não foi possível enviar a mensagem no momento.");
      }
    } catch {
      setStatus("error");
      setFeedbackMsg("Erro de conexão. Tente novamente em instantes.");
    }
  };

  return (
    <div className="py-12 bg-black min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Contato</span>
        </nav>

        <header className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <Mail className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Suporte e Relatórios</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Contato e Relato de Abuso
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Dúvidas operacionais, relatos de problemas ou notificações formais de direitos autorais.
          </p>
        </header>

        {status === "success" ? (
          <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] text-center space-y-4 animate-in fade-in duration-150">
            <div className="w-12 h-12 rounded-full bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-base font-semibold font-mono text-white">
              Mensagem enviada com sucesso
            </h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Recebemos sua comunicação. Responderemos no endereço de e-mail informado caso necessário.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="px-5 py-2 rounded-xl bg-[#141414] border border-[#27272a] text-zinc-200 font-mono font-medium text-xs hover:border-[#a7f432]/40 hover:text-[#a7f432] transition-colors"
              >
                Enviar outra mensagem
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-5 shadow-xl">
            {status === "error" && feedbackMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2.5 font-mono"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {/* Type */}
            <div>
              <label htmlFor="contact-type" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
                Motivo
              </label>
              <select
                id="contact-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs focus:border-[#a7f432] focus:ring-2 focus:ring-[#a7f432]/20 outline-none transition-all font-mono"
              >
                <option value="support" className="bg-black text-zinc-100">Dúvida ou Suporte</option>
                <option value="bug" className="bg-black text-zinc-100">Relato de Erro / Link não baixa</option>
                <option value="dmca" className="bg-black text-zinc-100">Direitos Autorais / Notificação DMCA</option>
                <option value="feedback" className="bg-black text-zinc-100">Sugestão de Melhoria</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
                Seu E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seuemail@exemplo.com"
                className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-[#a7f432] focus:ring-2 focus:ring-[#a7f432]/20 outline-none transition-all font-mono"
              />
            </div>

            {/* URL */}
            <div>
              <label htmlFor="contact-url" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
                Link do Reel (se aplicável)
              </label>
              <input
                id="contact-url"
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://www.instagram.com/reel/... ou facebook.com/reel/..."
                className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-[#a7f432] focus:ring-2 focus:ring-[#a7f432]/20 outline-none transition-all font-mono"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
                Mensagem <span className="text-[#a7f432]">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Descreva detalhadamente sua solicitação..."
                className="w-full p-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-[#a7f432] focus:ring-2 focus:ring-[#a7f432]/20 outline-none transition-all resize-y font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-6 h-11 rounded-xl bg-[#a7f432] hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs tracking-tight transition-all flex items-center justify-center gap-2 disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-[#a7f432] shadow-[0_0_20px_rgba(167,244,50,0.2)] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{status === "submitting" ? "Enviando..." : "Enviar Mensagem"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
