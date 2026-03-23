"use client"

import { MessageCircle, Plane, Car, Mountain } from "lucide-react"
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
      icon: Plane,
      title: language === "fr" ? "Transferts Aeroport & Ville" : "Airport & City Transfers",
      startPrice: "10",
      services: [
        { name: language === "fr" ? "Aeroport / Medina ou Gueliz" : "Airport / Medina or Gueliz", price: "10" },
        { name: "Marrakech - Casablanca", price: "140" },
        { name: "Agafay Transfer", price: "50" },
        { name: language === "fr" ? "Agafay Soiree" : "Agafay Evening", price: "70" },
      ],
    },
    {
      icon: Car,
      title: language === "fr" ? "Transferts Regionaux" : "Regional Transfers",
      startPrice: "110",
      services: [
        { name: "Marrakech - Casablanca", price: "140" },
        { name: language === "fr" ? "3 Vallees" : "3 Valleys", price: "150" },
        { name: "Essaouira", price: "130" },
        { name: "Ouarzazate", price: "130" },
        { name: "Agadir", price: "150" },
        { name: "Rabat", price: "190" },
      ],
    },
    {
      icon: Mountain,
      title: language === "fr" ? "Excursions & Tours" : "Excursions & Tours",
      startPrice: "50",
      services: [
        { name: "La Palmeraie", price: "50" },
        { name: language === "fr" ? "Desert d'Agafay" : "Agafay Desert", price: "75" },
        { name: language === "fr" ? "Vallee de l'Ourika" : "Ourika Valley", price: "80" },
        { name: language === "fr" ? "Vallee d'Imlil" : "Imlil Valley", price: "85" },
        { name: language === "fr" ? "Vallee d'Ouirgane" : "Ouirgane Valley", price: "85" },
        { name: language === "fr" ? "Cascades d'Ouzoud" : "Ouzoud Waterfalls", price: "130" },
        { name: "Essaouira", price: "130" },
        { name: language === "fr" ? "Les 3 Vallees" : "The 3 Valleys", price: "150" },
      ],
    },
  ]

  return (
    <section id="tarifs" className="py-20 md:py-28 bg-gradient-to-b from-[#0d3320] to-[#082218]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-primary/20 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Nos Tarifs" : "Our Rates"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Rates"}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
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
              className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20"
            >
              {/* Card Header */}
              <div className="p-6 pb-4">
                {/* Icon and Price */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-white/60 text-xs uppercase tracking-wider mb-1">
                      {language === "fr" ? "A partir de" : "From"}
                    </div>
                    <div className="text-primary text-3xl font-bold">{category.startPrice}€</div>
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="font-display text-xl font-bold text-white mb-4">
                  {category.title}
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
                      className="flex justify-between items-center py-3 border-t border-white/10"
                    >
                      <span className="text-white text-sm">{service.name}</span>
                      <span className="text-white/70 text-sm">
                        {language === "fr" ? "A partir de" : "From"} <span className="text-primary font-bold">{service.price}€</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="p-6 pt-4">
                <button
                  onClick={() => handleWhatsApp(category.title)}
                  className="w-full px-6 py-4 bg-[#25D366] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  {language === "fr" ? "Reserver" : "Book Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
