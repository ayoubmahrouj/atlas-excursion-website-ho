"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Compass,
  Tags,
  MessageSquareQuote,
  Settings,
  type LucideIcon,
} from "lucide-react"

const LINKS: { href: string; label: string; icon: LucideIcon; exact?: boolean }[] = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { href: "/admin/excursions", label: "Excursions", icon: Compass },
  { href: "/admin/tarifs", label: "Tarifs", icon: Tags },
  { href: "/admin/avis", label: "Avis clients", icon: MessageSquareQuote },
  { href: "/admin/parametres", label: "Paramètres", icon: Settings },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-wrap gap-1 md:flex-col">
      {LINKS.map((link) => {
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href)
        const Icon = link.icon
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-[#C9A227] text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
