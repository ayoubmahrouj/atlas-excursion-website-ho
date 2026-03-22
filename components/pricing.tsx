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
      color: "bg-blue-500",
      startPrice: "10",
      services: [
        { name: language === "fr" ? "Aeroport / Medina ou Gueliz" : "Airport / Medina or Gueliz", price: "10" },
        { name: "Marrakech - Casablanca", price: "140" },
        { name: "Agafay Transfer", price: "50" },
        { name: language === "fr" ? "Agafay Soiree" : "Agafay Evening", price: "70" },
      ],
    },
    {
      title: language === "fr" ? "Transferts Regionaux" : "Regional Transfers",
      color: "bg-green-500",
      startPrice: "130",
      services: [
        { name: language === "fr" ? "3 Vallees" : "3 Valleys", price: "150" },
        { name: "Essaouira", price: "130" },
        { name: "Ouarzazate", price: "130" },
        { name: "Agadir", price: "150" },
        { name: "Rabat", price: "190" },
      ],
    },
    {
      title: language === "fr" ? "Excursions & Tours" : "Excursions & Tours",
      color: "bg-primary",
      startPrice: "50",
      services: [
        { name: "La Palmeraie", price: "50" },
        { name: "Agafay", price: "75" },
        { name: "Ouzoud", price: "75" },
        { name: "Imlil", price: "85" },
        { name: "Ouirgane", price: "85" },
        { name: "Ouarzazate", price: "120" },
        { name: "Essaouira", price: "130" },
        { name: language === "fr" ? "Ourika (3 Vallees)" : "Ourika (3 Valleys)", price: "150" },
        { name: "Merzouga", price: "180" },
      ],
    },
  ]

  return (
    <section id="tarifs" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="bg-[#0A0A0A] rounded-3xl p-10 md:p-16 text-center mb-14">
          <div className="inline-block bg-primary/20 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Nos Tarifs" : "Our Rates"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Rates"}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Des offres transparentes adaptees a la taille de votre groupe"
              : "Transparent offers adapted to your group size"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingCategories.map((category, index) => (
            <div
              key={index}
              className="bg-[#0A0A0A] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/10"
            >
              {/* Card Header */}
              <div className={`${category.color} p-6 text-white`}>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 fill-white/30" />
                  <h3 className="font-display text-xl font-bold">{category.title}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm opacity-80">{language === "fr" ? "A partir de" : "From"}</span>
                  <span className="text-4xl font-bold">{category.startPrice}€</span>
                </div>
              </div>

              {/* Services Table */}
              <div className="p-6">
                {/* Table Header */}
                <div className="flex justify-between items-center pb-4 mb-4 border-b-2 border-white/20">
                  <span className="font-bold text-white">Service</span>
                  <span className="font-bold text-white">1-7 PAX</span>
                </div>
                
                {/* Table Rows */}
                <div className="space-y-4">
                  {category.services.map((service, idx) => (
                    <div 
                      key={idx}
                      className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0"
                    >
                      <span className="text-white/70">{service.name}</span>
                      <span className="font-bold text-primary">{service.price}€</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleWhatsApp(category.title)}
                  className="w-full mt-8 px-6 py-4 bg-[#25D366] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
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
