"use client"

import Image from "next/image"
import { useState } from "react"
import { MessageCircle, Star } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

const excursions = [
  { 
    id: "essaouira", 
    images: [
      "/excursions/essaouira-1.jpg",
      "/excursions/essaouira-2.jpg",
      "/excursions/essaouira-3.jpg",
      "/excursions/essaouira-4.jpg",
      "/excursions/essaouira-5.jpg",
    ], 
    price: "130" 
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
    price: "130" 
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
    price: "80" 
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
    price: "85" 
  },
  { 
    id: "ouirgane", 
    images: [
      "/excursions/ouirgane-1.jpg",
      "/excursions/ouirgane-2.jpg",
      "/excursions/ouirgane-3.jpg",
      "/excursions/ouirgane-4.jpg",
      "/excursions/ouirgane-5.jpg",
      "/excursions/ouirgane-6.jpg",
      "/excursions/ouirgane-7.jpg",
    ], 
    price: "85" 
  },
  { 
    id: "3vallees", 
    images: [
      "/excursions/ourika-1.jpg",
      "/excursions/ouirgane-3.jpg",
      "/excursions/imlil-3.jpg",
    ], 
    price: "150" 
  },
  { 
    id: "agafay", 
    images: [
      "/excursions/agafay-5.jpg",
      "/excursions/agafay-1.jpg", 
      "/excursions/agafay-2.jpg",
      "/excursions/agafay-3.jpg",
      "/excursions/agafay-4.jpg",
    ],
    price: "75" 
  },
  { id: "palmeraie", images: ["/excursions/palmeraie.jpg"], price: "50" },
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
    price: "120" 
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
    price: "180" 
  },
]

function ImageGallery({ images, alt, price, language }: { images: string[], alt: string, price: string, language: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Main Image */}
      <div className="relative flex-1 rounded-2xl overflow-hidden min-h-[280px] md:min-h-[350px]">
        <Image
          src={images[currentIndex]}
          alt={alt}
          fill
          className="object-cover transition-opacity duration-300"
        />
        
        {/* Private Badge - Top Left */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg">
            {language === "fr" ? "Prive" : "Private"}
          </div>
          <div className="bg-primary text-white px-4 py-2 rounded-xl shadow-lg">
            <span className="text-xs opacity-80 block">{language === "fr" ? "A partir de" : "From"}</span>
            <span className="font-bold text-xl">{price}€</span>
          </div>
        </div>
        
        {/* Image Counter Badge - Bottom Right */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-black/70 text-white text-sm px-4 py-2 rounded-full font-medium backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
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
                index === currentIndex 
                  ? 'ring-[3px] ring-primary shadow-lg scale-105' 
                  : 'opacity-60 hover:opacity-100'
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
          <div className="inline-block bg-green-600 text-white text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Excursions Privees" : "Private Excursions"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {language === "fr" ? "Excursions Privees" : "Private Excursions"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Transport prive jusqu'a 4 personnes - Pas de ramassage partage"
              : "Private transport for up to 4 people - No shared pickup"}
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
              <div className="relative w-full lg:w-1/2 p-4 md:p-5">
                <ImageGallery 
                  images={excursion.images} 
                  alt={t(`excursion.${excursion.id}.name`)}
                  price={excursion.price}
                  language={language}
                />
              </div>

{/* Content */}
              <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t(`excursion.${excursion.id}.name`)}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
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
                    {language === "fr" ? "Reserver sur WhatsApp" : "Book on WhatsApp"}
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
