"use client"

import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function WhatsAppButton() {
  const { language, content } = useLanguage()

  const handleClick = () => {
    const message = language === "fr"
      ? "Bonjour, je souhaite plus d'informations sur vos excursions."
      : "Hello, I would like more information about your tours."
    window.open(
      `https://wa.me/${content.site.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    )
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white flex items-center justify-center rounded-full shadow-2xl hover:scale-110 transition-transform animate-pulse-whatsapp"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </button>
  )
}
