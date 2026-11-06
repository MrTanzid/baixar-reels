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
    <div className="py-10 bg-zinc-950">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-zinc-500 mb-6">
          <Link href="/" className="hover:text-zinc-300 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Contato</span>
        </nav>

        <header className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-900 text-zinc-300 border border-zinc-800 mb-3">
            <Mail className="w-3.5 h-3.5 opacity-70" />
            <span>Suporte e Relatórios</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mb-2">
            Contato e Relato de Abuso
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Dúvidas operacionais, relatos de problemas ou notificações formais de direitos autorais.
          </p>
        </header>

        {status === "success" ? (
          <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center space-y-3 animate-in fade-in duration-150">
            <div className="w-10 h-10 rounded-full bg-zinc-800 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-semibold text-zinc-100">
              Mensagem enviada com sucesso
            </h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Recebemos sua comunicação. Responderemos no endereço de e-mail informado caso necessário.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="px-4 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-200 font-medium text-xs hover:bg-zinc-700 transition-colors"
              >
                Enviar outra mensagem
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            {status === "error" && feedbackMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {/* Type */}
            <div>
              <label htmlFor="contact-type" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Motivo
              </label>
              <select
                id="contact-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-100 text-xs focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 outline-none transition-all"
              >
                <option value="support" className="bg-zinc-950 text-zinc-100">Dúvida ou Suporte</option>
                <option value="bug" className="bg-zinc-950 text-zinc-100">Relato de Erro / Link não baixa</option>
                <option value="dmca" className="bg-zinc-950 text-zinc-100">Direitos Autorais / Notificação DMCA</option>
                <option value="feedback" className="bg-zinc-950 text-zinc-100">Sugestão de Melhoria</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Seu E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seuemail@exemplo.com"
                className="w-full h-10 px-3 rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 outline-none transition-all"
              />
            </div>

            {/* URL */}
            <div>
              <label htmlFor="contact-url" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Link do Reel (se aplicável)
              </label>
              <input
                id="contact-url"
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://www.instagram.com/reel/... ou facebook.com/reel/..."
                className="w-full h-10 px-3 rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 outline-none transition-all"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Mensagem <span className="text-red-400">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Descreva detalhadamente sua solicitação..."
                className="w-full p-3 rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 outline-none transition-all resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="px-5 h-10 rounded-lg bg-white hover:bg-zinc-200 active:bg-zinc-300 text-zinc-950 font-medium text-xs transition-colors flex items-center justify-center gap-1.5 disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-zinc-400"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{status === "submitting" ? "Enviando..." : "Enviar Mensagem"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
