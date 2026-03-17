"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Instagram, Phone, MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"
const PHONE_NUMBER = "+212 657 193 326"
const INSTAGRAM_URL = "https://www.instagram.com/atlas_excursion_tours"

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { key: "nav.home", href: "#home" },
    { key: "nav.excursions", href: "#excursions" },
    { key: "nav.transport", href: "#transport" },
    { key: "nav.pricing", href: "#pricing" },
    { key: "nav.reviews", href: "#reviews" },
    { key: "nav.contact", href: "#contact" },
  ]

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#C9A227]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={180}
              height={90}
              className="h-20 w-auto mb-6"
            />
            <p className="text-white/60 max-w-md leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#C9A227] font-semibold mb-6">{t("footer.quicklinks")}</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A227] transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#C9A227] font-semibold mb-6">{t("footer.contact")}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-white/60 hover:text-[#C9A227] transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  {PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-[#C9A227] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-[#C9A227] transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                  @atlas_excursion_tours
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-black transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center text-[#C9A227] hover:bg-[#C9A227] hover:text-black transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#C9A227]/20 mt-12 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Atlas Excursion Tours. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  )
}
