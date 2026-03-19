"use client"

import Image from "next/image"
import { ArrowRight, Shield, Clock, Star, Car } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const WHATSAPP_NUMBER = "212657193326"

export function Transport() {
  const { t, language } = useLanguage()

  const handleWhatsApp = () => {
    const message = t("transport.whatsapp")
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const features = [
    {
      icon: Car,
      title: t("transport.features.comfort"),
      desc: t("transport.features.comfort.desc"),
    },
    {
      icon: Star,
      title: t("transport.features.driver"),
      desc: t("transport.features.driver.desc"),
    },
    {
      icon: Clock,
      title: t("transport.features.available"),
      desc: t("transport.features.available.desc"),
    },
  ]

  return (
    <section id="transport" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden parallax-container shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&q=80"
                alt="Mercedes V-Class VIP Transport"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 lg:-right-12 bg-foreground text-background p-8 shadow-2xl">
              <div className="text-center">
                <div className="font-display text-4xl font-medium">24/7</div>
                <div className="text-sm text-background/70 mt-1 tracking-wide">
                  {language === "fr" ? "Service" : "Service"}
                </div>
              </div>
            </div>

            {/* Accent Line */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-32 bg-accent hidden lg:block" />
          </div>

          {/* Content Side */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="gold-line mb-6" />
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
                {language === "fr" ? "Transport Premium" : "Premium Transport"}
              </span>
              <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-tight">
                {t("transport.title")}
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("transport.desc")}
            </p>

            {/* Features */}
            <div className="space-y-6 pt-4">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-5 p-5 bg-background border border-border hover:border-accent transition-colors card-glow"
                >
                  <div className="w-12 h-12 bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleWhatsApp}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm font-medium tracking-wide hover:bg-accent transition-all mt-6"
            >
              {t("transport.cta")}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
