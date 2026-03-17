"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, MapPin, Clock, Instagram } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"
const PHONE_NUMBER = "+212 657 193 326"
const INSTAGRAM_URL = "https://www.instagram.com/atlas_excursion_tours"

export function Contact() {
  const { t } = useLanguage()

  const whatsappMessage = t("contact.general.whatsapp")
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  const contactInfo = [
    {
      icon: MapPin,
      label: t("contact.location"),
      value: "Marrakech, Morocco",
    },
    {
      icon: Clock,
      label: t("contact.available"),
      value: "24/7",
    },
    {
      icon: Phone,
      label: "Phone",
      value: PHONE_NUMBER,
      href: `tel:${PHONE_NUMBER.replace(/\s/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: t("contact.whatsapp"),
      value: PHONE_NUMBER,
      href: whatsappUrl,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@atlas_excursion_tours",
      href: INSTAGRAM_URL,
    },
  ]

  return (
    <section id="contact" className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#C9A227]/5 via-transparent to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 gold-text-glow">
            {t("contact.title")}
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mt-6" />
        </div>

        {/* Contact Card */}
        <div className="gold-border rounded-2xl p-8 md:p-12 bg-[#0B0B0B] gold-glow">
          {/* Contact Info Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-[#C9A227]" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#C9A227] transition-colors font-medium"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Main CTA */}
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold px-10 py-6 text-lg gold-glow-hover transition-all duration-300"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-6 w-6" />
                {t("contact.cta")}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
