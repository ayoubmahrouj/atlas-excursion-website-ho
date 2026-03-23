"use client"

import { MessageCircle, Star, ChevronDown, ChevronUp } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { useState } from "react"

const WHATSAPP_NUMBER = "212657193326"

interface ExcursionItem {
  name: string
  price: string
  description?: string
  options?: { name: string; price: string }[]
}

export function Pricing() {
  const { language } = useLanguage()
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpand = (name: string) => {
    setExpandedItems(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    )
  }

  const handleWhatsApp = (service: string) => {
    const message = language === "fr" 
      ? `Bonjour, je souhaite reserver ${service} avec Atlas Excursion Tours.`
      : `Hello, I would like to book ${service} with Atlas Excursion Tours.`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  const excursions: ExcursionItem[] = [
    {
      name: "Essaouira",
      price: "130",
      description: language === "fr" 
        ? "Depart 8h - Retour 19h. Dejeuner au choix et a la charge du client."
        : "Departure 8am - Return 7pm. Lunch at client's choice and expense."
    },
    {
      name: language === "fr" ? "Cascades d'Ouzoud" : "Ouzoud Waterfalls",
      price: "130",
      description: language === "fr"
        ? "Depart 8h - Retour 19h. Dejeuner au choix et a la charge du client."
        : "Departure 8am - Return 7pm. Lunch at client's choice and expense."
    },
    {
      name: language === "fr" ? "Vallee de l'Ourika" : "Ourika Valley",
      price: "80",
      description: language === "fr"
        ? "Depart 9h - Retour 17h. Dejeuner au choix et a la charge du client."
        : "Departure 9am - Return 5pm. Lunch at client's choice and expense."
    },
    {
      name: language === "fr" ? "Vallee d'Imlil" : "Imlil Valley",
      price: "85",
      description: language === "fr"
        ? "Depart 9h - Retour 17h"
        : "Departure 9am - Return 5pm",
      options: [
        { name: language === "fr" ? "Guide pour les cascades (jusqu'a 4 pers)" : "Guide to waterfalls (up to 4 pax)", price: "+30" },
        { name: language === "fr" ? "Dejeuner berbere / personne" : "Berber lunch / person", price: "+20" },
      ]
    },
    {
      name: language === "fr" ? "Vallee d'Ouirgane" : "Ouirgane Valley",
      price: "85",
      description: language === "fr"
        ? "Depart 9h - Retour 17h. Lac, VTT, dejeuner berbere et paysages de montagne."
        : "Departure 9am - Return 5pm. Lake, mountain biking, Berber lunch and mountain scenery.",
      options: [
        { name: language === "fr" ? "VTT / personne" : "Mountain bike / person", price: "+30" },
        { name: language === "fr" ? "Dejeuner berbere / personne" : "Berber lunch / person", price: "+20" },
      ]
    },
    {
      name: language === "fr" ? "Les 3 Vallees" : "The 3 Valleys",
      price: "150",
      description: language === "fr"
        ? "Depart 9h - Retour 18h. Ourika - Asni - Moulay Brahim - Plateau de Kik - Lac Lalla Takerkoust"
        : "Departure 9am - Return 6pm. Ourika - Asni - Moulay Brahim - Kik Plateau - Lalla Takerkoust Lake"
    },
    {
      name: language === "fr" ? "Desert d'Agafay AR" : "Agafay Desert Round Trip",
      price: "75",
      description: language === "fr"
        ? "Horaires en fonction des activites"
        : "Schedule depends on activities",
      options: [
        { name: language === "fr" ? "Chameau / personne" : "Camel / person", price: "+20" },
        { name: language === "fr" ? "Quad simple 1h" : "Single Quad 1h", price: "+35" },
        { name: language === "fr" ? "Quad Double 1h" : "Double Quad 1h", price: "+45" },
        { name: language === "fr" ? "Quad simple 2h" : "Single Quad 2h", price: "+45" },
        { name: language === "fr" ? "Quad Double 2h" : "Double Quad 2h", price: "+55" },
        { name: language === "fr" ? "Buggy / 2 personnes" : "Buggy / 2 persons", price: "+100" },
        { name: language === "fr" ? "Dejeuner / personne" : "Lunch / person", price: "+25" },
        { name: language === "fr" ? "Diner / personne" : "Dinner / person", price: "+30" },
      ]
    },
    {
      name: "La Palmeraie AR",
      price: "50",
      options: [
        { name: language === "fr" ? "Chameau / personne" : "Camel / person", price: "+20" },
        { name: language === "fr" ? "Quad / personne 1h" : "Quad / person 1h", price: "+45" },
      ]
    },
    {
      name: language === "fr" ? "Spectacle Chez Ali" : "Chez Ali Show",
      price: "50",
      options: [
        { name: language === "fr" ? "Menu Tagine / personne" : "Tagine Menu / person", price: "+40" },
        { name: language === "fr" ? "Menu Mechoui / personne" : "Mechoui Menu / person", price: "+50" },
      ]
    },
    {
      name: language === "fr" ? "Montgolfiere / personne" : "Hot Air Balloon / person",
      price: "205",
      description: language === "fr"
        ? "Depart 6h - Retour 12h. Inclus: Vol + Transfert AR + Petits-dejeuners a 7h et 11h + Chameau"
        : "Departure 6am - Return 12pm. Includes: Flight + Round Trip Transfer + Breakfasts at 7am & 11am + Camel"
    },
  ]

  return (
    <section id="tarifs" className="py-20 md:py-28 bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-block bg-primary/20 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Excursions Privees" : "Private Excursions"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            {language === "fr" ? "Nos Tarifs Detailles" : "Our Detailed Rates"}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Transfert jusqu'a 4 personnes inclus. A regler en especes au Riad."
              : "Transfer for up to 4 persons included. Payable in cash at Riad."}
          </p>
        </div>

        {/* Pricing Table - Document Style */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl">
          {/* Table Header */}
          <div className="bg-[#0A0A0A] p-6 border-b-4 border-primary">
            <h3 className="font-display text-2xl font-bold text-white text-center tracking-wide">
              {language === "fr" ? "EXCURSIONS PRIVEES" : "PRIVATE EXCURSIONS"}
            </h3>
            <p className="text-white/60 text-sm text-center mt-2">
              {language === "fr" ? "Transfert jusqu'a 4 personnes" : "Transfer up to 4 persons"}
            </p>
          </div>

          {/* Excursion Rows */}
          <div className="divide-y divide-gray-200">
            {excursions.map((excursion, idx) => (
              <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
                {/* Main Row */}
                <div 
                  className={`flex justify-between items-start ${excursion.options ? 'cursor-pointer' : ''}`}
                  onClick={() => excursion.options && toggleExpand(excursion.name)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="text-[#0A0A0A] font-bold text-lg">{excursion.name}</h4>
                      {excursion.options && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          {expandedItems.includes(excursion.name) 
                            ? <ChevronUp className="w-4 h-4 inline" />
                            : <ChevronDown className="w-4 h-4 inline" />
                          }
                          {language === "fr" ? " Options" : " Options"}
                        </span>
                      )}
                    </div>
                    {excursion.description && (
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{excursion.description}</p>
                    )}
                  </div>
                  <span className="text-primary font-bold text-2xl ml-6">{excursion.price}€</span>
                </div>

                {/* Options (expandable) */}
                {excursion.options && expandedItems.includes(excursion.name) && (
                  <div className="mt-5 bg-gray-100 rounded-xl p-4 space-y-3">
                    {excursion.options.map((option, optIdx) => (
                      <div key={optIdx} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                        <span className="text-gray-700 text-sm">- {option.name}</span>
                        <span className="text-primary font-semibold">{option.price}€</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <button
              onClick={() => handleWhatsApp(language === "fr" ? "une excursion" : "an excursion")}
              className="w-full px-6 py-4 bg-[#25D366] text-white font-bold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg text-lg"
            >
              <MessageCircle className="w-6 h-6" />
              {language === "fr" ? "Reserver via WhatsApp" : "Book via WhatsApp"}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
