import { getContent } from "@/lib/content"
import { SettingsForm } from "@/components/admin/settings-form"
import { Alert, PageHeader } from "@/components/admin/ui"

export default async function AdminSettingsPage() {
  const content = await getContent()
  const initial = {
    site: content.site,
    hero: content.hero,
    stats: content.stats,
    excursionsIntro: content.excursionsIntro,
    transport: content.transport,
    contact: content.contact,
  }

  const usingDefaultPassword =
    !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD

  return (
    <div>
      <PageHeader
        title="Paramètres du site"
        subtitle="Textes, coordonnées, images principales et chiffres clés."
      />

      {usingDefaultPassword ? (
        <div className="mb-6">
          <Alert type="info">
            Sécurité : vous utilisez les identifiants par défaut. Définissez les variables
            d&apos;environnement <strong>ADMIN_EMAIL</strong>, <strong>ADMIN_PASSWORD</strong> et{" "}
            <strong>SESSION_SECRET</strong> avant la mise en ligne.
          </Alert>
        </div>
      ) : null}

      <SettingsForm initial={initial} />
    </div>
  )
}
