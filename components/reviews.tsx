"use client"

import { useLanguage } from "@/lib/language-context"
import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Sophie Martin",
    location: "Paris, France",
    rating: 5,
    text: {
      fr: "Une expérience exceptionnelle ! Le chauffeur était très professionnel et le véhicule impeccable. Je recommande vivement Atlas Excursion Tours.",
      en: "An exceptional experience! The driver was very professional and the vehicle immaculate. I highly recommend Atlas Excursion Tours.",
    },
  },
  {
    name: "James Wilson",
    location: "London, UK",
    rating: 5,
    text: {
      fr: "Service VIP parfait pour notre voyage à Marrakech. L'excursion au désert d'Agafay était magique. Merci pour ce moment inoubliable !",
      en: "Perfect VIP service for our trip to Marrakech. The Agafay desert excursion was magical. Thank you for this unforgettable moment!",
    },
  },
  {
    name: "Maria Garcia",
    location: "Madrid, Spain",
    rating: 5,
    text: {
      fr: "Transfert aéroport impeccable et excursion à Essaouira merveilleuse. L'équipe est très attentive et professionnelle.",
      en: "Impeccable airport transfer and wonderful Essaouira excursion. The team is very attentive and professional.",
    },
  },
  {
    name: "Hans Mueller",
    location: "Berlin, Germany",
    rating: 5,
    text: {
      fr: "Service de première classe ! Les véhicules sont luxueux et les chauffeurs connaissent parfaitement la région. Excellent rapport qualité-prix.",
      en: "First class service! The vehicles are luxurious and the drivers know the region perfectly. Excellent value for money.",
    },
  },
]

export function Reviews() {
  const { language, t } = useLanguage()

  return (
    <section id="reviews" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#C9A227]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#C9A227]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 gold-text-glow">
            {t("reviews.title")}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t("reviews.subtitle")}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mt-6" />
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="gold-border rounded-xl p-8 bg-black/50 gold-glow-hover transition-all duration-500"
            >
              {/* Quote Icon */}
              <Quote className="h-10 w-10 text-[#C9A227]/30 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#C9A227] text-[#C9A227]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-white/80 text-lg mb-6 leading-relaxed">
                {review.text[language]}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A227] to-[#B8860B] flex items-center justify-center text-black font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                  <p className="text-white/50 text-sm">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
