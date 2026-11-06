import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WebAppStructuredData } from "@/components/structured-data";
import { GoogleAnalytics } from "@/components/analytics";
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
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baixarreels.bond"),
  title: {
    default: "Baixar Reels Grátis | Instagram e Facebook - BaixarReels",
    template: "%s | BaixarReels",
  },
  description:
    "Baixe Reels do Instagram e Facebook gratuitamente. Cole o link do vídeo e verifique as opções disponíveis de forma simples e rápida.",
  keywords: [
    "baixar reels",
    "baixar reels instagram",
    "baixar reels do instagram",
    "baixar reels facebook",
    "baixar reels do facebook",
    "baixar vídeo instagram",
    "baixar vídeo facebook",
    "baixar vídeos online",
  ],
  authors: [{ name: "BaixarReels" }],
  creator: "BaixarReels",
  publisher: "BaixarReels",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.baixarreels.bond",
    siteName: "BaixarReels",
    title: "Baixar Reels Grátis | Instagram e Facebook - BaixarReels",
    description:
      "Baixe Reels do Instagram e Facebook gratuitamente. Cole o link do vídeo e verifique as opções disponíveis de forma simples e rápida.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baixar Reels Grátis | Instagram e Facebook - BaixarReels",
    description:
      "Baixe Reels do Instagram e Facebook gratuitamente de forma simples e rápida.",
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`dark ${geistSans.variable} ${geistMono.variable}`} style={{ colorScheme: "dark" }}>
      <body className="min-h-screen flex flex-col bg-black text-foreground antialiased selection:bg-[#a7f432] selection:text-black">
        <GoogleAnalytics />
        <WebAppStructuredData />
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
