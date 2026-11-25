import React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WebAppStructuredData } from "@/components/structured-data";
import { GoogleAnalytics } from "@/components/analytics";
import { ReadingProgress } from "@/components/reading-progress";
import { BackToTop } from "@/components/back-to-top";
import { MobileBottomNav } from "@/components/mobile-nav";
import { OfflineIndicator } from "@/components/offline-indicator";
import { CookieConsent } from "@/components/cookie-consent";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const sharedViewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export function buildRootMetadata(lang: "pt" | "en"): Metadata {
  const isEn = lang === "en";
  const baseUrl = "https://www.baixarreels.bond";

  const verificationOther: Record<string, string> = {};
  if (process.env.NEXT_PUBLIC_BING_VERIFICATION) {
    verificationOther["msvalidate.01"] = process.env.NEXT_PUBLIC_BING_VERIFICATION;
  }
  if (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID) {
    verificationOther["google-adsense-account"] = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  }

  return {
    metadataBase: new URL(baseUrl),
    title: isEn
      ? {
          default: "BaixarReels | Free Instagram & Facebook Reels Downloader 1080p MP4",
          template: "%s | BaixarReels",
        }
      : {
          default: "Baixar Reels do Instagram e Facebook Grátis 1080p MP4 | BaixarReels",
          template: "%s | BaixarReels",
        },
    description: isEn
      ? "Free online Instagram & Facebook Reels downloader. Save public Reels in original 1080p Full HD MP4 with synchronized stereo audio and zero watermarks."
      : "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Rápido, seguro e com áudio original no celular ou PC.",
    authors: [
      { name: "BaixarReels", url: baseUrl },
      { name: "TTech", url: "https://www.ttech.bond" },
    ],
    creator: "TTech",
    publisher: "TTech",
    applicationName: "BaixarReels",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
        { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "BaixarReels",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
        ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
        ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
        : {}),
      ...(Object.keys(verificationOther).length > 0 ? { other: verificationOther } : {}),
    },
  };
}

export function RootShell({
  lang,
  children,
}: {
  lang: "pt" | "en";
  children: React.ReactNode;
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const htmlLang = lang === "en" ? "en" : "pt-BR";

  return (
    <html
      lang={htmlLang}
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-screen flex flex-col bg-black text-foreground antialiased selection:bg-lime selection:text-black pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
          {adsenseId && (
            <Script
              id="google-adsense"
              strategy="afterInteractive"
              crossOrigin="anonymous"
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            />
          )}
          <ReadingProgress />
          <OfflineIndicator lang={lang} />
          <GoogleAnalytics />
          <WebAppStructuredData lang={htmlLang} />
          <Header lang={lang} />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer lang={lang} />
          <BackToTop lang={lang} />
          <MobileBottomNav lang={lang} />
          <CookieConsent lang={lang} />
      </body>
    </html>
  );
}
