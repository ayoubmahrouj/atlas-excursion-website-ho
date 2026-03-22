"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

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
    { href: "#reviews", label: language === "fr" ? "Avis" : "Reviews" },
    { href: "#contact", label: "Contact" },
  ]

  const handleBookNow = () => {
    const message = language === "fr" 
      ? "Bonjour, je souhaite faire une reservation avec Atlas Excursion Tours."
      : "Hello, I would like to make a reservation with Atlas Excursion Tours."
    window.open(`https://wa.me/212657193326?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "glass border-b border-border/50" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={140}
              height={70}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Book Now Button - Desktop */}
            <button
              onClick={handleBookNow}
              className="hidden lg:flex px-6 py-2.5 btn-gold text-sm"
            >
              {language === "fr" ? "Reserver" : "Book Now"}
            </button>

            {/* Language Switcher */}
            <div className="hidden md:flex items-center gap-1 text-sm">
              <button
                onClick={() => setLanguage("fr")}
                className={`px-2 py-1 transition-colors ${
                  language === "fr" ? "text-primary font-medium" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                FR
              </button>
              <span className="text-foreground/30">|</span>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 transition-colors ${
                  language === "en" ? "text-primary font-medium" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-card border border-border"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-primary" />
              ) : (
                <Menu className="w-5 h-5 text-primary" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden glass border-t border-border/50 animate-fade-in">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-foreground hover:text-primary transition-colors border-b border-border/30"
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={() => setLanguage("fr")}
                className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                  language === "fr" ? "bg-primary text-primary-foreground" : "bg-card text-foreground border border-border"
                }`}
              >
                Francais
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                  language === "en" ? "bg-primary text-primary-foreground" : "bg-card text-foreground border border-border"
                }`}
              >
                English
              </button>
            </div>

            {/* Mobile Book Button */}
            <button
              onClick={handleBookNow}
              className="w-full py-3 btn-gold text-center mt-4"
            >
              {language === "fr" ? "Reserver" : "Book Now"}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
