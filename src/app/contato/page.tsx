"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Send, CheckCircle2, AlertCircle, HelpCircle, ShieldAlert } from "lucide-react";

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
    <div className="py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">Contato</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <Mail className="w-4 h-4" />
            <span>Fale com a Equipe</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Contato e Relato de Abuso
          </h1>
          <p className="text-slate-600 leading-relaxed">
            Dúvidas, sugestões técnicas ou notificações sobre conteúdo e direitos autorais? Envie sua mensagem pelo formulário abaixo.
          </p>
        </header>

        {status === "success" ? (
          <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in fade-in duration-200">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-emerald-900">
              Mensagem enviada com sucesso!
            </h2>
            <p className="text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
              Agradecemos pelo seu contato. Nossa equipe analisará sua solicitação e responderá o mais breve possível no e-mail informado.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="px-5 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 font-semibold text-xs hover:bg-emerald-100 transition-colors"
              >
                Enviar nova mensagem
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
            {status === "error" && feedbackMsg && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {/* Type selector */}
            <div>
              <label htmlFor="contact-type" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Motivo do Contato
              </label>
              <select
                id="contact-type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              >
                <option value="support">Dúvida ou Suporte Geral</option>
                <option value="bug">Relatar Erro / Vídeo que não baixa</option>
                <option value="dmca">Direitos Autorais / Denúncia de Conteúdo (DMCA)</option>
                <option value="feedback">Sugestão de Melhoria</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Seu E-mail para Retorno
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seuemail@exemplo.com"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
              <p className="text-xs text-slate-500 mt-1">
                Utilizado exclusivamente para responder à sua solicitação. Não enviamos spam.
              </p>
            </div>

            {/* URL if relevant */}
            <div>
              <label htmlFor="contact-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Link do Reel (Opcional)
              </label>
              <input
                id="contact-url"
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://www.instagram.com/reel/... ou https://www.facebook.com/reel/..."
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Detalhes da Mensagem <span className="text-red-500">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Descreva detalhadamente sua dúvida, o erro ocorrido ou a notificação legal de direitos autorais..."
                className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto px-8 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-75 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Send className="w-4 h-4" />
              <span>{status === "submitting" ? "Enviando..." : "Enviar Mensagem"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

