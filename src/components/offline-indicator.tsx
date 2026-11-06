"use client";

import React, { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsOffline(true);
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 left-0 right-0 z-50 bg-amber-500 text-black px-4 py-2 text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-lg animate-in slide-in-from-top duration-200"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Você está offline. Verifique sua conexão com a internet para baixar vídeos.</span>
    </div>
  );
}

