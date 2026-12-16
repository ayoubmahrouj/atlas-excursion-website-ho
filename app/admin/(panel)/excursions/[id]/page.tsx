import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { getContent } from "@/lib/content"
import { ExcursionForm } from "@/components/admin/excursion-form"

export default async function AdminEditExcursionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const content = await getContent()
  const excursion = content.excursions.find((e) => e.id === id)
  if (!excursion) notFound()

  return (
    <div>
      <Link
        href="/admin/excursions"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="h-4 w-4" /> Retour aux excursions
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">
        Modifier « {excursion.name.fr || excursion.name.en} »
      </h1>
      <ExcursionForm initial={excursion} />
    </div>
  )
}
