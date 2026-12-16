import { getContent } from "@/lib/content"
import { PricingForm } from "@/components/admin/pricing-form"
import { PageHeader } from "@/components/admin/ui"

export default async function AdminPricingPage() {
  const content = await getContent()
  return (
    <div>
      <PageHeader
        title="Tarifs"
        subtitle="Modifiez les catégories, les services et les prix affichés sur le site."
      />
      <PricingForm initial={content.pricing} />
    </div>
  )
}
