"use client"

import Image from "next/image"
import { MessageCircle, Clock, MapPin, Star } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  { id: "agafay", image: "/excursions/agafay-5.jpg", duration: "6h", price: "65" },
  { id: "ourika", image: "/excursions/ourika.jpg", duration: "5h", price: "50" },
  { id: "ouzoud", image: "/excursions/ouzoud.jpg", duration: "8h", price: "75" },
  { id: "essaouira", image: "/excursions/essaouira.jpg", duration: "10h", price: "100" },
  { id: "atlas", image: "/excursions/atlas.jpg", duration: "7h", price: "60" },
  { id: "ouarzazate", image: "/excursions/ouarzazate.jpg", duration: "12h", price: "120" },
  { id: "balloon", image: "/excursions/balloon.jpg", duration: "3h", price: "180" },
  { id: "palmeraie", image: "/excursions/palmeraie.jpg", duration: "2h", price: "40" },
]

export function Excursions() {
  const { t, language } = useLanguage()

  const handleWhatsApp = (excursionId: string) => {
    const message = t(`excursion.${excursionId}.whatsapp`)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="excursions" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Nos Meilleures Excursions" : "Our Best Excursions"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {language === "fr" ? "Excursions Populaires" : "Popular Excursions"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Decouvrez les merveilles du Maroc avec nos excursions privees"
              : "Discover the wonders of Morocco with our private excursions"}
          </p>
        </div>

        {/* Excursions List */}
        <div className="space-y-12 max-w-6xl mx-auto">
          {excursions.map((excursion, index) => (
            <article
              key={excursion.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-white rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              {/* Image */}
              <div className="relative w-full lg:w-1/2 h-72 md:h-80 lg:h-[400px]">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover"
                />
                {/* Price Badge */}
                <div className="absolute top-5 left-5 bg-primary text-white px-4 py-2 rounded-xl font-bold text-lg shadow-lg">
                  {excursion.price}€
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                
                {/* Rating & Meta */}
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-5 h-5" />
                    {excursion.duration}
                  </span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    Marrakech
                  </span>
                </div>
                
                {/* Description */}
                <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed">
                  {t(`excursion.${excursion.id}.desc`)}
                </p>

                {/* Button */}
                <div>
                  <button
                    onClick={() => handleWhatsApp(excursion.id)}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-md"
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
