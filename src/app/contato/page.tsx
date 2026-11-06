import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Clock, ShieldAlert } from "lucide-react";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contato e Suporte Técnico | BaixarReels",
  description:
    "Entre em contato com a equipe do BaixarReels. Suporte técnico para download de vídeos, dúvidas sobre a ferramenta, parcerias e solicitações DMCA.",
  alternates: {
    canonical: "https://www.baixarreels.bond/contato",
  },
  openGraph: {
    title: "Contato e Suporte Técnico | BaixarReels",
    description:
      "Fale conosco: suporte técnico, relatórios de erro em links de Reels, parcerias e solicitações de direitos autorais.",
    url: "https://www.baixarreels.bond/contato",
    locale: "pt_BR",
    type: "website",
  },
};

export default function ContatoPage() {
  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Contato", url: "https://www.baixarreels.bond/contato" },
  ];

  return (
    <div className="py-12 bg-black min-h-screen text-zinc-300">
      <BreadcrumbStructuredData items={breadcrumbItems} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-6">
          <Link href="/" className="hover:text-[#a7f432] transition-colors">
            Início
          </Link>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Contato</span>
        </nav>

        {/* Page Header */}
        <header className="mb-8 pb-5 border-b border-[#1f1f1f]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-zinc-200 border border-[#27272a] mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <Mail className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Atendimento &amp; Suporte</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Fale Conosco
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Dúvidas, sugestões técnicas ou relatórios de instabilidade
          </p>
        </header>

        {/* Direct Channels Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-white font-semibold">
              <Mail className="w-4 h-4 text-[#a7f432]" />
              <span>Suporte Geral</span>
            </div>
            <p className="text-[11px] text-zinc-400">Dúvidas sobre o funcionamento do extrator:</p>
            <a
              href="mailto:suporte@baixarreels.bond"
              className="text-xs font-mono text-[#a7f432] hover:underline block pt-1"
            >
              suporte@baixarreels.bond
            </a>
          </div>

          <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-white font-semibold">
              <ShieldAlert className="w-4 h-4 text-[#a7f432]" />
              <span>DMCA &amp; Direitos</span>
            </div>
            <p className="text-[11px] text-zinc-400">Notificação formal de direitos autorais:</p>
            <a
              href="mailto:dmca@baixarreels.bond"
              className="text-xs font-mono text-[#a7f432] hover:underline block pt-1"
            >
              dmca@baixarreels.bond
            </a>
          </div>
        </div>

        {/* Interactive Form Component */}
        <ContactForm />

        {/* SLA Notice */}
        <div className="mt-8 pt-6 border-t border-[#1f1f1f] flex items-center justify-between text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            <span>Tempo médio de resposta: &lt; 24h</span>
          </div>
          <Link href="/sobre" className="hover:text-white transition-colors">
            Conheça o BaixarReels &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
