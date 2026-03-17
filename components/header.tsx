"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"

const WHATSAPP_NUMBER = "212657193326"

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { key: "nav.home", href: "#home" },
    { key: "nav.excursions", href: "#excursions" },
    { key: "nav.transport", href: "#transport" },
    { key: "nav.pricing", href: "#pricing" },
    { key: "nav.reviews", href: "#reviews" },
    { key: "nav.contact", href: "#contact" },
  ]

  const bookingMessage = language === "fr" 
    ? "Bonjour, je souhaite faire une réservation avec Atlas Excursion Tours."
    : "Hello, I would like to make a booking with Atlas Excursion Tours."

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingMessage)}`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass border-b border-[#C9A227]/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="#home" className="flex-shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={120}
              height={60}
              className="h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="text-white/80 hover:text-[#C9A227] transition-colors duration-300 text-sm font-medium tracking-wide"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 text-sm">
              <button
                onClick={() => setLanguage("fr")}
                className={`px-2 py-1 transition-colors ${
                  language === "fr" ? "text-[#C9A227]" : "text-white/60 hover:text-white"
                }`}
              >
                FR
              </button>
              <span className="text-white/40">|</span>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 transition-colors ${
                  language === "en" ? "text-[#C9A227]" : "text-white/60 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            {/* Book Button */}
            <Button
              asChild
              className="bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold px-6 gold-glow-hover transition-all duration-300"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {t("nav.book")}
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden glass border-t border-[#C9A227]/20">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="block text-white/80 hover:text-[#C9A227] transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(link.key)}
              </Link>
            ))}
            
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-4 py-2">
              <button
                onClick={() => setLanguage("fr")}
                className={`transition-colors ${
                  language === "fr" ? "text-[#C9A227]" : "text-white/60"
                }`}
              >
                Français
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`transition-colors ${
                  language === "en" ? "text-[#C9A227]" : "text-white/60"
                }`}
              >
                English
              </button>
            </div>

            {/* Mobile Book Button */}
            <Button
              asChild
              className="w-full bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {t("nav.book")}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
