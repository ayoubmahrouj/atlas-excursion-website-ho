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
    name: "James & Emma Thompson",
    location: "London, UK",
    rating: 5,
    text: {
      fr: "Nous avons reserve le desert d'Agafay au coucher du soleil. Une experience magique avec un service impeccable. Le vehicule etait luxueux et confortable.",
      en: "We booked the Agafay desert at sunset. A magical experience with impeccable service. The vehicle was luxurious and comfortable.",
    },
  },
  {
    name: "Marco Rossi",
    location: "Milan, Italy",
    rating: 5,
    text: {
      fr: "Transport VIP de l'aeroport a l'hotel, puis excursion privee aux cascades d'Ouzoud. Tout etait parfait du debut a la fin. Vraiment professionnel!",
      en: "VIP transport from airport to hotel, then private tour to Ouzoud waterfalls. Everything was perfect from start to finish. Truly professional!",
    },
  },
  {
    name: "Anna Kowalski",
    location: "Berlin, Germany",
    rating: 5,
    text: {
      fr: "Le meilleur service de transport a Marrakech! Mercedes luxueuse, chauffeur professionnel qui parle plusieurs langues. Service 5 etoiles!",
      en: "The best transport service in Marrakech! Luxurious Mercedes, professional driver who speaks multiple languages. 5-star service!",
    },
  },
]

export function Reviews() {
  const { t, language } = useLanguage()

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              {language === "fr" ? "Temoignages" : "Testimonials"}
            </span>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-tight">
              {t("reviews.title")}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              5.0 / 500+ {language === "fr" ? "avis" : "reviews"}
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-background p-8 lg:p-10 border border-border hover:border-accent transition-all duration-500 card-glow"
            >
              <Quote className="w-10 h-10 text-accent/30 mb-6" />
              
              <p className="text-lg leading-relaxed mb-8">
                &ldquo;{language === "fr" ? review.text.fr : review.text.en}&rdquo;
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <div className="font-medium">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
                <div className="flex gap-0.5">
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
