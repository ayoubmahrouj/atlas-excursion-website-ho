"use client"

import Image from "next/image"
import { MessageCircle, Clock, MapPin, Star } from "lucide-react"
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
    <section id="excursions" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            {language === "fr" ? "NOS MEILLEURES EXCURSIONS" : "OUR BEST EXCURSIONS"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            {language === "fr" ? "Excursions Populaires" : "Popular Excursions"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Decouvrez les merveilles du Maroc avec nos excursions privees"
              : "Discover the wonders of Morocco with our private excursions"}
          </p>
        </div>

        {/* Excursions List - Alternating Layout */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {excursions.map((excursion, index) => (
            <article
              key={excursion.id}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image */}
              <div className="relative w-full md:w-2/5 h-56 md:h-auto md:min-h-[280px]">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover"
                />
                {/* Price badge */}
                <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1.5 rounded-lg font-bold text-sm">
                  {excursion.price}€
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-2">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                
                {/* Rating & Meta */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {excursion.duration}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    Marrakech
                  </span>
                </div>
                
                <p className="text-muted-foreground text-sm md:text-base mb-5 leading-relaxed line-clamp-3">
                  {t(`excursion.${excursion.id}.desc`)}
                </p>

                {/* Button */}
                <div>
                  <button
                    onClick={() => handleWhatsApp(excursion.id)}
                    className="px-6 py-3 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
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
