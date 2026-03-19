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
      setIsScrolled(window.scrollY > 20)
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
          ? "bg-background/95 backdrop-blur-md shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-16">
        <nav className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex-shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={140}
              height={70}
              className="h-14 lg:h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation - Center */}
          <div className="hidden lg:flex items-center justify-center flex-1 px-12">
            <div className="flex items-center gap-10">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium tracking-wide text-foreground/70 hover:text-foreground transition-colors animated-underline"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="hidden md:flex items-center border border-border">
              <button
                onClick={() => setLanguage("fr")}
                className={`px-3 py-2 text-xs font-medium tracking-wider transition-all ${
                  language === "fr" 
                    ? "bg-foreground text-background" 
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-2 text-xs font-medium tracking-wider transition-all ${
                  language === "en" 
                    ? "bg-foreground text-background" 
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            {/* Book Button */}
            <Link
              href="#contact"
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium tracking-wide hover:bg-accent transition-colors"
            >
              {t("nav.book")}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-12 h-12 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {/* Mobile Logo */}
          <Image
            src="/logo.jpeg"
            alt="Atlas Excursion Tours"
            width={180}
            height={90}
            className="h-20 w-auto mb-8"
          />

          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-display text-3xl text-foreground hover:text-accent transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-6 mt-8 border border-border">
            <button
              onClick={() => setLanguage("fr")}
              className={`px-4 py-2 text-sm font-medium tracking-wider transition-all ${
                language === "fr" ? "bg-foreground text-background" : "text-foreground/60"
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 text-sm font-medium tracking-wider transition-all ${
                language === "en" ? "bg-foreground text-background" : "text-foreground/60"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 px-10 py-4 bg-foreground text-background text-sm font-medium tracking-wide hover:bg-accent transition-colors"
          >
            {t("nav.book")}
          </Link>
        </div>
      </div>
    </header>
  )
}
