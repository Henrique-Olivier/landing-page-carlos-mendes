import { Check } from "lucide-react"
import Image from "next/image"

const checkItems = [
  "Cálculo rescisório detalhado",
  "Levantamento do passivo trabalhista",
  "Estratégia personalizada para seu caso",
  "Defesa em casos de alta complexidade",
]

export function Analysis() {
  return (
    <section className="surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-[#000926]">
              <Image
                src="/images/dr-carlos-illustration.jpg"
                alt="Dr. Carlos Mendes - Advogado Trabalhista"
                width={600}
                height={700}
                className="h-auto w-full object-cover"
              />
              {/* Quote Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#000926] to-transparent p-6 md:p-8">
                <p className="font-serif text-lg italic text-white md:text-xl">
                  {'"'}Justiça é sobre fatos, não promessas.{'"'}
                </p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <h2 className="font-serif text-2xl font-medium leading-tight text-[#1a1a2e] sm:text-3xl md:text-4xl lg:text-[2.75rem]">
              Eu analiso o seu caso e digo{" "}
              <em className="italic text-[#006d2f]">exatamente</em> o que você pode receber
            </h2>
            
            <p className="mt-6 text-base leading-relaxed text-[#5a6170] md:text-lg">
              Com uma análise técnica rigorosa, identificaremos cada centavo que foi suprimido do seu contrato de trabalho através de uma estratégia personalizada.
            </p>

            {/* Checklist */}
            <ul className="mt-8 space-y-4">
              {checkItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f5ed]">
                    <Check className="h-4 w-4 text-[#006d2f]" />
                  </div>
                  <span className="text-base text-[#1a1a2e]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
