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
      startPrice: "60",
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
    <section id="tarifs" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="bg-gradient-to-r from-[#1a5f2a] to-[#2d8a3e] rounded-2xl p-8 md:p-12 text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-4">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Rates"}
          </h2>
          <p className="text-white/80 max-w-xl mx-auto text-lg">
            {language === "fr" 
              ? "Des offres transparentes adaptees a la taille de votre groupe"
              : "Transparent offers adapted to your group size"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {pricingCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border-l-4 border-l-[#E67E22] border border-border/50 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card Header */}
              <div className="p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-[#E67E22] fill-[#E67E22]" />
                    <h3 className="font-display text-xl md:text-2xl font-medium text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="bg-[#E67E22] text-white px-4 py-2 rounded-lg text-center self-start sm:self-auto">
                    <div className="text-xs uppercase tracking-wider">
                      {language === "fr" ? "Des" : "From"}
                    </div>
                    <div className="text-xl font-bold">{category.startPrice}&#8364;</div>
                  </div>
                </div>

                {/* Services Table */}
                <div className="border border-border/50 rounded-xl overflow-hidden">
                  {/* Table Header */}
                  <div className="flex justify-between items-center px-4 py-3 bg-secondary/50 border-b border-border/50">
                    <span className="font-medium text-foreground text-sm">Service</span>
                    <span className="font-medium text-foreground text-sm">1-7 PAX</span>
                  </div>
                  
                  {/* Table Rows */}
                  {category.services.map((service, idx) => (
                    <div 
                      key={idx}
                      className={`flex justify-between items-center px-4 py-3 ${
                        idx !== category.services.length - 1 ? "border-b border-border/30" : ""
                      }`}
                    >
                      <span className="text-foreground/80 text-sm md:text-base">{service.name}</span>
                      <span className="text-foreground font-medium text-sm md:text-base">{service.price}&#8364;</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6 justify-end">
                  <button
                    onClick={() => handleWhatsApp(category.title)}
                    className="px-6 py-3 border-2 border-[#E67E22] text-[#E67E22] font-medium rounded-full hover:bg-[#E67E22] hover:text-white transition-all text-sm"
                  >
                    {language === "fr" ? "RESERVER" : "BOOK"}
                  </button>
                  <button
                    onClick={() => handleWhatsApp(category.title)}
                    className="px-6 py-3 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
