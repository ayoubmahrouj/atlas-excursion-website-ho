"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Plus, Save, Trash2 } from "lucide-react"
import { saveSettingsAction } from "@/lib/admin-actions"
import type { ActionResult, Localized, SettingsInput, Stat } from "@/lib/content-types"
import { ImageManager } from "@/components/admin/image-manager"
import { Alert, Card, Field, btnGhost, btnPrimary, inputClass } from "@/components/admin/ui"

function Loc({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string
  value: Localized
  onChange: (v: Localized) => void
  multiline?: boolean
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(["fr", "en"] as const).map((lang) => (
        <Field key={lang} label={`${label} (${lang.toUpperCase()})`}>
          {multiline ? (
            <textarea
              rows={3}
              value={value[lang]}
              onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
              className={inputClass}
            />
          ) : (
            <input
              value={value[lang]}
              onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
              className={inputClass}
            />
          )}
        </Field>
      ))}
    </div>
  )
}

function SingleImage({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (url: string) => void
}) {
  return (
    <div>
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">{label}</div>
      <ImageManager value={value ? [value] : []} onChange={(urls) => onChange(urls[0] || "")} max={1} />
    </div>
  )
}

export function SettingsForm({ initial }: { initial: SettingsInput }) {
  const router = useRouter()
  const [data, setData] = useState<SettingsInput>(initial)
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<ActionResult | null>(null)

  function update<K extends keyof SettingsInput>(key: K, value: SettingsInput[K]) {
    setData((d) => ({ ...d, [key]: value }))
  }

  function updateStat(index: number, patch: Partial<Stat>) {
    setData((d) => ({
      ...d,
      stats: d.stats.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setResult(null)
    const res = await saveSettingsAction(data)
    setResult(res)
    setSaving(false)
    if (res.ok) router.refresh()
  }

  const { site, hero, stats, excursionsIntro, transport, contact } = data

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {result?.error ? <Alert type="error">{result.error}</Alert> : null}
      {result?.ok ? (
        <Alert type="success">Paramètres enregistrés. Les modifications sont visibles sur le site.</Alert>
      ) : null}

      {/* Coordonnées */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Coordonnées & marque</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nom de la marque">
            <input
              value={site.brand}
              onChange={(e) => update("site", { ...site, brand: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Numéro WhatsApp" hint="Chiffres uniquement, avec indicatif pays. Ex : 212657193326">
            <input
              value={site.whatsapp}
              onChange={(e) => update("site", { ...site, whatsapp: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Téléphone affiché">
            <input
              value={site.phone}
              onChange={(e) => update("site", { ...site, phone: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              value={site.email}
              onChange={(e) => update("site", { ...site, email: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Lien Instagram">
            <input
              value={site.instagramUrl}
              onChange={(e) => update("site", { ...site, instagramUrl: e.target.value })}
              className={inputClass}
            />
          </Field>
          <Field label="Pseudo Instagram">
            <input
              value={site.instagramHandle}
              onChange={(e) => update("site", { ...site, instagramHandle: e.target.value })}
              className={inputClass}
            />
          </Field>
        </div>
        <Loc
          label="Localisation"
          value={site.location}
          onChange={(v) => update("site", { ...site, location: v })}
        />
        <SingleImage
          label="Logo du site"
          value={site.logo}
          onChange={(url) => update("site", { ...site, logo: url })}
        />
      </Card>

      {/* Hero */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Section d&apos;accueil (Hero)</h2>
        <SingleImage
          label="Image de fond de l'accueil"
          value={hero.bg}
          onChange={(url) => update("hero", { ...hero, bg: url })}
        />
        <Loc label="Badge" value={hero.badge} onChange={(v) => update("hero", { ...hero, badge: v })} />
        <Loc
          label="Titre — ligne 1"
          value={hero.titleLine1}
          onChange={(v) => update("hero", { ...hero, titleLine1: v })}
        />
        <Loc
          label="Titre — ligne 2"
          value={hero.titleLine2}
          onChange={(v) => update("hero", { ...hero, titleLine2: v })}
        />
        <Loc
          label="Sous-titre"
          value={hero.subtitle}
          onChange={(v) => update("hero", { ...hero, subtitle: v })}
          multiline
        />
        <Loc
          label="Bouton « voir excursions »"
          value={hero.ctaExcursions}
          onChange={(v) => update("hero", { ...hero, ctaExcursions: v })}
        />
        <Loc
          label="Bouton « WhatsApp »"
          value={hero.ctaWhatsapp}
          onChange={(v) => update("hero", { ...hero, ctaWhatsapp: v })}
        />
      </Card>

      {/* Stats */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Chiffres clés (barre noire)</h2>
        {stats.map((stat, index) => (
          <div key={index} className="grid gap-2 rounded-xl border border-neutral-200 p-3 sm:grid-cols-[120px_1fr_1fr_auto]">
            <input
              value={stat.value}
              placeholder="Valeur (ex : 24/7)"
              onChange={(e) => updateStat(index, { value: e.target.value })}
              className={inputClass}
            />
            <input
              value={stat.label.fr}
              placeholder="Libellé FR"
              onChange={(e) => updateStat(index, { label: { ...stat.label, fr: e.target.value } })}
              className={inputClass}
            />
            <input
              value={stat.label.en}
              placeholder="Libellé EN"
              onChange={(e) => updateStat(index, { label: { ...stat.label, en: e.target.value } })}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => update("stats", stats.filter((_, i) => i !== index))}
              className="inline-flex items-center justify-center rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
              aria-label="Supprimer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => update("stats", [...stats, { value: "", label: { fr: "", en: "" } }])}
          className={btnGhost}
        >
          <Plus className="h-4 w-4" /> Ajouter un chiffre
        </button>
      </Card>

      {/* Excursions intro */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">En-tête de la section excursions</h2>
        <Loc label="Badge" value={excursionsIntro.badge} onChange={(v) => update("excursionsIntro", { ...excursionsIntro, badge: v })} />
        <Loc label="Titre" value={excursionsIntro.title} onChange={(v) => update("excursionsIntro", { ...excursionsIntro, title: v })} />
        <Loc
          label="Sous-titre"
          value={excursionsIntro.subtitle}
          onChange={(v) => update("excursionsIntro", { ...excursionsIntro, subtitle: v })}
          multiline
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Loc label="Badge « Privé »" value={excursionsIntro.badgePrivate} onChange={(v) => update("excursionsIntro", { ...excursionsIntro, badgePrivate: v })} />
          <Loc label="Texte « À partir de »" value={excursionsIntro.fromLabel} onChange={(v) => update("excursionsIntro", { ...excursionsIntro, fromLabel: v })} />
        </div>
        <Loc label="Bouton réserver" value={excursionsIntro.bookLabel} onChange={(v) => update("excursionsIntro", { ...excursionsIntro, bookLabel: v })} />
      </Card>

      {/* Transport */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Section transport VIP</h2>
        <Loc label="Badge" value={transport.badge} onChange={(v) => update("transport", { ...transport, badge: v })} />
        <Loc label="Titre" value={transport.title} onChange={(v) => update("transport", { ...transport, title: v })} />
        <Loc
          label="Description"
          value={transport.desc}
          onChange={(v) => update("transport", { ...transport, desc: v })}
          multiline
        />
        <SingleImage
          label="Image de la section transport"
          value={transport.image}
          onChange={(url) => update("transport", { ...transport, image: url })}
        />
      </Card>

      {/* Contact */}
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">En-tête de la section contact</h2>
        <Loc label="Badge" value={contact.badge} onChange={(v) => update("contact", { ...contact, badge: v })} />
        <Loc label="Titre" value={contact.title} onChange={(v) => update("contact", { ...contact, title: v })} />
        <Loc
          label="Sous-titre"
          value={contact.subtitle}
          onChange={(v) => update("contact", { ...contact, subtitle: v })}
          multiline
        />
      </Card>

      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-4 shadow-lg backdrop-blur">
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Enregistrer les paramètres
        </button>
        <span className="text-xs text-neutral-400">
          Les modifications sont appliquées immédiatement sur le site.
        </span>
      </div>
    </form>
  )
}
