import { MapPin, Zap, Eye, Lock, Users, TrendingUp } from "lucide-react"

const benefits = [
  {
    icon: MapPin,
    title: "ATENDIMENTO NACIONAL",
    description: "Atendemos em qualquer lugar do país de forma 100% digital e segura.",
  },
  {
    icon: Zap,
    title: "AGILIDADE PROCESSUAL",
    description: "Utilizamos tecnologias jurídicas para acelerar o andamento do seu processo.",
  },
  {
    icon: Eye,
    title: "TRANSPARÊNCIA TOTAL",
    description: "Você acompanha cada passo e entende claramente o que está acontecendo.",
  },
  {
    icon: Lock,
    title: "SIGILO ABSOLUTO",
    description: "Suas informações e segredos de dados são nossa prioridade máxima.",
  },
  {
    icon: Users,
    title: "EQUIPE ESPECIALIZADA",
    description: "Time de advogados focados em defender os interesses de trabalhadores comprometidos e sofredores.",
  },
  {
    icon: TrendingUp,
    title: "ALTA TAXA DE SUCESSO",
    description: "Histórico comprovado de vitórias em casos trabalhistas complexos e sofisticados.",
  },
]

export function Benefits() {
  return (
    <section className="surface-container-low py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a2e] sm:text-3xl md:text-4xl">
            Por que trabalhadores de todo o Brasil escolhem o{" "}
            <em className="italic text-[#006d2f]">Dr. Carlos</em>?
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ed]">
                <benefit.icon className="h-6 w-6 text-[#006d2f]" />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-[#006d2f]">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5a6170]">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
