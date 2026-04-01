import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Marcos Silva",
    role: "CAMINHONEIRO",
    rating: 5,
    text: '"O Dr. Carlos foi fundamental para eu receber minhas horas extras. Empresa dizia que eu não tinha direito, mas ele provou tudo."',
  },
  {
    name: "Ana Paula R.",
    role: "VENDEDORA",
    rating: 5,
    text: '"Fiquei em casa de assédio moral, eu estava perdida. O atendimento humanizado me deu forças para lutar pelos meus direitos."',
  },
  {
    name: "Ricardo Mendes",
    role: "ELETRICISTA",
    rating: 5,
    text: '"Processo rápido e transparente. Recebi tudo o que foi prometido em menos tempo do que eu imaginava. Recomendo!"',
  },
]

export function Testimonials() {
  return (
    <section className="surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a2e] sm:text-3xl">
            O que dizem os{" "}
            <em className="italic text-[#006d2f]">nossos clientes</em>
          </h2>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[#fbbf24] text-[#fbbf24]" />
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="surface-container-lowest rounded-lg p-6 transition-all hover:shadow-ambient md:p-8"
            >
              {/* Rating Stars */}
              <div className="mb-4 flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#fbbf24] text-[#fbbf24]" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="font-serif text-base italic leading-relaxed text-[#1a1a2e]">
                {testimonial.text}
              </p>
              
              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8f5ed]">
                  <span className="text-sm font-semibold text-[#006d2f]">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1a1a2e]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-[#5a6170]">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
