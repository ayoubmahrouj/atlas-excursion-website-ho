import type { Metadata } from "next"
import Link from "next/link"
import { ExternalLink, LogOut } from "lucide-react"
import { requireSession } from "@/lib/auth"
import { logoutAction } from "@/lib/admin-actions"
import { getContent } from "@/lib/content"
import { AdminNav } from "@/components/admin/nav"

export const metadata: Metadata = {
  title: "Administration | Atlas Excursion Tours",
  robots: { index: false, follow: false },
}

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession()
  const content = await getContent()

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <div className="flex min-h-screen flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="flex w-full flex-col bg-[#0A0A0A] text-white md:sticky md:top-0 md:h-screen md:w-64 md:flex-shrink-0">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227] text-sm font-bold text-white">
              A
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">{content.site.brand}</div>
              <div className="text-[11px] uppercase tracking-wider text-white/40">
                Espace administration
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 md:p-4">
            <AdminNav />
          </div>

          <div className="space-y-2 border-t border-white/10 p-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Voir le site
            </Link>
            <div className="truncate px-3 text-xs text-white/40">{session.sub}</div>
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 transition hover:bg-red-500/20 hover:text-red-300"
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </button>
            </form>
          </div>
        </aside>

        {/* Content */}
        <main className="w-full max-w-6xl flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}
