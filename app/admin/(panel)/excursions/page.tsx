import { getContent } from "@/lib/content"
import { ExcursionsList } from "@/components/admin/excursions-list"

export default async function AdminExcursionsPage() {
  const content = await getContent()
  return <ExcursionsList excursions={content.excursions} />
}
