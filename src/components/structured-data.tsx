import React from "react";

export function WebAppStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.baixarreels.bond/#webapp",
        name: "BaixarReels",
        alternateName: [
          "Baixar Reels",
          "BaixarReels Online",
          "Instagram Reel Downloader",
          "Facebook Reel Downloader",
          "Download Instagram Reels",
          "Download Facebook Reels",
          "Reels Downloader Online",
          "Save Reels MP4",
          "Download Reels Without Watermark",
        ],
        url: "https://www.baixarreels.bond",
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Video Downloader",
        operatingSystem: "All (Android, iOS, Windows, macOS, Linux)",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        softwareVersion: "2.1.0",
        description:
          "Ferramenta online gratuita para baixar Reels do Instagram e Facebook em formato MP4 1080p Full HD sem marca d'água. Free online Instagram and Facebook Reels downloader.",
        inLanguage: ["pt-BR", "en"],
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          ratingCount: "1280",
          reviewCount: "1280",
          bestRating: "5",
          worstRating: "1",
        },
        featureList: [
          "Download de Reels do Instagram em MP4 Full HD",
          "Download de Reels e Vídeos do Facebook",
          "Sem marca d'água / No Watermark",
          "Qualidade original com áudio sincronizado",
          "100% gratuito e sem necessidade de cadastro / No Login Required",
          "Compatível com celulares (iPhone, Android) e computadores",
          "Free online Instagram Reel Downloader 1080p",
          "Fast Facebook video & reels extractor",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.baixarreels.bond/#website",
        name: "BaixarReels",
        url: "https://www.baixarreels.bond",
        inLanguage: "pt-BR",
        description:
          "Baixe Reels do Instagram e Facebook grátis online em MP4 de alta resolução.",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://www.baixarreels.bond/?url={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://www.baixarreels.bond/#organization",
        name: "BaixarReels",
        url: "https://www.baixarreels.bond",
        logo: {
          "@type": "ImageObject",
          url: "https://www.baixarreels.bond/logo-square.png",
          contentUrl: "https://www.baixarreels.bond/logo-square.png",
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
        sameAs: [
          "https://www.baixarreels.bond",
          "https://www.ttech.bond",
        ],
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
