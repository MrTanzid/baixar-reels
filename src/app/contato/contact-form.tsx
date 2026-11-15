"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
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
    <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
      {status === "success" ? (
        <div className="text-center py-8 space-y-3">
          <div className="w-12 h-12 rounded-full bg-lime/10 border border-lime/30 flex items-center justify-center mx-auto text-lime">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold font-mono text-white">Mensagem Enviada!</h2>
          <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            Recebemos seu contato com sucesso. Nossa equipe técnica responde em até 24 horas úteis.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 px-4 py-2 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] border border-[#27272a] text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status === "error" && feedbackMsg && (
            <div
              id="contact-form-error"
              role="alert"
              aria-live="polite"
              className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{feedbackMsg}</span>
            </div>
          )}

          {/* Type of Request */}
          <div>
            <label htmlFor="contact-type" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
              Motivo do Contato <span className="text-lime">*</span>
            </label>
            <select
              id="contact-type"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs focus:border-lime focus:ring-2 focus:ring-lime/20 outline-none transition-all font-mono"
            >
              <option value="support">Dúvida ou Suporte Técnico</option>
              <option value="bug">Relatar Erro em Link ou Falha de Download</option>
              <option value="dmca">Notificação de Direitos Autorais / DMCA</option>
              <option value="commercial">Parcerias e Imprensa</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
              Seu E-mail (opcional para resposta)
            </label>
            <input
              id="contact-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="seu.email@exemplo.com"
              className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-lime focus:ring-2 focus:ring-lime/20 outline-none transition-all font-mono"
            />
          </div>

          {/* Reel URL */}
          <div>
            <label htmlFor="contact-url" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
              Link do Reel com Problema (se aplicável)
            </label>
            <input
              id="contact-url"
              type="url"
              inputMode="url"
              autoComplete="url"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://www.instagram.com/reel/... ou facebook.com/reel/..."
              className="w-full h-11 px-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-lime focus:ring-2 focus:ring-lime/20 outline-none transition-all font-mono"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contact-message" className="block text-xs font-mono font-semibold text-zinc-300 mb-2">
              Mensagem <span className="text-lime">*</span>
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Descreva detalhadamente sua solicitação..."
              aria-invalid={status === "error" ? "true" : undefined}
              aria-describedby={status === "error" && feedbackMsg ? "contact-form-error" : undefined}
              className="w-full p-3.5 rounded-xl border border-[#27272a] bg-black text-zinc-100 text-xs placeholder:text-zinc-500 focus:border-lime focus:ring-2 focus:ring-lime/20 outline-none transition-all resize-y font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="px-6 h-11 rounded-xl bg-lime hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs tracking-tight transition-all flex items-center justify-center gap-2 disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-lime shadow-[0_0_20px_rgba(167,244,50,0.2)] cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{status === "submitting" ? "Enviando..." : "Enviar Mensagem"}</span>
          </button>
        </form>
      )}
    </div>
  );
}

