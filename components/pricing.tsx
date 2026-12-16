"use client"

import { MessageCircle, Plane, Car, Mountain, type LucideIcon } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import type { Localized, PricingIcon } from "@/lib/content-types"

const ICONS: Record<PricingIcon, LucideIcon> = {
  plane: Plane,
  car: Car,
  mountain: Mountain,
}

function pick(value: Localized, language: string): string {
  return language === "fr" ? value.fr : value.en
}

export function Pricing() {
  const { language, content } = useLanguage()
  const { pricing, site } = content

  const handleWhatsApp = (service: string) => {
    const message = language === "fr"
      ? `Bonjour, je souhaite réserver ${service} avec ${site.brand}.`
      : `Hello, I would like to book ${service} with ${site.brand}.`
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="tarifs" className="py-20 md:py-28 bg-gradient-to-b from-[#0d3320] to-[#082218]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-primary/20 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {pick(pricing.badge, language)}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            {pick(pricing.title, language)}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            {pick(pricing.subtitle, language)}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricing.categories.map((category, index) => {
            const Icon = ICONS[category.icon] || Car
            const title = pick(category.title, language)
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20"
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  {/* Icon and Price */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-white/60 text-xs uppercase tracking-wider mb-1">
                        {pick(pricing.fromLabel, language)}
                      </div>
                      <div className="text-primary text-3xl font-bold">{category.startPrice}€</div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-white mb-4">
                    {title}
                  </h3>

                  {/* Divider */}
                  <div className="border-t border-white/20" />
                </div>

                {/* Services Table */}
                <div className="px-6 pb-2">
                  {/* Table Header */}
                  <div className="flex justify-between items-center py-3 text-xs text-white/50 uppercase tracking-wider">
                    <span>Service</span>
                    <span>1-7 PAX</span>
                  </div>

                  {/* Table Rows */}
                  <div className="space-y-0">
                    {category.services.map((service, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center py-3 border-t border-white/10 gap-3"
                      >
                        <span className="text-white text-sm">{pick(service.name, language)}</span>
                        <span className="text-white/70 text-sm text-right">
                          {pick(pricing.fromLabel, language)}{" "}
                          <span className="text-primary font-bold">{service.price}€</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="p-6 pt-4">
                  <button
                    onClick={() => handleWhatsApp(title)}
                    className="w-full px-6 py-4 bg-[#25D366] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {pick(pricing.bookLabel, language)}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
