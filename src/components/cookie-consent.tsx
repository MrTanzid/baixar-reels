"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, Check, X } from "lucide-react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function CookieConsent({ lang = "pt" }: { lang?: "pt" | "en" }) {
  const [visible, setVisible] = useState(false);
  const isEn = lang === "en";

  useEffect(() => {
    try {
      const consent = localStorage.getItem("bxr_cookie_consent");
      if (!consent) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage access restricted or private mode
    }
  }, []);

  const updateGtagConsent = (granted: boolean) => {
    try {
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        const state = granted ? "granted" : "denied";
        window.gtag("consent", "update", {
          ad_storage: state,
          ad_user_data: state,
          ad_personalization: state,
          analytics_storage: state,
        });
      }
    } catch {}
  };

  const handleAcceptAll = () => {
    try {
      localStorage.setItem("bxr_cookie_consent", "all");
    } catch {}
    updateGtagConsent(true);
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem("bxr_cookie_consent", "essential");
    } catch {}
    updateGtagConsent(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={isEn ? "Cookie and Privacy Consent" : "Consentimento de Cookies e Privacidade"}
      role="dialog"
      aria-live="polite"
      className="fixed z-50 bottom-20 md:bottom-5 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-md bg-[#0e0e0e] md:bg-[#0e0e0e]/95 md:backdrop-blur-md border border-[#27272a] rounded-2xl p-4 sm:p-5 shadow-2xl text-xs text-zinc-300 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-[#18181b] border border-[#27272a] text-lime flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="w-4 h-4 stroke-2" />
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <span>{isEn ? "Privacy & Cookies" : "Privacidade & Cookies"}</span>
              <span className="text-[10px] text-lime bg-lime/10 border border-lime/20 px-1.5 py-0.2 rounded font-normal">
                {isEn ? "GDPR / LGPD" : "LGPD"}
              </span>
            </h2>
            <button
              type="button"
              onClick={handleAcceptEssential}
              aria-label={isEn ? "Close cookie notice" : "Fechar aviso de cookies"}
              className="text-zinc-400 hover:text-white p-2 -mr-2 -mt-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[11px] text-zinc-400 leading-relaxed">
            {isEn ? (
              <>
                We use essential security cookies plus analytics (Google Analytics) and advertising (Google AdSense) cookies to keep the tool 100% free. Learn more in our{" "}
                <Link href="/politica-de-cookies" className="text-lime hover:underline font-mono">
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link href="/privacidade" className="text-lime hover:underline font-mono">
                  Privacy Policy
                </Link>
                .
              </>
            ) : (
              <>
                Utilizamos cookies essenciais para segurança e cookies de análise (Google Analytics) e publicidade (Google AdSense) para manter o serviço 100% gratuito. Saiba mais em nossa{" "}
                <Link href="/politica-de-cookies" className="text-lime hover:underline font-mono">
                  Política de Cookies
                </Link>{" "}
                e{" "}
                <Link href="/privacidade" className="text-lime hover:underline font-mono">
                  Privacidade
                </Link>
                .
              </>
            )}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-lime text-black font-semibold text-xs hover:bg-[#bbf758] transition-colors cursor-pointer active:scale-[0.97]"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isEn ? "Accept All" : "Aceitar Todos"}</span>
            </button>
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-[#27272a] text-zinc-200 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors cursor-pointer active:scale-[0.97]"
            >
              {isEn ? "Essential Only" : "Apenas Essenciais"}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
