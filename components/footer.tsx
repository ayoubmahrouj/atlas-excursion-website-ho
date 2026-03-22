"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, MapPin, Mail } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { language } = useLanguage()

  const navLinks = [
    { href: "#", label: language === "fr" ? "Accueil" : "Home" },
    { href: "#excursions", label: "Excursions" },
    { href: "#tarifs", label: language === "fr" ? "Tarifs" : "Pricing" },
    { href: "#reviews", label: language === "fr" ? "Avis" : "Reviews" },
    { href: "#contact", label: "Contact" },
  ]

  const destinations = [
    { fr: "Desert d'Agafay", en: "Agafay Desert" },
    { fr: "Essaouira", en: "Essaouira" },
    { fr: "Vallee de l'Ourika", en: "Ourika Valley" },
    { fr: "Cascades d'Ouzoud", en: "Ouzoud Falls" },
    { fr: "Haut Atlas & Imlil", en: "Atlas Mountains" },
    { fr: "Ouarzazate", en: "Ouarzazate" },
    { fr: "Vol en Montgolfiere", en: "Hot Air Balloon" },
    { fr: "La Palmeraie", en: "La Palmeraie" },
  ]

  return (
    <footer className="bg-card border-t border-border/50">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={160}
              height={80}
              className="h-16 w-auto"
            />
            <p className="text-foreground/60 text-sm leading-relaxed">
              {language === "fr" 
                ? "Service de transport et d'excursions de luxe a Marrakech. Decouvrez le Maroc avec elegance."
                : "Luxury transport and excursion service in Marrakech. Discover Morocco with elegance."}
            </p>
            <a
              href="https://www.instagram.com/atlas_excursion_tours"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all inline-flex"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-medium text-foreground mb-6">
              {language === "fr" ? "Liens Rapides" : "Quick Links"}
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display text-lg font-medium text-foreground mb-6">
              Destinations
            </h4>
            <ul className="space-y-4">
              {destinations.map((dest, index) => (
                <li key={index}>
                  <span className="text-foreground/60 text-sm">
                    {language === "fr" ? dest.fr : dest.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-medium text-foreground mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-foreground/60 text-sm">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Marrakech, Maroc</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/60 text-sm">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span>+212 657 193 326</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/60 text-sm">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span>contact@atlasexcursion.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-foreground/50">
            &copy; {new Date().getFullYear()} Atlas Excursion Tours. {language === "fr" ? "Tous droits reserves." : "All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  )
}
