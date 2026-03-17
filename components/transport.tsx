"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Car, User, Clock, MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"

export function Transport() {
  const { t } = useLanguage()

  const whatsappMessage = t("transport.whatsapp")
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  const features = [
    {
      icon: Car,
      title: t("transport.features.comfort"),
      desc: t("transport.features.comfort.desc"),
    },
    {
      icon: User,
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
    <section id="transport" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(#C9A227 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 gold-text-glow">
              {t("transport.title")}
            </h2>
            <p className="text-[#C9A227] text-xl mb-6">
              {t("transport.subtitle")}
            </p>
            <p className="text-white/70 text-lg mb-8">
              {t("transport.desc")}
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/30 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-[#C9A227]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                    <p className="text-white/60 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button
              asChild
              size="lg"
              className="bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold px-8 gold-glow-hover transition-all duration-300"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                {t("transport.cta")}
              </a>
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="gold-border rounded-lg overflow-hidden gold-glow">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2070"
                alt="Mercedes V-Class Luxury Transport"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-[#C9A227]/30 rounded-lg" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-[#C9A227]/20 rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
