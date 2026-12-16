"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, MapPin, MessageCircle, Mail } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { language, content } = useLanguage()
  const { site, excursions } = content
  const pick = (value: { fr: string; en: string }) => (language === "fr" ? value.fr : value.en)

  const navLinks = [
    { href: "#", label: language === "fr" ? "Accueil" : "Home" },
    { href: "#excursions", label: "Excursions" },
    { href: "#tarifs", label: language === "fr" ? "Tarifs" : "Pricing" },
    { href: "#contact", label: "Contact" },
  ]

  const destinations = excursions.filter((e) => e.active).slice(0, 6).map((e) => pick(e.name))

  return (
    <footer className="bg-[#0A0A0A] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src={site.logo}
              alt={site.brand}
              width={160}
              height={80}
              className="h-16 w-auto"
            />
            <p className="text-white/50 leading-relaxed">
              {language === "fr"
                ? "Service de transport et d'excursions de luxe à Marrakech. Découvrez le Maroc avec élégance et confort."
                : "Luxury transport and excursion service in Marrakech. Discover Morocco with elegance and comfort."}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">
              {language === "fr" ? "Liens Rapides" : "Quick Links"}
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Destinations</h4>
            <ul className="space-y-4">
              {destinations.map((dest, index) => (
                <li key={index}>
                  <span className="text-white/50">{dest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Contact</h4>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span>{pick(site.location)}</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span>{site.phone}</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm break-all">{site.email}</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-primary" />
                </div>
                <span>{site.instagramHandle}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-white/30">
            &copy; {new Date().getFullYear()} {site.brand}.{" "}
            {language === "fr" ? "Tous droits réservés." : "All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  )
}
