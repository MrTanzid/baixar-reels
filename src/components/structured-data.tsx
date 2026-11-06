import React from "react";

export function WebAppStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BaixarReels",
    url: "https://www.baixarreels.bond",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All (Web Browser, iOS, Android, Windows, macOS)",
    description:
      "Baixe Reels do Instagram e Facebook gratuitamente. Verifique a disponibilidade de vídeos públicos e salve arquivos em formato MP4 de alta qualidade.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
    inLanguage: "pt-BR",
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
}: {
  items: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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

