const steps = [
  {
    number: "1",
    title: "WhatsApp",
    description: "Primeiro passo é falar comigo no WhatsApp para uma triagem básica.",
  },
  {
    number: "2",
    title: "Análise Grátis",
    description: "Analisamos o seu caso buscando todas as informações que precisamos.",
  },
  {
    number: "3",
    title: "Decisão",
    description: "Nós te damos a melhor estratégia para tomar a decisão perfeita.",
  },
  {
    number: "4",
    title: "Recebimento",
    description: "Finalizamos o processo e você recebe todos os seus valores e direitos garantidos.",
  },
]

export function Process() {
  return (
    <section className="surface-container-low py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a2e] sm:text-3xl md:text-4xl">
            Caminho para a sua{" "}
            <em className="italic text-[#006d2f]">Justiça</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="surface-container-lowest relative rounded-lg p-6 text-center transition-all hover:shadow-ambient md:p-8"
            >
              {/* Step Number */}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#000926]">
                <span className="text-lg font-bold text-white">{step.number}</span>
              </div>
              
              {/* Title */}
              <h3 className="mb-3 text-lg font-semibold text-[#006d2f]">
                {step.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm leading-relaxed text-[#5a6170]">
                {step.description}
              </p>

              {/* Connector Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-0.5 w-6 -translate-y-1/2 translate-x-full bg-[#e8ebf0] lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
