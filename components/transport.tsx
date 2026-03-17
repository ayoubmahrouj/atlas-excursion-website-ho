"use client"

import Image from "next/image"
import { ArrowRight, Shield, Clock, Star } from "lucide-react"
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
      icon: Shield,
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
    <section id="transport" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200"
                alt="Mercedes V-Class VIP Transport"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Element */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-card p-6 lg:p-8 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent flex items-center justify-center">
                  <span className="text-2xl font-display font-medium text-accent-foreground">24/7</span>
                </div>
                <div>
                  <div className="font-medium">{language === "fr" ? "Service" : "Service"}</div>
                  <div className="text-sm text-muted-foreground">{language === "fr" ? "Disponible" : "Available"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
                {language === "fr" ? "Transport Premium" : "Premium Transport"}
              </span>
              <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-4 tracking-[-0.02em]">
                {t("transport.title")}
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              {t("transport.desc")}
            </p>

            {/* Features */}
            <div className="space-y-6 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-border flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleWhatsApp}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase hover:gap-5 transition-all mt-4"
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
