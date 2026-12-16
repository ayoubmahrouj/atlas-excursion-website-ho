"use client"

import Image from "next/image"
import { useState } from "react"
import { MessageCircle, Star } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import type { Excursion, Localized } from "@/lib/content-types"

function ImageGallery({
  images,
  alt,
  price,
  badgePrivate,
  fromLabel,
}: {
  images: string[]
  alt: string
  price: string
  badgePrivate: string
  fromLabel: string
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const safeIndex = images.length > 0 ? Math.min(currentIndex, images.length - 1) : 0
  const currentImage = images[safeIndex]

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Main Image */}
      <div className="relative flex-1 rounded-2xl overflow-hidden min-h-[280px] md:min-h-[350px] bg-muted">
        {currentImage ? (
          <Image
            src={currentImage}
            alt={alt}
            fill
            className="object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
            Aucune image
          </div>
        )}

        {/* Private Badge - Top Left */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg">
            {badgePrivate}
          </div>
          <div className="bg-primary text-white px-4 py-2 rounded-xl shadow-lg">
            <span className="text-xs opacity-80 block">{fromLabel}</span>
            <span className="font-bold text-xl">{price}€</span>
          </div>
        </div>

        {/* Image Counter Badge - Bottom Right */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-black/70 text-white text-sm px-4 py-2 rounded-full font-medium backdrop-blur-sm">
            {safeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.slice(0, 5).map((img, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative w-[70px] h-[70px] md:w-[80px] md:h-[80px] rounded-xl overflow-hidden flex-shrink-0 transition-all duration-200 ${
                index === safeIndex
                  ? "ring-[3px] ring-primary shadow-lg scale-105"
                  : "opacity-60 hover:opacity-100"
              }`}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={img}
                alt={`${alt} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
          {images.length > 5 && (
            <button
              onClick={() => setCurrentIndex(5)}
              className="w-[70px] h-[70px] md:w-[80px] md:h-[80px] rounded-xl bg-black/60 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 hover:bg-black/80 transition-colors"
            >
              +{images.length - 5}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function pick(value: Localized, language: string): string {
  return language === "fr" ? value.fr : value.en
}

export function Excursions() {
  const { language, content } = useLanguage()
  const intro = content.excursionsIntro
  const activeExcursions = content.excursions.filter((item) => item.active)

  const handleWhatsApp = (excursion: Excursion) => {
    const name = pick(excursion.name, language)
    const message = language === "fr"
      ? `Bonjour, je souhaite réserver l'excursion ${name} avec ${content.site.brand}.`
      : `Hello, I would like to book the ${name} excursion with ${content.site.brand}.`
    window.open(`https://wa.me/${content.site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="excursions" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-green-600 text-white text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {pick(intro.badge, language)}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {pick(intro.title, language)}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {pick(intro.subtitle, language)}
          </p>
        </div>

        {/* Excursions List */}
        <div className="space-y-12 max-w-6xl mx-auto">
          {activeExcursions.map((excursion, index) => (
            <article
              key={excursion.id}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} bg-white rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              {/* Image Gallery */}
              <div className="relative w-full lg:w-1/2 p-4 md:p-5">
                <ImageGallery
                  images={excursion.images}
                  alt={pick(excursion.name, language)}
                  price={excursion.price}
                  badgePrivate={pick(intro.badgePrivate, language)}
                  fromLabel={pick(intro.fromLabel, language)}
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {pick(excursion.name, language)}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed">
                  {pick(excursion.desc, language)}
                </p>

                {/* Button */}
                <div>
                  <button
                    onClick={() => handleWhatsApp(excursion)}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-semibold rounded-full hover:brightness-110 transition-all shadow-md"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {pick(intro.bookLabel, language)}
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
