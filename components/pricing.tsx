"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Plane, Map, Sparkles, MessageCircle, Check } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"

export function Pricing() {
  const { t } = useLanguage()

  const whatsappMessage = t("pricing.whatsapp")
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  const plans = [
    {
      icon: Plane,
      title: t("pricing.airport.title"),
      desc: t("pricing.airport.desc"),
      price: t("pricing.airport.price"),
      features: [
        "Marrakech Menara Airport",
        "Mercedes V-Class",
        "Meet & Greet",
        "24/7 Service",
      ],
    },
    {
      icon: Map,
      title: t("pricing.tours.title"),
      desc: t("pricing.tours.desc"),
      price: t("pricing.tours.price"),
      features: [
        "Professional Driver",
        "Flexible Itinerary",
        "All Inclusive",
        "Private Tour",
      ],
      featured: true,
    },
    {
      icon: Sparkles,
      title: t("pricing.custom.title"),
      desc: t("pricing.custom.desc"),
      price: t("pricing.custom.price"),
      features: [
        "Multi-day Tours",
        "Luxury Hotels",
        "VIP Experience",
        "Concierge Service",
      ],
    },
  ]

  return (
    <section id="pricing" className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-t from-[#C9A227]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 gold-text-glow">
            {t("pricing.title")}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t("pricing.subtitle")}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mt-6" />
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative gold-border rounded-xl p-8 bg-[#0B0B0B] transition-all duration-500 hover:translate-y-[-4px] ${
                plan.featured ? "gold-glow" : "gold-glow-hover"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C9A227] text-black px-4 py-1 rounded-full text-sm font-semibold">
                  Popular
                </div>
              )}

              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center mb-6">
                <plan.icon className="h-8 w-8 text-[#C9A227]" />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.title}</h3>
              <p className="text-white/60 mb-4">{plan.desc}</p>

              {/* Price */}
              <div className="text-3xl font-bold text-[#C9A227] mb-6">
                {plan.price}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-white/70">
                    <Check className="h-5 w-5 text-[#C9A227] mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                asChild
                className={`w-full ${
                  plan.featured
                    ? "bg-[#C9A227] hover:bg-[#D4AF37] text-black"
                    : "bg-transparent border border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-black"
                } font-semibold transition-all duration-300`}
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {t("pricing.cta")}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
