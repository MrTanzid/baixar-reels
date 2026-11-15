"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, Check, X } from "lucide-react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check consent after client-side hydration
    try {
      const consent = localStorage.getItem("bxr_cookie_consent");
      if (!consent) {
        // Small delay so user isn't immediately blinded upon initial paint
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage access restricted or private mode
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem("bxr_cookie_consent", "all");
    } catch {}
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem("bxr_cookie_consent", "essential");
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Consentimento de Cookies e Privacidade"
      role="dialog"
      aria-live="polite"
      className="fixed z-50 bottom-18 md:bottom-5 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-md bg-[#0e0e0e]/95 backdrop-blur-md border border-[#27272a] rounded-2xl p-4 sm:p-5 shadow-2xl text-xs text-zinc-300 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-[#18181b] border border-[#27272a] text-lime flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="w-4 h-4 stroke-2" />
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <span>Privacidade &amp; Cookies</span>
              <span className="text-[10px] text-lime bg-lime/10 border border-lime/20 px-1.5 py-0.2 rounded font-normal">
                LGPD
              </span>
            </h2>
            <button
              type="button"
              onClick={handleAcceptEssential}
              aria-label="Fechar aviso de cookies"
              className="text-zinc-500 hover:text-white p-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Utilizamos cookies essenciais para segurança e cookies de análise (Google Analytics) e publicidade (Google AdSense) para manter o serviço 100% gratuito. Saiba mais em nossa{" "}
            <Link
              href="/politica-de-cookies"
              className="text-lime hover:underline font-mono"
            >
              Política de Cookies
            </Link>{" "}
            e{" "}
            <Link
              href="/privacidade"
              className="text-lime hover:underline font-mono"
            >
              Privacidade
            </Link>
            .
          </p>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-lime text-black font-semibold text-xs hover:bg-[#bbf758] transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Aceitar Todos</span>
            </button>
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="px-3 py-1.5 rounded-xl bg-[#18181b] border border-[#27272a] text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-all cursor-pointer active:scale-95"
            >
              Apenas Essenciais
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
