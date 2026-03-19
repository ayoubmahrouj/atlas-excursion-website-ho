"use client"

import Image from "next/image"
import { Phone, MapPin, Clock, ArrowRight, MessageCircle } from "lucide-react"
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
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="space-y-10">
            <div>
              <div className="gold-line mb-6" />
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                {language === "fr" ? "Contactez-nous" : "Get in Touch"}
              </span>
              <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-tight">
                {t("contact.title")}
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("contact.subtitle")}
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-5 p-5 bg-muted/50 border border-border">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Location</div>
                  <div className="font-medium">{t("contact.location")}</div>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 bg-muted/50 border border-border">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">WhatsApp</div>
                  <div className="font-medium">+212 657 193 326</div>
                </div>
              </div>

              <div className="flex items-center gap-5 p-5 bg-muted/50 border border-border">
                <div className="w-12 h-12 bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {language === "fr" ? "Disponibilite" : "Availability"}
                  </div>
                  <div className="font-medium">{t("contact.available")}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - CTA Card */}
          <div className="relative">
            <div className="bg-foreground text-background p-10 lg:p-14 h-full flex flex-col justify-between min-h-[500px]">
              {/* Logo */}
              <div className="mb-8">
                <Image
                  src="/logo.jpeg"
                  alt="Atlas Excursion Tours"
                  width={160}
                  height={80}
                  className="h-16 w-auto brightness-0 invert"
                />
              </div>

              <div>
                <div className="text-xs tracking-[0.3em] uppercase text-background/50 mb-4">
                  {language === "fr" ? "Pret a voyager?" : "Ready to travel?"}
                </div>
                <h3 className="font-display text-3xl lg:text-4xl xl:text-5xl leading-tight mb-8">
                  {language === "fr" 
                    ? "Reservez votre excursion de reve des maintenant" 
                    : "Book your dream excursion today"}
                </h3>

                <button
                  onClick={handleWhatsApp}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground text-sm font-medium tracking-wide hover:bg-background hover:text-foreground transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
