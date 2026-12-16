import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ExcursionForm } from "@/components/admin/excursion-form"

export default function AdminNewExcursionPage() {
  return (
    <div>
      <Link
        href="/admin/excursions"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="h-4 w-4" /> Retour aux excursions
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">Nouvelle excursion</h1>
      <ExcursionForm />
    </div>
  )
}
