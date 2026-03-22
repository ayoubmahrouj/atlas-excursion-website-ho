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
    <section className="relative pt-16 md:pt-20">
      {/* Hero Background */}
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        <Image
          src="/hero-bg.jpg"
          alt="Agafay Desert Luxury Experience"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          {/* Badge */}
          <div className="inline-block bg-primary/90 text-white text-xs font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            {language === "fr" ? "EXCURSIONS PREMIUM" : "PREMIUM EXCURSIONS"}
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl animate-fade-in-up">
            {language === "fr" ? (
              <>Excursions & Aventures au<br />Desert depuis Marrakech</>
            ) : (
              <>Excursions & Adventures in<br />the Desert from Marrakech</>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-white/80 text-base md:text-lg max-w-2xl mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {language === "fr" 
              ? "Services de transport premium et excursions inoubliables au depart de Marrakech."
              : "Premium transport services and unforgettable excursions departing from Marrakech."}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="#excursions"
              className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white font-medium rounded-full hover:brightness-110 transition-all"
            >
              {language === "fr" ? "Voir les Excursions" : "View Excursions"}
            </Link>
            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              {language === "fr" ? "Contacter sur WhatsApp" : "Contact on WhatsApp"}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-[#0D0D0D] py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "10+", label: language === "fr" ? "Excursions" : "Excursions" },
              { value: "5000+", label: language === "fr" ? "Clients Satisfaits" : "Happy Clients" },
              { value: "24/7", label: language === "fr" ? "Disponibilite" : "Availability" },
              { value: "100%", label: language === "fr" ? "Satisfaction" : "Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="text-white">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
