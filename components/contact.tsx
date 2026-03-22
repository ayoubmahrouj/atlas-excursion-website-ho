"use client"

import Image from "next/image"
import { Phone, MapPin, Clock, MessageCircle, Instagram, Mail } from "lucide-react"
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
    <section id="contact" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
            {language === "fr" ? "Contactez-nous" : "Contact Us"}
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-lg">
            {language === "fr" 
              ? "Nous sommes a votre disposition 24h/24 et 7j/7"
              : "We are at your service 24/7"}
          </p>
        </div>

        {/* Contact Card */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-3xl p-8 md:p-10 border border-border/50 card-luxury animate-fade-in-up">
            {/* Logo */}
            <div className="flex justify-center mb-10">
              <div className="relative">
                <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full scale-150" />
                <Image
                  src="/logo.jpeg"
                  alt="Atlas Excursion Tours"
                  width={200}
                  height={100}
                  className="relative h-20 w-auto"
                />
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 p-5 bg-background/50 rounded-2xl border border-border/30">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-foreground/50">Location</div>
                  <div className="font-medium text-foreground">Marrakech, Maroc</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-background/50 rounded-2xl border border-border/30">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-foreground/50">WhatsApp / {language === "fr" ? "Telephone" : "Phone"}</div>
                  <div className="font-medium text-foreground">+212 657 193 326</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-background/50 rounded-2xl border border-border/30">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-foreground/50">Email</div>
                  <div className="font-medium text-foreground">contact@atlasexcursion.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-background/50 rounded-2xl border border-border/30">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-foreground/50">
                    {language === "fr" ? "Disponibilite" : "Availability"}
                  </div>
                  <div className="font-medium text-foreground">24/7</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleWhatsApp}
                className="w-full py-4 bg-[#25D366] text-white font-medium rounded-full flex items-center justify-center gap-3 hover:bg-[#25D366]/90 transition-all hover:shadow-lg hover:shadow-[#25D366]/25 text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp
              </button>

              <a
                href="https://www.instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-full flex items-center justify-center gap-3 hover:opacity-90 transition-all text-lg"
              >
                <Instagram className="w-6 h-6" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
