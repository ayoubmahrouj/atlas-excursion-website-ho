"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"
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

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion"
              width={150}
              height={75}
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-background/70 max-w-md leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/atlas_excursion_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6">{t("footer.quicklinks")}</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors hover-line"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-[0.2em] uppercase mb-6">{t("footer.contact")}</h4>
            <ul className="space-y-4 text-background/70">
              <li>Marrakech, Morocco</li>
              <li>+212 657 193 326</li>
              <li>contact@atlasexcursion.com</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
            <div>
              {new Date().getFullYear()} Atlas Excursion. {t("footer.rights")}
            </div>
            <div className="flex items-center gap-6">
              <span>{language === "fr" ? "Marrakech, Maroc" : "Marrakech, Morocco"}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
