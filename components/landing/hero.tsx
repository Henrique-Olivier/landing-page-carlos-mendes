import { ArrowRight, Scale, Clock } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="surface relative overflow-hidden pt-20 md:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20 lg:py-24">
          {/* Content */}
          <div className="order-2 md:order-1">
            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#1a1a2e] sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Seu chefe te demitiu sem pagar o que você{" "}
              <em className="italic text-[#006d2f]">merece</em>?
              <br />
              Vou te ajudar a receber tudo.
            </h1>
            
            <p className="mt-6 text-base leading-relaxed text-[#5a6170] md:text-lg">
              Mais de <strong className="font-semibold text-[#1a1a2e]">500 trabalhadores</strong> recuperaram seus direitos e dignidade através de uma defesa jurídica estratégica e humanizada.
            </p>

            <div className="mt-8">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-md bg-[#5dfd8a] px-6 py-3.5 text-base font-semibold text-[#007232] transition-all hover:bg-[#4ae077] md:px-8 md:py-4"
              >
                QUERO MINHA CONSULTA GRATUITA AGORA
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 flex flex-wrap items-center gap-6 md:gap-8">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-[#006d2f]" />
                <span className="text-sm font-medium text-[#5a6170]">OAB ATIVA</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#006d2f]" />
                <span className="text-sm font-medium text-[#5a6170]">10+ ANOS DE EXPERIÊNCIA</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <div className="relative">
              <Image
                src="/images/dr-carlos-illustration.jpg"
                alt="Dr. Carlos Mendes"
                width={500}
                height={600}
                className="h-auto w-full max-w-[280px] object-contain sm:max-w-[320px] md:max-w-[400px] lg:max-w-[500px]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
