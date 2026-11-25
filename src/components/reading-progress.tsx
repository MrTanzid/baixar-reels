"use client";

import React, { useEffect, useRef } from "react";

/**
 * Lightweight scroll progress bar driven directly via DOM transform inside rAF.
 * Zero React state updates on scroll keeps 60fps scrolling smooth on low-end mobile devices.
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      ticking = false;
      const bar = barRef.current;
      if (!bar) return;

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        bar.style.opacity = "0";
        bar.style.transform = "scaleX(0)";
        return;
      }

      const scrollPercent = Math.min(1, Math.max(0, window.scrollY / totalHeight));
      bar.style.opacity = scrollPercent <= 0.005 ? "0" : "1";
      bar.style.transform = `scaleX(${scrollPercent})`;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollProgress();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full bg-lime opacity-0"
        style={{
          transform: "scaleX(0)",
          transformOrigin: "0 50%",
        }}
      />
    </div>
  );
}
