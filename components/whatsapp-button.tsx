"use client"

import { useLanguage } from "@/lib/language-context"
import { MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "212657193326"

export function WhatsAppButton() {
  const { t } = useLanguage()

  const whatsappMessage = t("contact.general.whatsapp")
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#C9A227] hover:bg-[#D4AF37] rounded-full flex items-center justify-center text-black shadow-lg animate-gold-pulse transition-all duration-300 hover:scale-110"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
