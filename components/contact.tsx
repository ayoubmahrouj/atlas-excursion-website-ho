"use client"

import Image from "next/image"
import { Phone, MapPin, MessageCircle, Instagram, Mail } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Contact() {
  const { language, content } = useLanguage()
  const { site, contact } = content
  const pick = (value: { fr: string; en: string }) => (language === "fr" ? value.fr : value.en)

  const handleWhatsApp = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite plus d'informations sur vos services."
      : "Hello, I would like more information about your services."
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {pick(contact.badge)}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {pick(contact.title)}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {pick(contact.subtitle)}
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
            <div className="text-white/80">+{site.whatsapp}</div>
          </button>

          {/* Phone */}
          <a
            href={`tel:+${site.phone.replace(/[^0-9]/g, "")}`}
            className="bg-primary rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <div className="text-white font-bold text-lg mb-2">
              {language === "fr" ? "Téléphone" : "Phone"}
            </div>
            <div className="text-white/80">{site.phone}</div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${site.email}`}
            className="bg-[#0A0A0A] rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group border border-white/10"
          >
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <div className="text-white font-bold text-lg mb-2">Email</div>
            <div className="text-white/80 text-sm break-all">{site.email}</div>
          </a>

          {/* Instagram */}
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-8 text-center hover:brightness-110 transition-all shadow-lg group"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <Instagram className="w-8 h-8 text-white" />
            </div>
            <div className="text-white font-bold text-lg mb-2">Instagram</div>
            <div className="text-white/80">{site.instagramHandle}</div>
          </a>
        </div>

        {/* Location Card */}
        <div className="max-w-lg mx-auto">
          <div className="bg-[#0A0A0A] rounded-3xl p-8 text-center shadow-xl">
            <div className="flex justify-center mb-6">
              <Image
                src={site.logo}
                alt={site.brand}
                width={160}
                height={80}
                className="h-16 w-auto"
              />
            </div>
            <div className="flex items-center justify-center gap-3 text-white">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-lg font-medium">{pick(site.location)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
