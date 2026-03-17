"use client"

import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const reviews = [
  {
    name: "Sophie L.",
    location: "Paris, France",
    rating: 5,
    text: {
      fr: "Service exceptionnel! Notre chauffeur etait ponctuel, professionnel et tres agreable. L'excursion a Essaouira etait parfaite.",
      en: "Exceptional service! Our driver was punctual, professional and very pleasant. The trip to Essaouira was perfect.",
    },
  },
  {
    name: "James & Emma T.",
    location: "London, UK",
    rating: 5,
    text: {
      fr: "Nous avons reserve le desert d'Agafay au coucher du soleil. Une experience magique avec un service impeccable. Hautement recommande!",
      en: "We booked the Agafay desert at sunset. A magical experience with impeccable service. Highly recommended!",
    },
  },
  {
    name: "Marco R.",
    location: "Milan, Italy",
    rating: 5,
    text: {
      fr: "Transport VIP de l'aeroport a l'hotel, puis excursion privee aux cascades d'Ouzoud. Tout etait parfait du debut a la fin.",
      en: "VIP transport from airport to hotel, then private tour to Ouzoud waterfalls. Everything was perfect from start to finish.",
    },
  },
  {
    name: "Anna K.",
    location: "Berlin, Germany",
    rating: 5,
    text: {
      fr: "Le meilleur service de transport a Marrakech! Vehicule luxueux, chauffeur professionnel. Je recommande sans hesitation.",
      en: "The best transport service in Marrakech! Luxurious vehicle, professional driver. I recommend without hesitation.",
    },
  },
]

export function Reviews() {
  const { t, language } = useLanguage()

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-24">
          <div>
            <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
              {language === "fr" ? "Temoignages" : "Testimonials"}
            </span>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-[-0.02em]">
              {t("reviews.title")}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-lg">
            {t("reviews.subtitle")}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-card p-8 lg:p-10 border border-border hover:border-foreground transition-colors"
            >
              <Quote className="w-10 h-10 text-accent mb-6" />
              
              <p className="text-lg leading-relaxed mb-8">
                {language === "fr" ? review.text.fr : review.text.en}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <div className="font-medium">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
