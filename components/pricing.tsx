"use client"

import { MessageCircle, Star } from "lucide-react"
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

  const pricingCategories = [
    {
      title: language === "fr" ? "Transferts Aeroport & Ville" : "Airport & City Transfers",
      startPrice: "10",
      services: [
        { name: language === "fr" ? "Aeroport / Medina ou Gueliz" : "Airport / Medina or Gueliz", price: "10" },
        { name: "Okaimden", price: "90" },
        { name: "Agafay Transfer", price: "50" },
        { name: language === "fr" ? "Agafay Soiree" : "Agafay Evening", price: "70" },
      ],
    },
    {
      title: language === "fr" ? "Transferts Regionaux" : "Regional Transfers",
      startPrice: "110",
      services: [
        { name: "Marrakech - Casablanca", price: "150" },
        { name: language === "fr" ? "3 Vallees" : "3 Valleys", price: "110" },
        { name: "Essaouira", price: "130" },
        { name: "Ouarzazate", price: "130" },
        { name: "Agadir", price: "150" },
        { name: "Rabat", price: "190" },
      ],
    },
    {
      title: language === "fr" ? "Excursions & Tours Speciaux" : "Excursions & Special Tours",
      startPrice: "40",
      services: [
        { name: "Ourika", price: "60" },
        { name: "Ouzoud", price: "90" },
        { name: language === "fr" ? "Desert d'Agafay" : "Agafay Desert", price: "70" },
        { name: language === "fr" ? "Atlas & Imlil" : "Atlas & Imlil", price: "80" },
        { name: language === "fr" ? "Vol Montgolfiere" : "Hot Air Balloon", price: "180" },
        { name: "La Palmeraie", price: "40" },
      ],
    },
  ]

  return (
    <section id="tarifs" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="bg-[#0D0D0D] rounded-2xl p-8 md:p-12 text-center mb-10">
          <div className="inline-block bg-primary/20 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            {language === "fr" ? "NOS TARIFS" : "OUR RATES"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Rates"}
          </h2>
          <p className="text-white/70 max-w-xl mx-auto">
            {language === "fr" 
              ? "Des offres transparentes adaptees a la taille de votre groupe"
              : "Transparent offers adapted to your group size"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                </div>
                <div className="bg-primary text-white px-4 py-2 rounded-lg inline-block">
                  <div className="text-xs uppercase tracking-wider opacity-90">
                    {language === "fr" ? "Des" : "From"}
                  </div>
                  <div className="text-2xl font-bold">{category.startPrice}€</div>
                </div>
              </div>

              {/* Services Table */}
              <div className="p-6">
                {/* Table Header */}
                <div className="flex justify-between items-center pb-3 mb-3 border-b border-border">
                  <span className="font-semibold text-foreground text-sm">Service</span>
                  <span className="font-semibold text-foreground text-sm">1-7 PAX</span>
                </div>
                
                {/* Table Rows */}
                <div className="space-y-3">
                  {category.services.map((service, idx) => (
                    <div 
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-border/50 last:border-b-0"
                    >
                      <span className="text-muted-foreground text-sm">{service.name}</span>
                      <span className="text-foreground font-semibold text-sm">{service.price}€</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleWhatsApp(category.title)}
                  className="w-full mt-6 px-6 py-3 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {language === "fr" ? "Reserver via WhatsApp" : "Book via WhatsApp"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
