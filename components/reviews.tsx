"use client"

import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const reviews = [
  {
    name: "Sophie Martin",
    location: "Paris, France",
    rating: 5,
    text: {
      fr: "Excellent service! Notre chauffeur etait ponctuel, professionnel et tres agreable. L'excursion a Essaouira etait parfaite. Je recommande vivement!",
      en: "Excellent service! Our driver was punctual, professional and very pleasant. The trip to Essaouira was perfect. Highly recommend!",
    },
  },
  {
    name: "Jean-Pierre Dubois",
    location: "Lyon, France",
    rating: 5,
    text: {
      fr: "Nous avons reserve le desert d'Agafay au coucher du soleil. Une experience magique avec un service impeccable. Mercedes tres confortable.",
      en: "We booked the Agafay desert at sunset. A magical experience with impeccable service. Very comfortable Mercedes.",
    },
  },
  {
    name: "Marie Lefevre",
    location: "Bruxelles, Belgique",
    rating: 5,
    text: {
      fr: "Transport VIP de l'aeroport a l'hotel, puis excursion privee aux cascades d'Ouzoud. Tout etait parfait du debut a la fin!",
      en: "VIP transport from airport to hotel, then private tour to Ouzoud waterfalls. Everything was perfect from start to finish!",
    },
  },
  {
    name: "Thomas Schmidt",
    location: "Berlin, Germany",
    rating: 5,
    text: {
      fr: "Service de qualite superieure. Le chauffeur parlait francais et anglais parfaitement. Excursion dans la vallee de l'Ourika inoubliable.",
      en: "Superior quality service. The driver spoke French and English perfectly. Unforgettable trip to the Ourika Valley.",
    },
  },
  {
    name: "Isabella Rossi",
    location: "Roma, Italia",
    rating: 5,
    text: {
      fr: "Tres bon rapport qualite-prix. Le vehicule etait luxueux et propre. Notre excursion a Ouarzazate etait fantastique!",
      en: "Great value for money. The vehicle was luxurious and clean. Our excursion to Ouarzazate was fantastic!",
    },
  },
  {
    name: "Carlos Rodriguez",
    location: "Madrid, Espana",
    rating: 5,
    text: {
      fr: "Le meilleur service de transport a Marrakech! Chauffeur professionnel qui parle plusieurs langues. Une experience inoubliable!",
      en: "The best transport service in Marrakech! Professional driver who speaks multiple languages. An unforgettable experience!",
    },
  },
]

export function Reviews() {
  const { language } = useLanguage()

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Temoignages" : "Testimonials"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {language === "fr" ? "Temoignages de nos Clients" : "Client Testimonials"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Ce que nos clients disent de nos services"
              : "What our clients say about our services"}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-secondary rounded-3xl p-8 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Review text */}
              <p className="text-foreground mb-6 leading-relaxed">
                &ldquo;{language === "fr" ? review.text.fr : review.text.en}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-bold text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
