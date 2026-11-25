"use client";

import React, { useSyncExternalStore } from "react";
import { WifiOff } from "lucide-react";

export function OfflineIndicator({ lang = "pt" }: { lang?: "pt" | "en" }) {
  const isEn = lang === "en";
  const isOnline = useSyncExternalStore(
    (callback) => {
      window.addEventListener("online", callback);
      window.addEventListener("offline", callback);
      return () => {
        window.removeEventListener("online", callback);
        window.removeEventListener("offline", callback);
      };
    },
    () => navigator.onLine,
    () => true
  );

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 left-0 right-0 z-50 bg-amber-500 text-black px-4 py-2 text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-lg animate-in slide-in-from-top duration-200"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {isEn
          ? "You are offline. Check your internet connection to download videos."
          : "Você está offline. Verifique sua conexão com a internet para baixar vídeos."}
      </span>
    </div>
  );
}
