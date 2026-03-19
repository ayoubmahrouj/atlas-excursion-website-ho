"use client"

import Image from "next/image"
import { Phone, MapPin, Clock, MessageCircle, Instagram } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Contact() {
  const { t, language } = useLanguage()

  const handleWhatsApp = () => {
    const message = t("contact.general.whatsapp")
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            {language === "fr" ? "Contactez-nous" : "Contact Us"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {language === "fr" 
              ? "Nous sommes a votre disposition 24h/24 et 7j/7"
              : "We are at your service 24/7"}
          </p>
        </div>

        {/* Contact Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl p-8 border border-border">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Image
                src="/logo.jpeg"
                alt="Atlas Excursion Tours"
                width={160}
                height={80}
                className="h-16 w-auto"
              />
            </div>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium text-foreground">Marrakech, Morocco</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">WhatsApp</div>
                  <div className="font-medium text-foreground">+212 657 193 326</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    {language === "fr" ? "Disponibilite" : "Availability"}
                  </div>
                  <div className="font-medium text-foreground">24/7</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleWhatsApp}
                className="w-full py-4 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-2 hover:bg-[#25D366]/90 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                {language === "fr" ? "Contacter sur WhatsApp" : "Contact on WhatsApp"}
              </button>

              <a
                href="https://instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all"
              >
                <Instagram className="w-5 h-5" />
                {language === "fr" ? "Suivre sur Instagram" : "Follow on Instagram"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
