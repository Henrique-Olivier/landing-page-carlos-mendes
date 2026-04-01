"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Quanto custa uma consulta inicial?",
    answer: "A consulta inicial é totalmente gratuita. Analisamos seu caso sem nenhum compromisso para você entender seus direitos.",
  },
  {
    question: "Quanto tempo demora um processo trabalhista?",
    answer: "O tempo varia de acordo com a complexidade do caso, mas em média os processos duram de 1 a 3 anos. Trabalhamos para acelerar ao máximo.",
  },
  {
    question: "Posso processar a empresa ainda trabalhando nela?",
    answer: "Sim, é seu direito. Porém, cada caso deve ser avaliado individualmente para definir a melhor estratégia.",
  },
  {
    question: "Quais documentos eu preciso para começar?",
    answer: "Carteira de trabalho, contracheques, contrato de trabalho e qualquer documento relacionado à sua reclamação. Na consulta orientamos sobre documentos específicos.",
  },
  {
    question: "Mesmo sem registro em carteira eu tenho direitos?",
    answer: "Absolutamente. O vínculo empregatício pode ser comprovado por outros meios e você tem todos os direitos de um trabalhador registrado.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="surface py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a2e] sm:text-3xl md:text-4xl">
            Dúvidas Frequentes
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="mt-10 space-y-4 md:mt-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="surface-container-lowest overflow-hidden rounded-lg transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#f8f9fb]"
              >
                <span className="pr-4 text-base font-medium text-[#1a1a2e]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#5a6170] transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? "max-h-40" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm leading-relaxed text-[#5a6170]">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
