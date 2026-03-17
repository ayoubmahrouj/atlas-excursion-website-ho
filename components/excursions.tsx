"use client"

import Image from "next/image"
import { ArrowUpRight, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  {
    id: "agafay",
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800",
    duration: "6h",
    price: 85,
  },
  {
    id: "ourika",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    duration: "5h",
    price: 65,
  },
  {
    id: "ouzoud",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800",
    duration: "8h",
    price: 95,
  },
  {
    id: "essaouira",
    image: "https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=800",
    duration: "10h",
    price: 120,
  },
  {
    id: "atlas",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800",
    duration: "7h",
    price: 75,
  },
  {
    id: "ouarzazate",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=800",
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
    <section id="excursions" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-24">
          <div>
            <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
              {language === "fr" ? "Nos Destinations" : "Our Destinations"}
            </span>
            <h2 className="font-display text-4xl lg:text-6xl xl:text-7xl mt-4 tracking-[-0.02em]">
              {t("excursions.title")}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-lg leading-relaxed">
            {t("excursions.subtitle")}
          </p>
        </div>

        {/* Excursions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {excursions.map((excursion) => (
            <article
              key={excursion.id}
              className="group cursor-pointer"
              onClick={() => handleWhatsApp(excursion.id)}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <Image
                  src={excursion.image}
                  alt={t(`excursion.${excursion.id}.name`)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-background px-4 py-2">
                  <span className="text-sm font-medium">{excursion.price}&#8364;</span>
                </div>
                {/* Arrow */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{excursion.duration}</span>
                </div>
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
