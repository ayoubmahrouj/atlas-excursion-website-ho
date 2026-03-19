"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Phone, Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t, language } = useLanguage()

  const navLinks = [
    { href: "#excursions", label: t("nav.excursions") },
    { href: "#transport", label: t("nav.transport") },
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
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-16 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={160}
              height={80}
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-background/60 leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium tracking-[0.15em] uppercase mb-6">{t("footer.quicklinks")}</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/60 hover:text-background transition-colors animated-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-sm font-medium tracking-[0.15em] uppercase mb-6">
              {language === "fr" ? "Destinations" : "Destinations"}
            </h4>
            <ul className="space-y-4">
              {destinations.map((dest) => (
                <li key={dest}>
                  <span className="text-background/60">{dest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium tracking-[0.15em] uppercase mb-6">{t("footer.contact")}</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-background/60">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Marrakech, Morocco</span>
              </li>
              <li className="flex items-center gap-3 text-background/60">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+212 657 193 326</span>
              </li>
              <li className="flex items-center gap-3 text-background/60">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@atlasexcursion.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 lg:px-16 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/40">
            <div>
              &copy; {new Date().getFullYear()} Atlas Excursion Tours. {t("footer.rights")}
            </div>
            <div className="flex items-center gap-6">
              <span>Marrakech, Morocco</span>
              <span className="w-1 h-1 bg-background/30" />
              <span>{language === "fr" ? "Service Premium" : "Premium Service"}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
