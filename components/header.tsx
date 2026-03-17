"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#excursions", label: t("nav.excursions") },
    { href: "#transport", label: t("nav.transport") },
    { href: "#pricing", label: t("nav.pricing") },
    { href: "#reviews", label: t("nav.reviews") },
    { href: "#contact", label: t("nav.contact") },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-sm border-b border-border" 
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion"
              width={120}
              height={60}
              className="h-12 lg:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm tracking-[0.2em] uppercase hover-line text-foreground/80 hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-6">
            {/* Language Switcher */}
            <div className="hidden md:flex items-center gap-1 text-sm tracking-wider">
              <button
                onClick={() => setLanguage("fr")}
                className={`px-2 py-1 transition-colors ${
                  language === "fr" 
                    ? "text-foreground font-medium" 
                    : "text-foreground/50 hover:text-foreground"
                }`}
              >
                FR
              </button>
              <span className="text-foreground/30">/</span>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 transition-colors ${
                  language === "en" 
                    ? "text-foreground font-medium" 
                    : "text-foreground/50 hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            {/* Book Button */}
            <Link
              href="#contact"
              className="hidden md:inline-flex px-6 py-3 bg-foreground text-background text-sm tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors"
            >
              {t("nav.book")}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-background z-40 transition-transform duration-500 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl tracking-[0.2em] uppercase text-foreground"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={() => setLanguage("fr")}
              className={`text-lg tracking-wider ${
                language === "fr" ? "text-foreground font-medium" : "text-foreground/50"
              }`}
            >
              FR
            </button>
            <span className="text-foreground/30">|</span>
            <button
              onClick={() => setLanguage("en")}
              className={`text-lg tracking-wider ${
                language === "en" ? "text-foreground font-medium" : "text-foreground/50"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase"
          >
            {t("nav.book")}
          </Link>
        </div>
      </div>
    </header>
  )
}
