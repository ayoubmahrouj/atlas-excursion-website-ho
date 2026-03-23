"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, MapPin, MessageCircle, Mail } from "lucide-react"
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
    { fr: "Ouarzazate & Ait Ben Haddou", en: "Ouarzazate" },
  ]

  return (
    <footer className="bg-[#0A0A0A] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={160}
              height={80}
              className="h-16 w-auto"
            />
            <p className="text-white/50 leading-relaxed">
              {language === "fr" 
                ? "Service de transport et d'excursions de luxe a Marrakech. Decouvrez le Maroc avec elegance et confort."
                : "Luxury transport and excursion service in Marrakech. Discover Morocco with elegance and comfort."}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/212657193326"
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
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">
              Destinations
            </h4>
            <ul className="space-y-4">
              {destinations.map((dest, index) => (
                <li key={index}>
                  <span className="text-white/50">
                    {language === "fr" ? dest.fr : dest.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">
              Contact
            </h4>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span>Marrakech, Maroc</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span>+212 667 102 024</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm">hichamaittadrart9@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 text-white/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-primary" />
                </div>
                <span>@atlas_excursion_tours</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-white/30">
            &copy; {new Date().getFullYear()} Atlas Excursion Tours. {language === "fr" ? "Tous droits reserves." : "All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  )
}
