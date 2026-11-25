"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQStructuredData } from "@/components/structured-data";

export interface FAQItem {
  question: string;
  answer: string;
}

export const defaultFaqs: FAQItem[] = [
  {
    question: "O BaixarReels é gratuito?",
    answer:
      "Sim. O serviço é totalmente gratuito, sem cobranças, sem limite diário de downloads e sem necessidade de criar contas ou fornecer senhas.",
  },
  {
    question: "Os Reels são baixados com áudio original e sem marca d'água?",
    answer:
      "Sim. O arquivo de vídeo MP4 entregue mantém a faixa de áudio sincronizada e não possui nenhuma marca d'água ou logotipo adicionado.",
  },
  {
    question: "Como baixar Reels no celular (iPhone e Android)?",
    answer:
      "Basta copiar o link do Reel no aplicativo do Instagram ou Facebook, abrir o BaixarReels no navegador do celular (Safari ou Chrome), colar o link e tocar em Baixar. No iPhone, após o download no Safari, toque no arquivo e escolha 'Salvar Vídeo' para mover para a galeria de Fotos.",
  },
  {
    question: "Quais formatos e resoluções são suportados?",
    answer:
      "Suportamos o formato universal MP4 em resoluções de até 1080p Full HD e 720p HD, garantindo compatibilidade imediata com qualquer player de vídeo ou rede social.",
  },
  {
    question: "Preciso instalar algum aplicativo ou extensão?",
    answer:
      "Não. O BaixarReels funciona 100% online no seu navegador (Chrome, Safari, Edge, Firefox). Não há necessidade de instalar extensões, plugins ou apps de terceiros.",
  },
  {
    question: "É possível baixar Reels de contas privadas?",
    answer:
      "Não. Por respeito estrito às políticas de privacidade das plataformas e à segurança dos criadores, o BaixarReels processa exclusivamente publicações com visibilidade pública.",
  },
  {
    question: "É seguro usar o BaixarReels?",
    answer:
      "Sim. Nossa conexão é totalmente protegida por criptografia SSL (HTTPS). Não armazenamos suas informações pessoais, senhas ou histórico de downloads.",
  },
];

interface FAQProps {
  items?: FAQItem[];
  title?: string;
  description?: string;
}

export function FAQ({
  items = defaultFaqs,
  title = "Perguntas frequentes",
  description = "Informações sobre compatibilidade, formatos e diretrizes de privacidade.",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-black border-t border-[#1f1f1f]">
      <FAQStructuredData items={items} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-8 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            {title}
          </h2>
          <p className="text-sm text-zinc-400">
            {description}
          </p>
        </div>

        <div className="divide-y divide-[#1f1f23] border-y border-[#1f1f23]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full min-h-[48px] text-left flex items-center justify-between gap-4 py-2 text-sm sm:text-base font-medium transition-colors rounded-md cursor-pointer ${
                    isOpen ? "text-white" : "text-zinc-300 hover:text-white"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 shrink-0 ${
                      isOpen ? "rotate-180 text-lime" : "text-zinc-400"
                    }`}
                  />
                </button>
                <div
                  className={`pt-3 pb-1 text-zinc-400 text-xs sm:text-sm leading-relaxed ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
