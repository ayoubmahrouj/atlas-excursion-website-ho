"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Clock, MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  {
    id: "agafay",
    image: "https://images.unsplash.com/photo-1531952846219-65429b55e594?q=80&w=2070",
    duration: "8h",
    price: "800 MAD",
  },
  {
    id: "ourika",
    image: "https://images.unsplash.com/photo-1570128475767-713a72c79f45?q=80&w=2070",
    duration: "6h",
    price: "500 MAD",
  },
  {
    id: "ouzoud",
    image: "https://images.unsplash.com/photo-1596636501516-2141c36df58f?q=80&w=2070",
    duration: "10h",
    price: "700 MAD",
  },
  {
    id: "essaouira",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070",
    duration: "12h",
    price: "900 MAD",
  },
  {
    id: "atlas",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070",
    duration: "8h",
    price: "600 MAD",
  },
  {
    id: "ouarzazate",
    image: "https://images.unsplash.com/photo-1548018560-c7196e91af93?q=80&w=2070",
    duration: "14h",
    price: "1200 MAD",
  },
  {
    id: "balloon",
    image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=2070",
    duration: "4h",
    price: "1500 MAD",
  },
  {
    id: "palmeraie",
    image: "https://images.unsplash.com/photo-1498814117408-5e1421a54d78?q=80&w=2070",
    duration: "3h",
    price: "400 MAD",
  },
]

export function Excursions() {
  const { t } = useLanguage()

  return (
    <section id="excursions" className="py-24 bg-black relative">
      {/* Subtle gold gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#C9A227]/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 gold-text-glow">
            {t("excursions.title")}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t("excursions.subtitle")}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mt-6" />
        </div>

        {/* Excursions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {excursions.map((excursion) => (
            <ExcursionCard key={excursion.id} excursion={excursion} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExcursionCard({ excursion }: { excursion: typeof excursions[0] }) {
  const { t } = useLanguage()
  
  const whatsappMessage = t(`excursion.${excursion.id}.whatsapp`)
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="group relative gold-border rounded-lg overflow-hidden bg-[#0B0B0B] gold-glow-hover transition-all duration-500">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={excursion.image}
          alt={t(`excursion.${excursion.id}.name`)}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent" />
        
        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-[#C9A227] text-black px-3 py-1 rounded-full text-sm font-semibold">
          {t("excursions.from")} {excursion.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#C9A227] transition-colors">
          {t(`excursion.${excursion.id}.name`)}
        </h3>
        <p className="text-white/60 text-sm mb-4 line-clamp-2">
          {t(`excursion.${excursion.id}.desc`)}
        </p>

        {/* Duration */}
        <div className="flex items-center text-white/50 text-sm mb-4">
          <Clock className="h-4 w-4 mr-2 text-[#C9A227]" />
          {t("excursions.duration")}: {excursion.duration}
        </div>

        {/* Book Button */}
        <Button
          asChild
          className="w-full bg-transparent border border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-black transition-all duration-300"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            {t("excursions.book")}
          </a>
        </Button>
      </div>
    </div>
  )
}
