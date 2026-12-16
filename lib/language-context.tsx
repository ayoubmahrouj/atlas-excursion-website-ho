"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { SiteContent } from "./content-types"

type Language = "fr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  content: SiteContent
}

const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.excursions": "Excursions",
    "nav.transport": "Transport",
    "nav.pricing": "Tarifs",
    "nav.reviews": "Avis",
    "nav.contact": "Contact",
    "nav.book": "Réserver",

    // Hero
    "hero.title": "Transport & Excursions de Luxe à Marrakech",
    "hero.subtitle": "Service VIP, excursions privées et transport premium avec Atlas Excursion Tours.",
    "hero.cta1": "Explorer les Excursions",
    "hero.cta2": "Réserver via WhatsApp",

    // Excursions
    "excursions.title": "Nos Excursions",
    "excursions.subtitle": "Découvrez le Maroc avec style et confort",
    "excursions.book": "Réserver",
    "excursions.duration": "Durée",
    "excursions.from": "À partir de",

    // Excursion names and descriptions
    "excursion.agafay.name": "Désert d'Agafay",
    "excursion.agafay.desc": "Vivez la magie du désert aux portes de Marrakech. Dîner sous les étoiles et coucher de soleil spectaculaire.",
    "excursion.agafay.whatsapp": "Bonjour, je souhaite réserver l'excursion Désert d'Agafay avec Atlas Excursion Tours.",

    "excursion.ourika.name": "Vallée de l'Ourika",
    "excursion.ourika.desc": "Explorez les cascades majestueuses et les villages berbères authentiques de l'Atlas.",
    "excursion.ourika.whatsapp": "Bonjour, je souhaite réserver l'excursion Vallée de l'Ourika avec Atlas Excursion Tours.",

    "excursion.ouzoud.name": "Cascades d'Ouzoud",
    "excursion.ouzoud.desc": "Les plus hautes cascades d'Afrique du Nord dans un cadre naturel époustouflant.",
    "excursion.ouzoud.whatsapp": "Bonjour, je souhaite réserver l'excursion Cascades d'Ouzoud avec Atlas Excursion Tours.",

    "excursion.essaouira.name": "Essaouira",
    "excursion.essaouira.desc": "Ville côtière historique avec ses remparts, sa médina et son port de pêche pittoresque.",
    "excursion.essaouira.whatsapp": "Bonjour, je souhaite réserver l'excursion Essaouira avec Atlas Excursion Tours.",

    "excursion.imlil.name": "Vallee d'Imlil",
    "excursion.imlil.desc": "Randonnee au coeur du Haut Atlas. Villages berberes authentiques, terrasses verdoyantes et vues spectaculaires sur le Toubkal.",
    "excursion.imlil.whatsapp": "Bonjour, je souhaite reserver l'excursion Vallee d'Imlil avec Atlas Excursion Tours.",

    "excursion.takerkoust.name": "Lac de Lalla Takerkoust",
    "excursion.takerkoust.desc": "Echappee vers le lac pittoresque de Lalla Takerkoust. Quad, balade a dos de chameau et dejeuner avec vue sur les montagnes.",
    "excursion.takerkoust.whatsapp": "Bonjour, je souhaite reserver l'excursion Lac de Lalla Takerkoust avec Atlas Excursion Tours.",

    "excursion.3vallees.name": "Les 3 Vallees",
    "excursion.3vallees.desc": "Circuit complet: Ourika - Asni - Moulay Brahim - Plateau de Kik - Lac Lalla Takerkoust. Une journee de decouverte inoubliable.",
    "excursion.3vallees.whatsapp": "Bonjour, je souhaite reserver l'excursion Les 3 Vallees avec Atlas Excursion Tours.",

    "excursion.merzouga.name": "Desert de Merzouga",
    "excursion.merzouga.desc": "Aventure epique dans les dunes de l'Erg Chebbi. Balade a dos de chameau, bivouac sous les etoiles et lever de soleil magique.",
    "excursion.merzouga.whatsapp": "Bonjour, je souhaite reserver l'excursion Desert de Merzouga avec Atlas Excursion Tours.",

    "excursion.ouarzazate.name": "Ouarzazate & Ait Ben Haddou",
    "excursion.ouarzazate.desc": "Decouvrez la porte du desert et le celebre ksar d'Ait Ben Haddou classe au patrimoine mondial de l'UNESCO. Decor de nombreux films hollywoodiens.",
    "excursion.ouarzazate.whatsapp": "Bonjour, je souhaite reserver l'excursion Ouarzazate & Ait Ben Haddou avec Atlas Excursion Tours.",

    "excursion.palmeraie.name": "La Palmeraie",
    "excursion.palmeraie.desc": "Balade en quad ou a dos de chameau dans la palmeraie legendaire de Marrakech.",
    "excursion.palmeraie.whatsapp": "Bonjour, je souhaite reserver l'excursion La Palmeraie avec Atlas Excursion Tours.",

    "excursion.ouirgane.name": "Vallee d'Ouirgane",
    "excursion.ouirgane.desc": "Echappee nature dans la vallee d'Ouirgane. Lac pittoresque, randonnee VTT, dejeuner berbere traditionnel et paysages de montagne a couper le souffle.",
    "excursion.ouirgane.whatsapp": "Bonjour, je souhaite reserver l'excursion Vallee d'Ouirgane avec Atlas Excursion Tours.",

    // Transport
    "transport.title": "Transport VIP",
    "transport.subtitle": "Transport privé haut de gamme avec chauffeur professionnel",
    "transport.desc": "Voyagez avec élégance dans nos véhicules premium. Mercedes V-Class et vans VIP pour tous vos déplacements.",
    "transport.features.comfort": "Confort Premium",
    "transport.features.comfort.desc": "Véhicules climatisés avec sièges en cuir",
    "transport.features.driver": "Chauffeur Professionnel",
    "transport.features.driver.desc": "Service personnalisé et discret",
    "transport.features.available": "Disponible 24/7",
    "transport.features.available.desc": "À votre service jour et nuit",
    "transport.cta": "Réserver un Transport",
    "transport.whatsapp": "Bonjour, je souhaite réserver un transport privé avec Atlas Excursion Tours.",

    // Pricing
    "pricing.title": "Nos Tarifs",
    "pricing.subtitle": "Des prix transparents pour un service d'excellence",
    "pricing.airport.title": "Transfert Aéroport",
    "pricing.airport.desc": "Navette confortable depuis/vers l'aéroport de Marrakech",
    "pricing.airport.price": "À partir de 250 MAD",
    "pricing.tours.title": "Excursions Privées",
    "pricing.tours.desc": "Journées complètes avec chauffeur et guide",
    "pricing.tours.price": "À partir de 800 MAD",
    "pricing.custom.title": "Sur Mesure",
    "pricing.custom.desc": "Circuit personnalisé selon vos envies",
    "pricing.custom.price": "Devis gratuit",
    "pricing.cta": "Demander un Devis",
    "pricing.whatsapp": "Bonjour, je souhaite obtenir un devis pour les services d'Atlas Excursion Tours.",

    // Reviews
    "reviews.title": "Avis Clients",
    "reviews.subtitle": "Ce que nos clients disent de nous",

    // Contact
    "contact.title": "Contactez-nous",
    "contact.subtitle": "Nous sommes à votre disposition 24h/24 et 7j/7",
    "contact.location": "Marrakech, Maroc",
    "contact.available": "Disponible 24/7",
    "contact.whatsapp": "WhatsApp",
    "contact.cta": "Nous Contacter via WhatsApp",
    "contact.general.whatsapp": "Bonjour, je souhaite plus d'informations sur vos services.",

    // Footer
    "footer.description": "Service de transport et d'excursions de luxe à Marrakech. Découvrez le Maroc avec élégance.",
    "footer.quicklinks": "Liens Rapides",
    "footer.contact": "Contact",
    "footer.followus": "Suivez-nous",
    "footer.rights": "Tous droits réservés.",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.excursions": "Excursions",
    "nav.transport": "Transport",
    "nav.pricing": "Pricing",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",
    "nav.book": "Book Now",

    // Hero
    "hero.title": "Luxury Transport & Excursions in Marrakech",
    "hero.subtitle": "VIP service, private tours and premium transport with Atlas Excursion Tours.",
    "hero.cta1": "Explore Excursions",
    "hero.cta2": "Book via WhatsApp",

    // Excursions
    "excursions.title": "Our Excursions",
    "excursions.subtitle": "Discover Morocco in style and comfort",
    "excursions.book": "Book Now",
    "excursions.duration": "Duration",
    "excursions.from": "From",

    // Excursion names and descriptions
    "excursion.agafay.name": "Agafay Desert",
    "excursion.agafay.desc": "Experience the magic of the desert at the gates of Marrakech. Dinner under the stars and spectacular sunset.",
    "excursion.agafay.whatsapp": "Hello, I would like to book the Agafay Desert excursion with Atlas Excursion Tours.",

    "excursion.ourika.name": "Ourika Valley",
    "excursion.ourika.desc": "Explore the majestic waterfalls and authentic Berber villages of the Atlas.",
    "excursion.ourika.whatsapp": "Hello, I would like to book the Ourika Valley excursion with Atlas Excursion Tours.",

    "excursion.ouzoud.name": "Ouzoud Waterfalls",
    "excursion.ouzoud.desc": "The highest waterfalls in North Africa in a stunning natural setting.",
    "excursion.ouzoud.whatsapp": "Hello, I would like to book the Ouzoud Waterfalls excursion with Atlas Excursion Tours.",

    "excursion.essaouira.name": "Essaouira",
    "excursion.essaouira.desc": "Historic coastal town with its ramparts, medina and picturesque fishing port.",
    "excursion.essaouira.whatsapp": "Hello, I would like to book the Essaouira excursion with Atlas Excursion Tours.",

    "excursion.imlil.name": "Imlil Valley",
    "excursion.imlil.desc": "Hiking in the heart of the High Atlas. Authentic Berber villages, green terraces and spectacular views of Mount Toubkal.",
    "excursion.imlil.whatsapp": "Hello, I would like to book the Imlil Valley excursion with Atlas Excursion Tours.",

    "excursion.takerkoust.name": "Lalla Takerkoust Lake",
    "excursion.takerkoust.desc": "Escape to the picturesque Lalla Takerkoust lake. Quad biking, camel ride and lunch with mountain views.",
    "excursion.takerkoust.whatsapp": "Hello, I would like to book the Lalla Takerkoust Lake excursion with Atlas Excursion Tours.",

    "excursion.3vallees.name": "The 3 Valleys",
    "excursion.3vallees.desc": "Complete circuit: Ourika - Asni - Moulay Brahim - Kik Plateau - Lalla Takerkoust Lake. An unforgettable day of discovery.",
    "excursion.3vallees.whatsapp": "Hello, I would like to book The 3 Valleys excursion with Atlas Excursion Tours.",

    "excursion.merzouga.name": "Merzouga Desert",
    "excursion.merzouga.desc": "Epic adventure in the Erg Chebbi dunes. Camel ride, bivouac under the stars and magical sunrise.",
    "excursion.merzouga.whatsapp": "Hello, I would like to book the Merzouga Desert excursion with Atlas Excursion Tours.",

    "excursion.ouarzazate.name": "Ouarzazate & Ait Ben Haddou",
    "excursion.ouarzazate.desc": "Discover the gateway to the desert and the famous Ait Ben Haddou ksar, a UNESCO World Heritage site. Filming location for many Hollywood movies.",
    "excursion.ouarzazate.whatsapp": "Hello, I would like to book the Ouarzazate & Ait Ben Haddou excursion with Atlas Excursion Tours.",

    "excursion.palmeraie.name": "La Palmeraie",
    "excursion.palmeraie.desc": "Quad or camel ride through the legendary palm grove of Marrakech.",
    "excursion.palmeraie.whatsapp": "Hello, I would like to book La Palmeraie excursion with Atlas Excursion Tours.",

    "excursion.ouirgane.name": "Ouirgane Valley",
    "excursion.ouirgane.desc": "Nature escape in the Ouirgane valley. Picturesque lake, mountain biking, traditional Berber lunch and breathtaking mountain scenery.",
    "excursion.ouirgane.whatsapp": "Hello, I would like to book the Ouirgane Valley excursion with Atlas Excursion Tours.",

    // Transport
    "transport.title": "VIP Transport",
    "transport.subtitle": "Premium private transport with professional driver",
    "transport.desc": "Travel in elegance in our premium vehicles. Mercedes V-Class and VIP vans for all your journeys.",
    "transport.features.comfort": "Premium Comfort",
    "transport.features.comfort.desc": "Air-conditioned vehicles with leather seats",
    "transport.features.driver": "Professional Driver",
    "transport.features.driver.desc": "Personalized and discreet service",
    "transport.features.available": "Available 24/7",
    "transport.features.available.desc": "At your service day and night",
    "transport.cta": "Book Transport",
    "transport.whatsapp": "Hello, I would like to book private transport with Atlas Excursion Tours.",

    // Pricing
    "pricing.title": "Our Pricing",
    "pricing.subtitle": "Transparent prices for excellent service",
    "pricing.airport.title": "Airport Transfer",
    "pricing.airport.desc": "Comfortable shuttle to/from Marrakech airport",
    "pricing.airport.price": "From 250 MAD",
    "pricing.tours.title": "Private Tours",
    "pricing.tours.desc": "Full day excursions with driver and guide",
    "pricing.tours.price": "From 800 MAD",
    "pricing.custom.title": "Custom",
    "pricing.custom.desc": "Personalized itinerary according to your wishes",
    "pricing.custom.price": "Free quote",
    "pricing.cta": "Request a Quote",
    "pricing.whatsapp": "Hello, I would like to get a quote for Atlas Excursion Tours services.",

    // Reviews
    "reviews.title": "Customer Reviews",
    "reviews.subtitle": "What our clients say about us",

    // Contact
    "contact.title": "Contact Us",
    "contact.subtitle": "We are at your service 24/7",
    "contact.location": "Marrakech, Morocco",
    "contact.available": "Available 24/7",
    "contact.whatsapp": "WhatsApp",
    "contact.cta": "Contact Us via WhatsApp",
    "contact.general.whatsapp": "Hello, I would like more information about your services.",

    // Footer
    "footer.description": "Luxury transport and excursion service in Marrakech. Discover Morocco with elegance.",
    "footer.quicklinks": "Quick Links",
    "footer.contact": "Contact",
    "footer.followus": "Follow Us",
    "footer.rights": "All rights reserved.",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children, content }: { children: ReactNode; content: SiteContent }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const saved = localStorage.getItem("atlas-language") as Language
    if (saved && (saved === "fr" || saved === "en")) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("atlas-language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["fr"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, content }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

export function useContent(): SiteContent {
  return useLanguage().content
}
