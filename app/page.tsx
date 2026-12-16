import { getContent } from "@/lib/content"
import { LanguageProvider } from "@/lib/language-context"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Excursions } from "@/components/excursions"
import { Pricing } from "@/components/pricing"
import { Reviews } from "@/components/reviews"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const dynamic = "force-dynamic"

export default async function Home() {
  const content = await getContent()

  return (
    <LanguageProvider content={content}>
      <main className="min-h-screen bg-background">
        <Header />
        <Hero />
        <Excursions />
        <Pricing />
        <Reviews />
        <Contact />
        <Footer />
        <WhatsAppButton />
      </main>
    </LanguageProvider>
  )
}
