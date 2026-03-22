"use client"

import Image from "next/image"
import { MessageCircle, Clock, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  {
    id: "agafay",
    image: "/excursions/agafay.jpg",
    duration: "6h",
    price: "65",
  },
  {
    id: "ourika",
    image: "/excursions/ourika.jpg",
    duration: "5h",
    price: "50",
  },
  {
    id: "ouzoud",
    image: "/excursions/ouzoud.jpg",
    duration: "8h",
    price: "75",
  },
  {
    id: "essaouira",
    image: "/excursions/essaouira.jpg",
    duration: "10h",
    price: "100",
  },
  {
    id: "atlas",
    image: "/excursions/atlas.jpg",
    duration: "7h",
    price: "60",
  },
  {
    id: "ouarzazate",
    image: "/excursions/ouarzazate.jpg",
    duration: "12h",
    price: "120",
  },
  {
    id: "balloon",
    image: "/excursions/balloon.jpg",
    duration: "3h",
    price: "180",
  },
  {
    id: "palmeraie",
    image: "/excursions/palmeraie.jpg",
    duration: "2h",
    price: "40",
  },
]

export function Excursions() {
  const { t, language } = useLanguage()

  const handleWhatsApp = (excursionId: string) => {
    const message = t(`excursion.${excursionId}.whatsapp`)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="excursions" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            {language === "fr" ? "Excursions Populaires" : "Popular Excursions"}
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-lg">
            {language === "fr" 
              ? "Decouvrez les merveilles du Maroc avec nos excursions privees"
              : "Discover the wonders of Morocco with our private excursions"}
          </p>
        </div>

        {/* Excursions List */}
        <div className="space-y-10">
          {excursions.map((excursion, index) => (
            <article
              key={excursion.id}
              className="group bg-card rounded-3xl overflow-hidden border border-border/50 card-luxury animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image with overlay */}
              <div className="relative h-56 md:h-72 overflow-hidden">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover img-zoom"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                
                {/* Price badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold gold-glow">
                    {excursion.price} €
                  </span>
                </div>

                {/* Duration & Location */}
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <span className="flex items-center gap-1.5 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm text-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    {excursion.duration}
                  </span>
                  <span className="flex items-center gap-1.5 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm text-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    Marrakech
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-3">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                
                <p className="text-foreground/60 text-base md:text-lg mb-6 leading-relaxed">
                  {t(`excursion.${excursion.id}.desc`)}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleWhatsApp(excursion.id)}
                    className="flex-1 py-3.5 btn-gold flex items-center justify-center gap-2"
                  >
                    {language === "fr" ? "Reserver" : "Book Now"}
                  </button>
                  <button
                    onClick={() => handleWhatsApp(excursion.id)}
                    className="flex-1 py-3.5 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {language === "fr" ? "Reserver via WhatsApp" : "Book via WhatsApp"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
