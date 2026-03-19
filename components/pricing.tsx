"use client"

import { MessageCircle, Plane, Car, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Pricing() {
  const { t, language } = useLanguage()

  const handleWhatsApp = (service: string) => {
    const message = language === "fr" 
      ? `Bonjour, je souhaite reserver ${service} avec Atlas Excursion Tours.`
      : `Hello, I would like to book ${service} with Atlas Excursion Tours.`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const services = [
    {
      icon: Plane,
      title: language === "fr" ? "Transferts Aeroport" : "Airport Transfers",
      subtitle: language === "fr" ? "Ville" : "City",
      desc: language === "fr" 
        ? "Service de navette confortable depuis/vers l'aeroport de Marrakech Menara"
        : "Comfortable shuttle service to/from Marrakech Menara Airport",
      price: "250 MAD",
      features: language === "fr"
        ? ["Accueil personnalise", "Aide bagages", "Vehicule climatise", "Service ponctuel"]
        : ["Personal welcome", "Luggage assistance", "Air-conditioned", "Punctual service"],
    },
    {
      icon: Car,
      title: language === "fr" ? "Excursions Privees" : "Private Tours",
      subtitle: language === "fr" ? "Journee Complete" : "Full Day",
      desc: language === "fr"
        ? "Excursions privees avec chauffeur professionnel et vehicule premium"
        : "Private excursions with professional driver and premium vehicle",
      price: "800 MAD",
      popular: true,
      features: language === "fr"
        ? ["Chauffeur prive", "Vehicule Mercedes", "Itineraire flexible", "Eau offerte"]
        : ["Private driver", "Mercedes vehicle", "Flexible itinerary", "Free water"],
    },
    {
      icon: Sparkles,
      title: language === "fr" ? "Sur Mesure" : "Custom",
      subtitle: language === "fr" ? "Multi-jours" : "Multi-day",
      desc: language === "fr"
        ? "Circuit personnalise selon vos envies et votre planning"
        : "Customized itinerary according to your wishes and schedule",
      price: language === "fr" ? "Sur Devis" : "On Quote",
      features: language === "fr"
        ? ["Circuit sur mesure", "Multi-destinations", "Services VIP", "Conciergerie 24/7"]
        : ["Custom itinerary", "Multi-destinations", "VIP services", "24/7 concierge"],
    },
  ]

  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Pricing"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Des offres transparentes adaptees a tous les budgets"
              : "Transparent offers adapted to all budgets"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-6 border ${
                service.popular ? "border-primary" : "border-border"
              } card-hover`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium">
                  {language === "fr" ? "Populaire" : "Popular"}
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-4">
                {service.desc}
              </p>

              <div className="mb-6">
                <span className="text-3xl font-bold text-primary">{service.price}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleWhatsApp(service.title)}
                className={`w-full py-3 font-medium rounded-full flex items-center justify-center gap-2 transition-all ${
                  service.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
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
