"use client"

import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Hero() {
  const { t, language } = useLanguage()

  const handleWhatsApp = () => {
    const message = t("contact.general.whatsapp")
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <section className="relative pt-16 md:pt-20">
      {/* Hero Content */}
      <div className="relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Marrakech Desert"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={200}
              height={100}
              className="h-24 md:h-32 w-auto"
              priority
            />
          </div>

          {/* Title */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-4">
              <span className="text-primary">Excursions &</span>
              <br />
              <span className="text-foreground">Aventures au Desert</span>
              <br />
              <span className="text-foreground">depuis Marrakech</span>
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
              {language === "fr" 
                ? "Services de transport premium et excursions inoubliables au coeur du Maroc"
                : "Premium transport services and unforgettable excursions in the heart of Morocco"}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="#excursions"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full text-center hover:bg-primary/90 transition-all"
            >
              {language === "fr" ? "Voir les Excursions" : "View Excursions"}
            </Link>
            <button
              onClick={handleWhatsApp}
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              {language === "fr" ? "Contacter sur WhatsApp" : "Contact on WhatsApp"}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-border">
              <div className="text-2xl md:text-3xl font-bold text-primary">50+</div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {language === "fr" ? "Excursions" : "Excursions"}
              </div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-border">
              <div className="text-2xl md:text-3xl font-bold text-primary">5000+</div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {language === "fr" ? "Clients Satisfaits" : "Happy Clients"}
              </div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-border">
              <div className="text-2xl md:text-3xl font-bold text-primary">24/7</div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {language === "fr" ? "Disponibilite" : "Availability"}
              </div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-border">
              <div className="text-2xl md:text-3xl font-bold text-primary">98%</div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {language === "fr" ? "Satisfaction" : "Satisfaction"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
