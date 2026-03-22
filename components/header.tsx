"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Globe, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#", label: language === "fr" ? "Accueil" : "Home" },
    { href: "#excursions", label: "Excursions" },
    { href: "#tarifs", label: language === "fr" ? "Tarifs" : "Pricing" },
    { href: "#contact", label: "Contact" },
  ]

  const handleWhatsApp = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite reserver une excursion."
      : "Hello, I would like to book an excursion."
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0A0A0A] shadow-lg" : "bg-[#0A0A0A]"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={140}
              height={70}
              className="h-12 md:h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="hidden md:flex items-center gap-2 border border-white/20 rounded-full px-3 py-1.5">
              <Globe className="w-4 h-4 text-white/60" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "fr" | "en")}
                className="bg-transparent text-sm font-medium text-white outline-none cursor-pointer"
              >
                <option value="fr" className="text-black">FR</option>
                <option value="en" className="text-black">EN</option>
              </select>
            </div>

            {/* WhatsApp Button */}
            <button
              onClick={handleWhatsApp}
              className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full font-medium text-sm hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              {language === "fr" ? "Reserver" : "Book Now"}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-white/10">
          <div className="container mx-auto px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-white/80 hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile Language & CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setLanguage("fr"); setIsMobileMenuOpen(false); }}
                  className={`px-4 py-2 text-sm font-medium rounded-full ${
                    language === "fr" ? "bg-primary text-white" : "bg-white/10 text-white"
                  }`}
                >
                  FR
                </button>
                <button
                  onClick={() => { setLanguage("en"); setIsMobileMenuOpen(false); }}
                  className={`px-4 py-2 text-sm font-medium rounded-full ${
                    language === "en" ? "bg-primary text-white" : "bg-white/10 text-white"
                  }`}
                >
                  EN
                </button>
              </div>
              <button
                onClick={() => { handleWhatsApp(); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
