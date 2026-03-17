"use client"

import { Phone, MapPin, Clock, ArrowRight } from "lucide-react"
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
    <section id="contact" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
                {language === "fr" ? "Contactez-nous" : "Get in Touch"}
              </span>
              <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-[-0.02em]">
                {t("contact.title")}
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              {t("contact.subtitle")}
            </p>

            {/* Contact Info */}
            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-border flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">Location</div>
                  <div className="font-medium">{t("contact.location")}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-border flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">WhatsApp</div>
                  <div className="font-medium">+212 657 193 326</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-border flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">
                    {language === "fr" ? "Disponibilite" : "Availability"}
                  </div>
                  <div className="font-medium">{t("contact.available")}</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleWhatsApp}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase hover:gap-5 transition-all mt-4"
            >
              {t("contact.cta")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right - Large CTA Box */}
          <div className="bg-foreground text-background p-10 lg:p-16 flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="text-sm tracking-[0.3em] uppercase text-background/60 mb-4">
                {language === "fr" ? "Pret a voyager?" : "Ready to travel?"}
              </div>
              <h3 className="font-display text-3xl lg:text-4xl xl:text-5xl leading-tight">
                {language === "fr" 
                  ? "Reservez votre excursion de reve aujourd'hui" 
                  : "Book your dream excursion today"}
              </h3>
            </div>

            <div className="mt-8">
              <button
                onClick={handleWhatsApp}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-background text-foreground text-sm tracking-[0.15em] uppercase hover:gap-5 transition-all"
              >
                WhatsApp
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
