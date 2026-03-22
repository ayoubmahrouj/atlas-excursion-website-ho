"use client"

import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Hero() {
  const { language } = useLanguage()

  const handleWhatsApp = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite plus d'informations sur vos excursions."
      : "Hello, I would like more information about your tours."
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Agafay Desert Luxury Experience"
          fill
          className="object-cover"
          priority
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        {/* Gold accent overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        {/* Logo with glow */}
        <div className="flex justify-center mb-10 animate-fade-in-up">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full scale-150" />
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={280}
              height={140}
              className="relative h-32 md:h-40 w-auto"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <div className="max-w-4xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6">
            {language === "fr" ? (
              <>
                <span className="text-primary">Excursions & Aventures</span>
                <br />
                <span className="text-foreground">de Luxe a Marrakech</span>
              </>
            ) : (
              <>
                <span className="text-primary">Luxury Excursions</span>
                <br />
                <span className="text-foreground">& Adventures in Marrakech</span>
              </>
            )}
          </h1>
          <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {language === "fr" 
              ? "Decouvrez des experiences privees haut de gamme dans le desert d'Agafay et a travers le Maroc."
              : "Discover premium private experiences in the Agafay desert and across Morocco."}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Link
            href="#excursions"
            className="w-full sm:w-auto px-8 py-4 btn-gold text-center gold-glow-hover"
          >
            {language === "fr" ? "Voir les Excursions" : "Explore Tours"}
          </Link>
          <button
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all hover:shadow-lg hover:shadow-[#25D366]/25"
          >
            <MessageCircle className="w-5 h-5" />
            {language === "fr" ? "Contacter via WhatsApp" : "Contact on WhatsApp"}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          {[
            { value: "50+", label: language === "fr" ? "Excursions" : "Excursions" },
            { value: "5000+", label: language === "fr" ? "Clients Satisfaits" : "Happy Clients" },
            { value: "24/7", label: language === "fr" ? "Disponibilite" : "Availability" },
            { value: "98%", label: "Satisfaction" },
          ].map((stat, index) => (
            <div 
              key={index}
              className="glass rounded-2xl p-5 border border-border/50 card-luxury"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-foreground/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
