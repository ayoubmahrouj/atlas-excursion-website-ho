"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { MessageCircle, Compass } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"

export function Hero() {
  const { language, t } = useLanguage()

  const whatsappMessage = language === "fr"
    ? "Bonjour, je souhaite faire une réservation avec Atlas Excursion Tours."
    : "Hello, I would like to make a booking with Atlas Excursion Tours."

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=2067"
          alt="Agafay Desert Marrakech"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        {/* Gold gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#C9A227]/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="animate-scale-in mb-8">
          <Image
            src="/logo.jpeg"
            alt="Atlas Excursion Tours"
            width={300}
            height={150}
            className="mx-auto h-32 sm:h-40 md:h-48 w-auto animate-gold-pulse rounded-lg"
            priority
          />
        </div>

        {/* Title */}
        <h1 className="animate-fade-in-up text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance gold-text-glow">
          {t("hero.title")}
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto text-pretty">
          {t("hero.subtitle")}
        </p>

        {/* Buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold px-8 py-6 text-lg gold-glow-hover transition-all duration-300 group"
          >
            <a href="#excursions">
              <Compass className="mr-2 h-5 w-5 group-hover:rotate-45 transition-transform" />
              {t("hero.cta1")}
            </a>
          </Button>
          
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 px-8 py-6 text-lg transition-all duration-300 group"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              {t("hero.cta2")}
            </a>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-500 absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-[#C9A227]/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-[#C9A227] rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
