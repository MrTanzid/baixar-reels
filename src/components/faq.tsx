"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "O BaixarReels é gratuito?",
    answer:
      "Sim. O serviço é totalmente gratuito, sem assinaturas, sem limite diário de uso e sem necessidade de criar contas ou fornecer dados pessoais.",
  },
  {
    question: "Preciso instalar algum software ou extensão?",
    answer:
      "Não. O BaixarReels opera 100% no seu navegador (Chrome, Safari, Firefox, Edge), tanto em celulares (Android e iOS) quanto em computadores.",
  },
  {
    question: "Como salvar Reels no iPhone ou iPad?",
    answer:
      "No Safari, cole o link e toque em Baixar. O arquivo MP4 será baixado na pasta Downloads do navegador. Em seguida, toque no arquivo baixado, selecione Compartilhar e toque em 'Salvar Vídeo' para transferi-lo para a galeria de Fotos.",
  },
  {
    question: "É possível baixar vídeos de contas ou perfis privados?",
    answer:
      "Não. A ferramenta processa exclusivamente conteúdos com nível de privacidade público. Não burlamos travas de segurança nem acessamos perfis fechados.",
  },
  {
    question: "Os arquivos baixados possuem áudio?",
    answer:
      "Sim. O arquivo MP4 preserva a faixa sonora original do Reel com áudio sincronizado.",
  },
  {
    question: "O BaixarReels armazena cópias dos vídeos?",
    answer:
      "Não mantemos cópias permanentes em servidores. Todo o processamento é temporário e descartado após a conclusão.",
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="text-xs font-mono font-semibold text-[#a7f432] uppercase tracking-wider mb-1">
            FAQ
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            {description}
          </p>
        </div>

        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full text-left flex items-center justify-between gap-4 text-sm font-medium transition-colors focus-visible:outline-none ${
                    isOpen ? "text-[#a7f432]" : "text-zinc-200 hover:text-white"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 shrink-0 ${
                      isOpen ? "rotate-180 text-[#a7f432]" : "text-zinc-500"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-3 pb-1 text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
