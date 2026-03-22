"use client"

import Image from "next/image"
import { useState } from "react"
import { MessageCircle, Clock, MapPin, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  { 
    id: "agafay", 
    images: [
      "/excursions/agafay-5.jpg",
      "/excursions/agafay-1.jpg", 
      "/excursions/agafay-2.jpg",
      "/excursions/agafay-3.jpg",
      "/excursions/agafay-4.jpg",
    ],
    duration: "6h", 
    price: "65" 
  },
  { 
    id: "ourika", 
    images: [
      "/excursions/ourika-1.jpg",
      "/excursions/ourika-2.jpg",
      "/excursions/ourika-3.jpg",
      "/excursions/ourika-4.jpg",
      "/excursions/ourika-5.jpg",
      "/excursions/ourika-6.jpg",
      "/excursions/ourika-7.jpg",
      "/excursions/ourika-8.jpg",
      "/excursions/ourika-9.jpg",
    ], 
    duration: "5h", 
    price: "50" 
  },
  { 
    id: "ouzoud", 
    images: [
      "/excursions/ouzoud-1.jpg",
      "/excursions/ouzoud-2.jpg",
      "/excursions/ouzoud-3.jpg",
      "/excursions/ouzoud-4.jpg",
      "/excursions/ouzoud-5.jpg",
      "/excursions/ouzoud-6.jpg",
    ], 
    duration: "8h", 
    price: "75" 
  },
  { 
    id: "essaouira", 
    images: [
      "/excursions/essaouira-1.jpg",
      "/excursions/essaouira-2.jpg",
      "/excursions/essaouira-3.jpg",
      "/excursions/essaouira-4.jpg",
      "/excursions/essaouira-5.jpg",
    ], 
    duration: "10h", 
    price: "100" 
  },
  { 
    id: "imlil", 
    images: [
      "/excursions/imlil-1.jpg",
      "/excursions/imlil-2.jpg",
      "/excursions/imlil-3.jpg",
      "/excursions/imlil-4.jpg",
      "/excursions/imlil-5.jpg",
      "/excursions/imlil-6.jpg",
    ], 
    duration: "6h", 
    price: "55" 
  },
  { 
    id: "merzouga", 
    images: [
      "/excursions/merzouga-1.jpg",
      "/excursions/merzouga-2.jpg",
      "/excursions/merzouga-3.jpg",
      "/excursions/merzouga-4.jpg",
      "/excursions/merzouga-5.jpg",
      "/excursions/merzouga-6.jpg",
      "/excursions/merzouga-7.jpg",
      "/excursions/merzouga-8.jpg",
      "/excursions/merzouga-9.jpg",
      "/excursions/merzouga-10.jpg",
      "/excursions/merzouga-11.jpg",
      "/excursions/merzouga-12.jpg",
    ], 
    duration: "2-3 jours", 
    price: "180" 
  },
  { 
    id: "ouarzazate", 
    images: [
      "/excursions/ouarzazate-5.jpg",
      "/excursions/ouarzazate-1.jpg",
      "/excursions/ouarzazate-2.jpg",
      "/excursions/ouarzazate-3.jpg",
      "/excursions/ouarzazate-4.jpg",
      "/excursions/ouarzazate-6.jpg",
    ], 
    duration: "12h", 
    price: "120" 
  },
  { id: "balloon", images: ["/excursions/balloon.jpg"], duration: "3h", price: "180" },
  { id: "palmeraie", images: ["/excursions/palmeraie.jpg"], duration: "2h", price: "40" },
]

function ImageGallery({ images, alt }: { images: string[], alt: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="relative w-full h-full group">
      <Image
        src={images[currentIndex]}
        alt={alt}
        fill
        className="object-cover transition-opacity duration-300"
      />
      
      {images.length > 1 && (
        <>
          {/* Navigation Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'bg-white w-6' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>

          {/* Image Counter */}
          <div className="absolute top-5 right-5 bg-black/50 text-white text-sm px-3 py-1 rounded-full">
            {currentIndex + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  )
}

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
              {/* Image Gallery */}
              <div className="relative w-full lg:w-1/2 h-72 md:h-80 lg:h-[400px]">
                <ImageGallery 
                  images={excursion.images} 
                  alt={t(`excursion.${excursion.id}.name`)} 
                />
                {/* Price Badge */}
                <div className="absolute top-5 left-5 bg-primary text-white px-4 py-2 rounded-xl font-bold text-lg shadow-lg z-10">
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
