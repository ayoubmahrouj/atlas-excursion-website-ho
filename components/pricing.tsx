"use client"

import { MessageCircle, Plane, Car, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Pricing() {
  const { language } = useLanguage()

  const handleWhatsApp = (service: string) => {
    const message = language === "fr" 
      ? `Bonjour, je souhaite reserver ${service} avec Atlas Excursion Tours.`
      : `Hello, I would like to book ${service} with Atlas Excursion Tours.`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const services = [
    {
      icon: Plane,
      title: language === "fr" ? "Transferts Aeroport" : "Airport Transfers",
      desc: language === "fr" 
        ? "Service de navette confortable depuis/vers l'aeroport de Marrakech Menara"
        : "Comfortable shuttle service to/from Marrakech Menara Airport",
      features: language === "fr"
        ? ["Accueil personnalise", "Aide bagages", "Vehicule climatise", "Service 24/7"]
        : ["Personal welcome", "Luggage assistance", "Air-conditioned", "24/7 service"],
      price: "20",
      priceLabel: language === "fr" ? "A partir de" : "From",
    },
    {
      icon: Car,
      title: language === "fr" ? "Excursions Privees" : "Private Tours",
      desc: language === "fr"
        ? "Excursions privees avec chauffeur professionnel et vehicule premium"
        : "Private excursions with professional driver and premium vehicle",
      features: language === "fr"
        ? ["Chauffeur prive", "Vehicule Mercedes", "Itineraire flexible", "Eau offerte"]
        : ["Private driver", "Mercedes vehicle", "Flexible itinerary", "Free water"],
      price: "80",
      priceLabel: language === "fr" ? "A partir de" : "From",
      popular: true,
    },
    {
      icon: Sparkles,
      title: language === "fr" ? "Tours Marrakech" : "Marrakech Tours",
      desc: language === "fr"
        ? "Circuit personnalise multi-jours selon vos envies"
        : "Multi-day customized itinerary according to your wishes",
      features: language === "fr"
        ? ["Circuit sur mesure", "Multi-destinations", "Services VIP", "Conciergerie 24/7"]
        : ["Custom itinerary", "Multi-destinations", "VIP services", "24/7 concierge"],
      price: "120",
      priceLabel: language === "fr" ? "A partir de" : "From",
    },
  ]

  return (
    <section id="tarifs" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            {language === "fr" ? "Nos Tarifs Premium" : "Our Premium Prices"}
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-lg">
            {language === "fr" 
              ? "Des offres transparentes pour un service d'excellence"
              : "Transparent offers for excellent service"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-3xl p-8 border card-luxury animate-fade-in-up ${
                service.popular ? "border-primary gold-glow" : "border-border/50"
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-5 py-1.5 rounded-full text-sm font-medium">
                  {language === "fr" ? "Populaire" : "Popular"}
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-medium text-foreground mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-foreground/60 text-sm mb-6 leading-relaxed">
                {service.desc}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-sm text-foreground/50">{service.priceLabel}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">{service.price}</span>
                  <span className="text-xl text-primary">€</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-foreground/70">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleWhatsApp(service.title)}
                className={`w-full py-3.5 font-medium rounded-full flex items-center justify-center gap-2 transition-all ${
                  service.popular
                    ? "btn-gold"
                    : "btn-outline-gold"
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                {language === "fr" ? "Reserver" : "Book Now"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
