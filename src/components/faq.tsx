"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "O BaixarReels é gratuito?",
    answer:
      "Sim, o BaixarReels é 100% gratuito para usar. Você não precisa pagar mensalidade nem criar qualquer tipo de cadastro para baixar seus Reels do Instagram ou Facebook.",
  },
  {
    question: "Preciso instalar algum aplicativo ou extensão?",
    answer:
      "Não. O BaixarReels funciona inteiramente no seu navegador web, seja no computador, tablet ou celular (Android e iOS). Basta copiar o link do Reel e colar aqui.",
  },
  {
    question: "Como baixar Reels no celular (Android ou iPhone)?",
    answer:
      "Abra o app do Instagram ou Facebook, toque no botão de compartilhar (o ícone de avião de papel ou seta) no Reel desejado e selecione 'Copiar link'. Em seguida, abra o navegador do celular, acesse www.baixarreels.bond, cole o link no campo de busca e toque em 'Baixar agora'.",
  },
  {
    question: "É possível baixar Reels de perfis ou contas privadas?",
    answer:
      "Não. Por motivos de privacidade e conformidade com as diretrizes de segurança das plataformas, o BaixarReels processa exclusivamente Reels públicos que estejam acessíveis sem exigência de login ou senha.",
  },
  {
    question: "Onde os vídeos ficam salvos após o download?",
    answer:
      "No Android e no computador (Windows/Mac/Linux), os vídeos são salvos automaticamente na sua pasta padrão de 'Downloads'. No iPhone (iOS), o arquivo geralmente fica no app 'Arquivos' ou na pasta de downloads do Safari, de onde você pode salvá-lo no rolo da câmera.",
  },
  {
    question: "O BaixarReels armazena cópias dos vídeos baixados?",
    answer:
      "Não. Nós respeitamos a sua privacidade e os direitos autorais. O BaixarReels não armazena vídeos permanentemente em servidores nem constrói catálogo público. Os links gerados são temporários e expiram rapidamente.",
  },
];

interface FAQProps {
  items?: FAQItem[];
  title?: string;
  description?: string;
}

export function FAQ({
  items = defaultFaqs,
  title = "Perguntas Frequentes sobre o BaixarReels",
  description = "Tire suas dúvidas sobre o funcionamento, compatibilidade e segurança do nosso baixador de Reels.",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Dúvidas comuns</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="text-base leading-snug">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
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

