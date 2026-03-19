"use client"

import Image from "next/image"
import { ArrowUpRight, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  {
    id: "agafay",
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80",
    duration: "6h",
    price: 85,
  },
  {
    id: "ourika",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    duration: "5h",
    price: 65,
  },
  {
    id: "ouzoud",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
    duration: "8h",
    price: 95,
  },
  {
    id: "essaouira",
    image: "https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=800&q=80",
    duration: "10h",
    price: 120,
  },
  {
    id: "atlas",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80",
    duration: "7h",
    price: 75,
  },
  {
    id: "ouarzazate",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800&q=80",
    duration: "12h",
    price: 150,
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
    <section id="excursions" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="gold-line mb-6" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            {language === "fr" ? "Nos Destinations" : "Our Destinations"}
          </span>
          <h2 className="font-display text-4xl lg:text-6xl xl:text-7xl mt-4 tracking-tight">
            {t("excursions.title")}
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg leading-relaxed mt-6">
            {t("excursions.subtitle")}
          </p>
        </div>

        {/* Excursions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {excursions.map((excursion, index) => (
            <article
              key={excursion.id}
              className="group cursor-pointer hover-lift"
              onClick={() => handleWhatsApp(excursion.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-6 parallax-container">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-background px-4 py-2 shadow-lg">
                  <span className="text-lg font-medium">{excursion.price}<span className="text-sm text-muted-foreground ml-0.5">&#8364;</span></span>
                </div>
                
                {/* Hover Arrow */}
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-background flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <ArrowUpRight className="w-6 h-6" />
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-background/90 backdrop-blur-sm px-3 py-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">{excursion.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-display text-2xl lg:text-3xl group-hover:text-accent transition-colors">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                <p className="text-muted-foreground leading-relaxed line-clamp-2">
                  {t(`excursion.${excursion.id}.desc`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
