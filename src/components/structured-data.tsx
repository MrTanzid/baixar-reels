import React from "react";

export function WebAppStructuredData({
  lang = "pt-BR",
}: {
  lang?: "pt-BR" | "en";
}) {
  const isEn = lang === "en";
  const baseUrl = "https://www.baixarreels.bond";
  const siteUrl = isEn ? `${baseUrl}/en` : baseUrl;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${siteUrl}/#webapp`,
        name: "BaixarReels",
        alternateName: isEn
          ? [
              "BaixarReels Online",
              "Instagram Reel Downloader",
              "Facebook Reel Downloader",
              "Download Instagram Reels",
              "Download Facebook Reels",
              "Reels Downloader Online",
              "Save Reels MP4",
            ]
          : [
              "Baixar Reels",
              "BaixarReels Online",
              "Baixar Reels do Instagram",
              "Baixar Reels do Facebook",
              "Salvar Reels MP4",
            ],
        url: siteUrl,
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video Downloader",
        operatingSystem: "All (Android, iOS, Windows, macOS, Linux)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        softwareVersion: "2.2.0",
        description: isEn
          ? "Free online tool to download public Instagram Reels and Facebook Reels in original 1080p Full HD MP4 without watermarks."
          : "Ferramenta online gratuita para baixar Reels públicos do Instagram e Facebook em formato MP4 1080p Full HD sem marca d'água.",
        inLanguage: lang,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: isEn ? "USD" : "BRL",
          availability: "https://schema.org/InStock",
        },
        featureList: isEn
          ? [
              "Download public Instagram Reels in 1080p Full HD MP4",
              "Download public Facebook Reels and fb.watch videos",
              "No added watermarks or logos",
              "Original synchronized stereo audio",
              "100% free with no account or login required",
              "Compatible with iPhone, Android, Windows, and macOS browsers",
            ]
          : [
              "Download de Reels públicos do Instagram em MP4 Full HD",
              "Download de Reels e vídeos do Facebook e links fb.watch",
              "Sem marca d'água ou logotipos adicionados",
              "Qualidade original com áudio estéreo sincronizado",
              "100% gratuito e sem necessidade de cadastro ou login",
              "Compatível com iPhone, Android, Windows e macOS",
            ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "BaixarReels",
        url: siteUrl,
        inLanguage: lang,
        description: isEn
          ? "Download public Instagram and Facebook Reels online in high-resolution MP4."
          : "Baixe Reels do Instagram e Facebook grátis online em MP4 de alta resolução.",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/?url={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "BaixarReels",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo-square.png`,
          contentUrl: `${baseUrl}/logo-square.png`,
          width: 512,
          height: 512,
          caption: "BaixarReels Logo",
        },
        parentOrganization: {
          "@type": "Organization",
          "@id": "https://www.ttech.bond/#organization",
          name: "TTech",
          url: "https://www.ttech.bond",
          logo: "https://www.ttech.bond/icon.svg",
        },
        sameAs: [baseUrl, "https://www.ttech.bond"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbStructuredData({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HowToStructuredData({
  title,
  description,
  totalTime = "PT1M",
  inLanguage = "pt-BR",
  steps,
}: {
  title: string;
  description: string;
  totalTime?: string;
  inLanguage?: string;
  steps: { name: string; text: string; url?: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description: description,
    totalTime: totalTime,
    inLanguage: inLanguage,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: step.url || undefined,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQStructuredData({
  items,
  inLanguage = "pt-BR",
}: {
  items: { question: string; answer: string }[];
  inLanguage?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: inLanguage,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
