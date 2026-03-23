"use client"

import Image from "next/image"
import { Phone, MapPin, MessageCircle, Instagram, Mail } from "lucide-react"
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
    <section id="contact" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {language === "fr" ? "Contactez-nous" : "Contact Us"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {language === "fr" ? "Contactez-nous" : "Contact Us"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === "fr" 
              ? "Nous sommes a votre disposition 24h/24 et 7j/7, Marrakech"
              : "We are at your service 24/7, Marrakech"}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {/* WhatsApp */}
          <button
            onClick={handleWhatsApp}
            className="bg-[#25D366] rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <div className="text-white font-bold text-lg mb-2">WhatsApp</div>
            <div className="text-white/80">+212 657 193 326</div>
          </button>

          {/* Phone */}
          <a
            href="tel:+212667102024"
            className="bg-primary rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <div className="text-white font-bold text-lg mb-2">{language === "fr" ? "Telephone" : "Phone"}</div>
            <div className="text-white/80">+212 667 102 024</div>
          </a>

          {/* Email */}
          <a
            href="mailto:hichamaittadrart9@gmail.com"
            className="bg-[#0A0A0A] rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group border border-white/10"
          >
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <div className="text-white font-bold text-lg mb-2">Email</div>
            <div className="text-white/80 text-sm break-all">hichamaittadrart9@gmail.com</div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/atlas_excursion_tours"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Instagram className="w-8 h-8 text-white" />
            </div>
            <div className="text-white font-bold text-lg mb-2">Instagram</div>
            <div className="text-white/80">@atlas_excursion_tours</div>
          </a>
        </div>

        {/* Location Card */}
        <div className="max-w-lg mx-auto">
          <div className="bg-[#0A0A0A] rounded-3xl p-8 text-center shadow-xl">
            <div className="flex justify-center mb-6">
              <Image
                src="/logo.jpeg"
                alt="Atlas Excursion Tours"
                width={160}
                height={80}
                className="h-16 w-auto"
              />
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-lg font-medium">Marrakech, Maroc</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
