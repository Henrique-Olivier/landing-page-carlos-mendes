import { Instagram, Linkedin, Facebook } from "lucide-react"

const legalLinks = [
  { label: "Início", href: "#" },
  { label: "Sobre", href: "#sobre" },
  { label: "Áreas", href: "#areas" },
  { label: "Artigos", href: "#artigos" },
  { label: "Contato", href: "#contato" },
]

const socialLinks = [
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Facebook", href: "#", icon: Facebook },
]

export function Footer() {
  return (
    <footer className="bg-[#000926] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <span className="text-lg font-bold text-white">Dr. Carlos Mendes</span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              OAB/SP 123.456 | Advogado Trabalhista
              <br />
              Atuação em todo o território nacional
              <br />
              10+ anos de experiência em direito trabalhista
            </p>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/80">
              Links
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/80">
              Redes Sociais
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/60 transition-all hover:bg-white/20 hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-white/40">
            © {new Date().getFullYear()} Dr. Carlos Mendes Advogados. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
