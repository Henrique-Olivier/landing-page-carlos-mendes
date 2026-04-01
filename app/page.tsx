import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { PainPoints } from "@/components/landing/pain-points"
import { Analysis } from "@/components/landing/analysis"
import { Benefits } from "@/components/landing/benefits"
import { Testimonials } from "@/components/landing/testimonials"
import { Process } from "@/components/landing/process"
import { FAQ } from "@/components/landing/faq"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Analysis />
        <Benefits />
        <Testimonials />
        <Process />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
