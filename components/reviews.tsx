"use client"

import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const reviews = [
  {
    name: "Sophie Laurent",
    location: "Paris, France",
    rating: 5,
    text: {
      fr: "Service exceptionnel! Notre chauffeur etait ponctuel, professionnel et tres agreable. L'excursion a Essaouira etait parfaite. Je recommande vivement Atlas Excursion!",
      en: "Exceptional service! Our driver was punctual, professional and very pleasant. The trip to Essaouira was perfect. I highly recommend Atlas Excursion!",
    },
  },
  {
    name: "James Thompson",
    location: "London, UK",
    rating: 5,
    text: {
      fr: "Nous avons reserve le desert d'Agafay au coucher du soleil. Une experience magique avec un service impeccable. Le vehicule Mercedes etait luxueux et confortable.",
      en: "We booked the Agafay desert at sunset. A magical experience with impeccable service. The Mercedes vehicle was luxurious and comfortable.",
    },
  },
  {
    name: "Marco Rossi",
    location: "Milan, Italy",
    rating: 5,
    text: {
      fr: "Transport VIP de l'aeroport a l'hotel, puis excursion privee aux cascades d'Ouzoud. Tout etait parfait du debut a la fin! Service 5 etoiles.",
      en: "VIP transport from airport to hotel, then private tour to Ouzoud waterfalls. Everything was perfect from start to finish! 5-star service.",
    },
  },
  {
    name: "Anna Muller",
    location: "Berlin, Germany",
    rating: 5,
    text: {
      fr: "Le meilleur service de transport a Marrakech! Mercedes luxueuse, chauffeur professionnel qui parle plusieurs langues. Une experience inoubliable!",
      en: "The best transport service in Marrakech! Luxurious Mercedes, professional driver who speaks multiple languages. An unforgettable experience!",
    },
  },
]

export function Reviews() {
  const { language } = useLanguage()

  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            {language === "fr" ? "Temoignages de nos Clients" : "Client Reviews"}
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-foreground/60 text-lg">5.0 / 500+ {language === "fr" ? "avis" : "reviews"}</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl p-8 border border-border/50 card-luxury animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-primary/30" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Review text */}
              <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
                {language === "fr" ? review.text.fr : review.text.en}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-lg">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">{review.name}</div>
                  <div className="text-sm text-foreground/50">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
