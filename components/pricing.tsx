"use client"

import { MessageCircle, Plane, Car, Sparkles, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Pricing() {
  const { language } = useLanguage()

  const handleWhatsApp = (service: string) => {
    const message = language === "fr" 
      ? `Bonjour, je souhaite réserver ${service} avec Atlas Excursion Tours.`
      : `Hello, I would like to book ${service} with Atlas Excursion Tours.`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const services = [
    {
      icon: Plane,
      title: language === "fr" ? "Transferts Aéroport ⇆ Ville" : "Airport ⇆ City Transfers",
      desc: language === "fr" 
        ? "Service de navette confortable depuis/vers l'aéroport de Marrakech Menara"
        : "Comfortable shuttle service to/from Marrakech Menara Airport",
      prices: [
        { persons: "1-4", price: "25" },
        { persons: "5-7", price: "35" },
        { persons: "8-16", price: "50" },
      ],
      features: language === "fr"
        ? ["Accueil personnalisé", "Aide bagages", "Véhicule climatisé", "Service 24/7"]
        : ["Personal welcome", "Luggage assistance", "Air-conditioned", "24/7 service"],
    },
    {
      icon: Car,
      title: language === "fr" ? "Excursions Journée Complète" : "Full Day Excursions",
      desc: language === "fr"
        ? "Excursions privées avec chauffeur professionnel et véhicule premium"
        : "Private excursions with professional driver and premium vehicle",
      prices: [
        { persons: "1-4", price: "80" },
        { persons: "5-7", price: "100" },
        { persons: "8-16", price: "150" },
      ],
      popular: true,
      features: language === "fr"
        ? ["Chauffeur privé", "Véhicule Mercedes", "Itinéraire flexible", "Eau offerte"]
        : ["Private driver", "Mercedes vehicle", "Flexible itinerary", "Free water"],
    },
    {
      icon: Sparkles,
      title: language === "fr" ? "Circuit Sur Mesure" : "Custom Tours",
      desc: language === "fr"
        ? "Circuit personnalisé multi-jours selon vos envies"
        : "Multi-day customized itinerary according to your wishes",
      prices: [
        { persons: "1-4", price: language === "fr" ? "Devis" : "Quote" },
        { persons: "5-7", price: language === "fr" ? "Devis" : "Quote" },
        { persons: "8-16", price: language === "fr" ? "Devis" : "Quote" },
      ],
      features: language === "fr"
        ? ["Circuit sur mesure", "Multi-destinations", "Services VIP", "Conciergerie 24/7"]
        : ["Custom itinerary", "Multi-destinations", "VIP services", "24/7 concierge"],
    },
  ]

  return (
    <section id="tarifs" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            {language === "fr" ? "Nos Tarifs Détaillés" : "Our Detailed Pricing"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Des offres transparentes adaptées à la taille de votre groupe"
              : "Transparent offers adapted to your group size"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-medium text-foreground text-lg">{service.title}</h3>
              </div>

              <p className="text-muted-foreground text-sm mb-6">
                {service.desc}
              </p>

              {/* Price Table */}
              <div className="bg-secondary/50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Users className="w-4 h-4" />
                  <span>{language === "fr" ? "Prix par groupe" : "Price per group"}</span>
                </div>
                <div className="space-y-2">
                  {service.prices.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.persons} {language === "fr" ? "pers." : "pers."}</span>
                      <span className="font-semibold text-primary">
                        {typeof item.price === "string" && isNaN(Number(item.price)) 
                          ? item.price 
                          : `${item.price} €`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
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
                {language === "fr" ? "Réserver" : "Book Now"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
