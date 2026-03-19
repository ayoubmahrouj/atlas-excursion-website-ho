"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative container mx-auto px-6 lg:px-16 pt-32 lg:pt-40 pb-16">
        {/* Top Badge */}
        <div className="flex justify-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-border bg-background">
            <div className="w-2 h-2 bg-accent animate-pulse" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">
              {language === "fr" ? "Service Premium Marrakech" : "Premium Service Marrakech"}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-5xl mx-auto">
          {/* Logo Display */}
          <div className="flex justify-center mb-10 animate-fade-in-up">
            <Image
              src="/logo.jpeg"
              alt="Atlas Excursion Tours"
              width={280}
              height={140}
              className="h-28 lg:h-36 w-auto"
              priority
            />
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.05] tracking-tight mb-8 animate-fade-in-up delay-200 opacity-0">
            <span className="block text-balance">
              {language === "fr" ? "Transport VIP &" : "VIP Transport &"}
            </span>
            <span className="block text-balance gradient-text">
              {language === "fr" ? "Excursions de Luxe" : "Luxury Excursions"}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12 animate-fade-in-up delay-300 opacity-0">
            {t("hero.subtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-in-up delay-400 opacity-0">
            <Link
              href="#excursions"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm font-medium tracking-wide hover:bg-accent transition-all"
            >
              {t("hero.cta1")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-foreground text-foreground text-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-all"
            >
              <Play className="w-4 h-4" />
              {t("hero.cta2")}
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in-up delay-500 opacity-0">
            <div className="text-center">
              <div className="font-display text-4xl lg:text-5xl font-medium number-display">500+</div>
              <div className="text-sm text-muted-foreground mt-2 tracking-wide">
                {language === "fr" ? "Clients Satisfaits" : "Happy Clients"}
              </div>
            </div>
            <div className="text-center border-x border-border">
              <div className="font-display text-4xl lg:text-5xl font-medium number-display">8+</div>
              <div className="text-sm text-muted-foreground mt-2 tracking-wide">
                {language === "fr" ? "Destinations" : "Destinations"}
              </div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl lg:text-5xl font-medium number-display">24/7</div>
              <div className="text-sm text-muted-foreground mt-2 tracking-wide">
                {language === "fr" ? "Disponibilite" : "Availability"}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-foreground/50 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-y border-border bg-muted/50 py-5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 mx-6">
              {["Agafay Desert", "Essaouira", "Ourika Valley", "Ouzoud Falls", "Atlas Mountains", "Ouarzazate", "Ait Ben Haddou", "Hot Air Balloon"].map((dest) => (
                <span key={dest} className="flex items-center gap-12">
                  <span className="text-sm font-medium tracking-[0.15em] uppercase text-muted-foreground">{dest}</span>
                  <span className="w-1.5 h-1.5 bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
