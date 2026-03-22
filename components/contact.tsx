"use client"

import Image from "next/image"
import { Phone, MapPin, MessageCircle, Instagram } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Contact() {
  const { language } = useLanguage()

  const handleWhatsApp = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite plus d'informations sur vos services."
      : "Hello, I would like more information about your services."
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-primary/10 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            {language === "fr" ? "CONTACTEZ-NOUS" : "CONTACT US"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            {language === "fr" ? "Contactez-nous" : "Contact Us"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Nous sommes a votre disposition 24h/24 et 7j/7, Marrakech"
              : "We are at your service 24/7, Marrakech"}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
          {/* WhatsApp */}
          <button
            onClick={handleWhatsApp}
            className="bg-[#25D366] rounded-2xl p-6 text-center hover:brightness-110 transition-all"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-white font-semibold mb-1">WhatsApp</div>
            <div className="text-white/80 text-sm">+212 657 193 326</div>
          </button>

          {/* Phone */}
          <a
            href="tel:+212657193326"
            className="bg-primary rounded-2xl p-6 text-center hover:brightness-110 transition-all"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="text-white font-semibold mb-1">{language === "fr" ? "Telephone" : "Phone"}</div>
            <div className="text-white/80 text-sm">+212 657 193 326</div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/atlas_excursion_tours"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-6 text-center hover:brightness-110 transition-all"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div className="text-white font-semibold mb-1">Instagram</div>
            <div className="text-white/80 text-sm">@atlas_excursion_tours</div>
          </a>
        </div>

        {/* Location Card */}
        <div className="max-w-md mx-auto">
          <div className="bg-[#0D0D0D] rounded-2xl p-6 text-center">
            <div className="flex justify-center mb-4">
              <Image
                src="/logo.jpeg"
                alt="Atlas Excursion Tours"
                width={140}
                height={70}
                className="h-14 w-auto"
              />
            </div>
            <div className="flex items-center justify-center gap-2 text-white">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Marrakech, Maroc</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
