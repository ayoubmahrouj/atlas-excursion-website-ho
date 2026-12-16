"use client"

import Image from "next/image"
import Link from "next/link"
import { MessageCircle, ChevronDown } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { language, content } = useLanguage()
  const { hero, stats, site } = content

  const handleWhatsApp = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite plus d'informations sur vos excursions."
      : "Hello, I would like more information about your tours."
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="relative pt-16 md:pt-20">
      {/* Hero Background */}
      <div className="relative h-[550px] md:h-[650px] overflow-hidden">
        <Image
          src={hero.bg}
          alt={site.brand}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary text-white text-xs font-semibold px-5 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            {hero.badge[language]}
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl">
            {hero.titleLine1[language]}
            <br />
            {hero.titleLine2[language]}
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            {hero.subtitle[language]}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="#excursions"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-lg"
            >
              {hero.ctaExcursions[language]}
            </Link>
            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              {hero.ctaWhatsapp[language]}
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-[#0A0A0A]">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-white/60 font-medium">{stat.label[language]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
