import { MessageCircle } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="bg-[#000926] py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-medium leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
          Não deixe o seu dinheiro no bolso de quem te prejudicou.
        </h2>
        
        <p className="mx-auto mt-6 max-w-2xl text-base text-white/80 md:text-lg">
          Atendimento limitado para garantir a máxima qualidade e atenção exclusiva em cada processo.
        </p>

        <div className="mt-10">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md bg-[#5dfd8a] px-8 py-4 text-base font-semibold text-[#007232] transition-all hover:bg-[#4ae077]"
          >
            QUERO MINHA CONSULTA GRATUITA AGORA
          </a>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/60">
          <MessageCircle className="h-4 w-4" />
          Atendimento disponível hoje via WhatsApp
        </p>
      </div>
    </section>
  )
}
