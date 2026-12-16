import { getContent } from "@/lib/content"
import { ReviewsForm } from "@/components/admin/reviews-form"
import { PageHeader } from "@/components/admin/ui"

export default async function AdminReviewsPage() {
  const content = await getContent()
  return (
    <div>
      <PageHeader
        title="Avis clients"
        subtitle="Gérez les témoignages affichés sur la page d'accueil."
      />
      <ReviewsForm initial={content.reviews} />
    </div>
  )
}
