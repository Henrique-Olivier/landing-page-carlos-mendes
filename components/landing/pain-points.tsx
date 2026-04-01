import { DollarSign, Clock, FileX, AlertTriangle, Landmark, HeartPulse } from "lucide-react"

const painPoints = [
  {
    icon: DollarSign,
    title: "Demissão sem Pagamento",
    description: "Ser de mãos atanajas após anos de dedicação é ilegal. Garanta que sua rescisão completa.",
  },
  {
    icon: Clock,
    title: "Horas Extras Não Pagas",
    description: "Trabalhar além do horário exige compensação e respeito do seu tempo. Vamos recuperar essas verbas.",
  },
  {
    icon: FileX,
    title: "Rescisão Indireta",
    description: "Quando a empresa torna o trabalho insustentável, você pode sair e receber todos os seus direitos.",
  },
  {
    icon: AlertTriangle,
    title: "Assédio Moral",
    description: "Humilhações e perseguições no ambiente de trabalho são ilegais e geram indenizações severas.",
  },
  {
    icon: Landmark,
    title: "Problemas com FGTS",
    description: "Seu fundo de garantia não está sendo depositado? O empregador é encarado regularmente.",
  },
  {
    icon: HeartPulse,
    title: "Doença Ocupacional",
    description: "Adoeceu por causa do trabalho? Você tem direito à estabilidade e reparação financeira.",
  },
]

export function PainPoints() {
  return (
    <section id="areas" className="surface-container-low py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a2e] sm:text-3xl md:text-4xl">
            Você está passando por alguma dessas{" "}
            <em className="italic text-[#006d2f]">situações</em>?
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="surface-container-lowest rounded-lg p-6 transition-all hover:shadow-ambient md:p-8"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#e8f5ed]">
                <point.icon className="h-6 w-6 text-[#006d2f]" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-[#1a1a2e]">
                {point.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5a6170]">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
