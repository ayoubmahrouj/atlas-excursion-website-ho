"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t, language } = useLanguage()

  const navLinks = [
    { href: "#excursions", label: t("nav.excursions") },
    { href: "#pricing", label: t("nav.pricing") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#contact", label: t("nav.contact") },
  ]

  const destinations = [
    "Agafay Desert",
    "Essaouira",
    "Ourika Valley",
    "Ouzoud Falls",
    "Atlas Mountains",
    "Ouarzazate",
  ]

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={140}
              height={70}
              className="h-14 w-auto"
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              {language === "fr" 
                ? "Service de transport et d'excursions premium a Marrakech."
                : "Premium transport and excursion service in Marrakech."}
            </p>
            <a
              href="https://instagram.com/atlas_excursion_tours"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all inline-flex"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              {language === "fr" ? "Liens Rapides" : "Quick Links"}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              {language === "fr" ? "Destinations" : "Destinations"}
            </h4>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest}>
                  <span className="text-muted-foreground text-sm">{dest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-foreground mb-4">
              {language === "fr" ? "Contact" : "Contact"}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Marrakech, Morocco</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+212 657 193 326</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Atlas Excursion Tours. {language === "fr" ? "Tous droits reserves." : "All rights reserved."}
          </div>
        </div>
      </div>
    </footer>
  )
}
