"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, MapPin, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { language } = useLanguage()

  const navLinks = [
    { href: "#", label: language === "fr" ? "Accueil" : "Home" },
    { href: "#excursions", label: "Excursions" },
    { href: "#tarifs", label: language === "fr" ? "Tarifs" : "Pricing" },
    { href: "#contact", label: "Contact" },
  ]

  const destinations = [
    { fr: "Desert d'Agafay", en: "Agafay Desert" },
    { fr: "Essaouira", en: "Essaouira" },
    { fr: "Vallee de l'Ourika", en: "Ourika Valley" },
    { fr: "Cascades d'Ouzoud", en: "Ouzoud Falls" },
    { fr: "Haut Atlas & Imlil", en: "Atlas Mountains" },
    { fr: "Ouarzazate", en: "Ouarzazate" },
  ]

  return (
    <footer className="bg-[#0D0D0D] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={140}
              height={70}
              className="h-14 w-auto"
            />
            <p className="text-white/60 text-sm leading-relaxed">
              {language === "fr" 
                ? "Service de transport et d'excursions de luxe a Marrakech. Decouvrez le Maroc avec elegance."
                : "Luxury transport and excursion service in Marrakech. Discover Morocco with elegance."}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/212657193326"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5">
              {language === "fr" ? "Liens Rapides" : "Quick Links"}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-semibold text-white mb-5">
              Destinations
            </h4>
            <ul className="space-y-3">
              {destinations.map((dest, index) => (
                <li key={index}>
                  <span className="text-white/60 text-sm">
                    {language === "fr" ? dest.fr : dest.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Marrakech, Maroc</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+212 657 193 326</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Instagram className="w-5 h-5 text-primary flex-shrink-0" />
                <span>@atlas_excursion_tours</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5">
          <div className="text-center text-sm text-white/40">
            &copy; {new Date().getFullYear()} Atlas Excursion Tours. {language === "fr" ? "Tous droits reserves." : "All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  )
}
