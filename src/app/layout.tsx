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
import "./globals.css";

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

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baixarreels.bond"),
  title: {
    default: "Baixar Reels | Download Instagram & Facebook Reels 1080p MP4 - BaixarReels",
    template: "%s | BaixarReels",
  },
  description:
    "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Free online Instagram & Facebook Reels Downloader: save original quality videos with audio in under 2 seconds.",
  keywords: [
    "baixar reels",
    "baixar reels instagram",
    "baixar reels facebook",
    "download instagram reels",
    "instagram reel downloader",
    "facebook reel downloader",
    "download facebook reels",
    "reels downloader",
    "save instagram reels",
    "save facebook reels",
    "download reels without watermark",
    "instagram video download 1080p",
    "reels to mp4",
    "reels downloader online",
    "baixar reels sem marca d'agua",
    "baixar reels mp4",
    "baixar reels hd 1080p",
    "salvar reels",
  ],
  authors: [
    { name: "BaixarReels", url: "https://www.baixarreels.bond" },
    { name: "TTech", url: "https://www.ttech.bond" },
  ],
  creator: "TTech",
  publisher: "TTech",
  applicationName: "BaixarReels",
  alternates: {
    canonical: "https://www.baixarreels.bond",
    languages: {
      "pt-BR": "https://www.baixarreels.bond",
      "pt": "https://www.baixarreels.bond",
      "en": "https://www.baixarreels.bond/en",
      "x-default": "https://www.baixarreels.bond",
    },
  },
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
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "BaixarReels",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.baixarreels.bond",
    siteName: "BaixarReels",
    title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD - BaixarReels",
    description:
      "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água. Rápido, seguro e sem cadastro. Compatível com celular e PC.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baixar Reels Grátis | Download de Reels Instagram e Facebook HD - BaixarReels",
    description:
      "Baixe Reels do Instagram e Facebook grátis online em MP4 1080p Full HD sem marca d'água de forma simples e rápida.",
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
    yandex: "yandex-verification",
    other: {
      "msvalidate.01": "bing-verification",
      ...(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
        ? { "google-adsense-account": process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID }
        : {}),
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="pt-BR" className={`dark ${geistSans.variable} ${geistMono.variable}`} style={{ colorScheme: "dark" }}>
      <head>
        <link rel="help" type="text/plain" href="/llms.txt" title="LLM Documentation" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Full Markdown Documentation" />
        <link rel="ai-catalog" type="application/json" href="/.well-known/ai-catalog.json" title="Agentic Resource Discovery" />
        {adsenseId && (
          <Script
            id="google-adsense"
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-black text-foreground antialiased selection:bg-lime selection:text-black pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        <ReadingProgress />
        <OfflineIndicator />
        <GoogleAnalytics />
        <WebAppStructuredData />
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <BackToTop />
        <MobileBottomNav />
        <CookieConsent />
      </body>
    </html>
  );
}
