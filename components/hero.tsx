"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center pt-24 lg:pt-0">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1 space-y-8">
              <div className="overflow-hidden">
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[0.95] tracking-[-0.02em] animate-fade-in-up">
                  <span className="block text-balance">
                    {language === "fr" ? "Transport &" : "Luxury Transport"}
                  </span>
                  <span className="block italic text-balance">
                    {language === "fr" ? "Excursions de Luxe" : "& Excursions"}
                  </span>
                </h1>
              </div>
              
              <p className="text-lg lg:text-xl text-muted-foreground max-w-lg leading-relaxed animate-fade-in-up delay-200 opacity-0">
                {t("hero.subtitle")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400 opacity-0">
                <Link
                  href="#excursions"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase hover:gap-5 transition-all"
                >
                  {t("hero.cta1")}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 border border-foreground text-foreground text-sm tracking-[0.15em] uppercase hover:bg-foreground hover:text-background transition-colors"
                >
                  {t("hero.cta2")}
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden animate-scale-in delay-200 opacity-0">
                <Image
                  src="/hero-bg.jpg"
                  alt="Luxury travel in Morocco"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-card p-6 lg:p-8 shadow-2xl animate-fade-in-up delay-500 opacity-0">
                <div className="text-4xl lg:text-5xl font-display font-medium">500+</div>
                <div className="text-sm tracking-[0.15em] uppercase text-muted-foreground mt-1">
                  {language === "fr" ? "Clients Satisfaits" : "Happy Clients"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-y border-border py-4 overflow-hidden mt-12 lg:mt-0">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-4">
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Agafay Desert</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Essaouira</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Ourika Valley</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Ouzoud Falls</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Atlas Mountains</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Ouarzazate</span>
              <span className="w-2 h-2 bg-accent rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
