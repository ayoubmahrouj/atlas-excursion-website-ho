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
    price: "650 MAD",
  },
  {
    id: "ourika",
    image: "/excursions/ourika.jpg",
    duration: "5h",
    price: "500 MAD",
  },
  {
    id: "ouzoud",
    image: "/excursions/ouzoud.jpg",
    duration: "8h",
    price: "750 MAD",
  },
  {
    id: "essaouira",
    image: "/excursions/essaouira.jpg",
    duration: "10h",
    price: "1000 MAD",
  },
  {
    id: "atlas",
    image: "/excursions/atlas.jpg",
    duration: "7h",
    price: "600 MAD",
  },
  {
    id: "ouarzazate",
    image: "/excursions/ouarzazate.jpg",
    duration: "12h",
    price: "1200 MAD",
  },
]

export function Excursions() {
  const { t, language } = useLanguage()

  const handleWhatsApp = (excursionId: string) => {
    const message = t(`excursion.${excursionId}.whatsapp`)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <section id="excursions" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            {language === "fr" ? "Excursions Populaires" : "Popular Excursions"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Decouvrez les merveilles du Maroc avec nos excursions privees"
              : "Discover the wonders of Morocco with our private excursions"}
          </p>
        </div>

        {/* Excursions List */}
        <div className="space-y-8">
          {excursions.map((excursion) => (
            <article
              key={excursion.id}
              className="bg-card rounded-2xl overflow-hidden border border-border card-hover"
            >
              {/* Image */}
              <div className="relative h-48 md:h-64">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {excursion.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {excursion.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Marrakech
                  </span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-medium text-foreground mb-3">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                
                <p className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed">
                  {t(`excursion.${excursion.id}.desc`)}
                </p>

                <button
                  onClick={() => handleWhatsApp(excursion.id)}
                  className="w-full py-3 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  {language === "fr" ? "Reserver via WhatsApp" : "Book via WhatsApp"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
