import Link from "next/link"
import { ArrowRight, Compass, Image as ImageIcon, Plus, Tags, MessageSquareQuote, Settings } from "lucide-react"
import { getContent } from "@/lib/content"
import { Card, PageHeader, btnPrimary, btnGhost } from "@/components/admin/ui"

export default async function AdminDashboardPage() {
  const content = await getContent()

  const totalExcursions = content.excursions.length
  const activeExcursions = content.excursions.filter((e) => e.active).length
  const totalImages = content.excursions.reduce((sum, e) => sum + e.images.length, 0)
  const totalServices = content.pricing.categories.reduce((sum, c) => sum + c.services.length, 0)
  const totalReviews = content.reviews.items.length

  const stats = [
    { label: "Excursions", value: totalExcursions, sub: `${activeExcursions} publiée(s)`, icon: Compass, href: "/admin/excursions" },
    { label: "Images", value: totalImages, sub: "dans les excursions", icon: ImageIcon, href: "/admin/excursions" },
    { label: "Services tarifés", value: totalServices, sub: `${content.pricing.categories.length} catégorie(s)`, icon: Tags, href: "/admin/tarifs" },
    { label: "Avis clients", value: totalReviews, sub: "témoignages publiés", icon: MessageSquareQuote, href: "/admin/avis" },
  ]

  return (
    <div>
      <PageHeader
        title="Tableau de bord"
        subtitle="Bienvenue dans l'espace de gestion de votre site Atlas Excursion Tours."
        actions={
          <Link href="/admin/excursions/new" className={btnPrimary}>
            <Plus className="h-4 w-4" />
            Nouvelle excursion
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.label} href={stat.href}>
              <Card className="h-full transition hover:border-[#C9A227] hover:shadow-md">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A227]/10 text-[#C9A227]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-3xl font-bold text-neutral-900">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-neutral-700">{stat.label}</div>
                <div className="text-xs text-neutral-400">{stat.sub}</div>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-1 text-lg font-bold text-neutral-900">Gérer les excursions</h2>
          <p className="mb-5 text-sm text-neutral-500">
            Ajoutez de nouvelles excursions, modifiez les prix et descriptions, ajoutez ou supprimez
            des photos, activez ou masquez une excursion.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/excursions" className={btnPrimary}>
              Voir les excursions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/admin/excursions/new" className={btnGhost}>
              <Plus className="h-4 w-4" /> Ajouter
            </Link>
          </div>
        </Card>

        <Card>
          <h2 className="mb-1 text-lg font-bold text-neutral-900">Contenu du site</h2>
          <p className="mb-5 text-sm text-neutral-500">
            Modifiez les textes d&apos;accueil, les coordonnées (WhatsApp, téléphone, email,
            Instagram), les tarifs, les avis et les images principales.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/parametres" className={btnGhost}>
              <Settings className="h-4 w-4" /> Paramètres
            </Link>
            <Link href="/admin/tarifs" className={btnGhost}>
              <Tags className="h-4 w-4" /> Tarifs
            </Link>
            <Link href="/admin/avis" className={btnGhost}>
              <MessageSquareQuote className="h-4 w-4" /> Avis
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
