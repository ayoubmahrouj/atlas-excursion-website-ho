"use client"

import { ArrowRight, Check, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Pricing() {
  const { t, language } = useLanguage()

  const handleWhatsApp = () => {
    const message = t("pricing.whatsapp")
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const plans = [
    {
      name: t("pricing.airport.title"),
      price: "25",
      currency: "EUR",
      desc: t("pricing.airport.desc"),
      features: language === "fr" 
        ? ["Accueil personnalise", "Aide bagages", "Vehicule climatise", "Trajet direct"]
        : ["Personal welcome", "Luggage help", "Air-conditioned", "Direct transfer"],
    },
    {
      name: t("pricing.tours.title"),
      price: "80",
      currency: "EUR",
      desc: t("pricing.tours.desc"),
      popular: true,
      features: language === "fr"
        ? ["Chauffeur prive", "Vehicule premium", "Itineraire flexible", "Guide local inclus"]
        : ["Private driver", "Premium vehicle", "Flexible route", "Local guide included"],
    },
    {
      name: t("pricing.custom.title"),
      price: language === "fr" ? "Devis" : "Quote",
      desc: t("pricing.custom.desc"),
      features: language === "fr"
        ? ["Circuit sur mesure", "Multi-jours", "Services VIP", "Conciergerie 24/7"]
        : ["Custom itinerary", "Multi-day", "VIP services", "24/7 concierge"],
    },
  ]

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-24">
          <div className="gold-line mx-auto mb-6" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
            {language === "fr" ? "Tarification Transparente" : "Transparent Pricing"}
          </span>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-tight">
            {t("pricing.title")}
          </h2>
          <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
            {t("pricing.subtitle")}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 lg:p-10 transition-all duration-500 hover-lift ${
                plan.popular 
                  ? "bg-foreground text-background border-2 border-foreground" 
                  : "bg-background border border-border hover:border-foreground"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-5 py-1.5 text-xs font-medium tracking-[0.15em] uppercase flex items-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  {language === "fr" ? "Populaire" : "Popular"}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium tracking-wide">{plan.name}</h3>
                  <p className={`text-sm mt-2 leading-relaxed ${plan.popular ? "text-background/70" : "text-muted-foreground"}`}>
                    {plan.desc}
                  </p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-current/10">
                  {plan.currency ? (
                    <>
                      <span className="font-display text-5xl lg:text-6xl number-display">{plan.price}</span>
                      <span className={`text-lg ${plan.popular ? "text-background/70" : "text-muted-foreground"}`}>{plan.currency}</span>
                    </>
                  ) : (
                    <span className="font-display text-3xl lg:text-4xl">{plan.price}</span>
                  )}
                </div>

                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className={`w-5 h-5 flex items-center justify-center ${plan.popular ? "bg-accent" : "bg-accent/10"}`}>
                        <Check className={`w-3 h-3 ${plan.popular ? "text-accent-foreground" : "text-accent"}`} />
                      </div>
                      <span className={`text-sm ${plan.popular ? "text-background/80" : "text-muted-foreground"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleWhatsApp}
                  className={`group w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium tracking-wide transition-all ${
                    plan.popular
                      ? "bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                      : "bg-foreground text-background hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {t("pricing.cta")}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
