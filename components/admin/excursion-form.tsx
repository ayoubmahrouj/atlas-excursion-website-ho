"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Save, Trash2 } from "lucide-react"
import {
  deleteExcursionAction,
  saveExcursionAction,
} from "@/lib/admin-actions"
import type { ActionResult, Excursion, Localized } from "@/lib/content-types"
import { ImageManager } from "@/components/admin/image-manager"
import { Alert, Card, Field, btnDanger, btnGhost, btnPrimary, inputClass } from "@/components/admin/ui"

function LocaleField({
  label,
  value,
  onChange,
  multiline,
  placeholder,
}: {
  label: string
  value: Localized
  onChange: (value: Localized) => void
  multiline?: boolean
  placeholder?: string
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={`${label} (FR)`}>
        {multiline ? (
          <textarea
            rows={4}
            value={value.fr}
            onChange={(e) => onChange({ ...value, fr: e.target.value })}
            className={inputClass}
            placeholder={placeholder}
          />
        ) : (
          <input
            value={value.fr}
            onChange={(e) => onChange({ ...value, fr: e.target.value })}
            className={inputClass}
            placeholder={placeholder}
          />
        )}
      </Field>
      <Field label={`${label} (EN)`}>
        {multiline ? (
          <textarea
            rows={4}
            value={value.en}
            onChange={(e) => onChange({ ...value, en: e.target.value })}
            className={inputClass}
            placeholder={placeholder}
          />
        ) : (
          <input
            value={value.en}
            onChange={(e) => onChange({ ...value, en: e.target.value })}
            className={inputClass}
            placeholder={placeholder}
          />
        )}
      </Field>
    </div>
  )
}

export function ExcursionForm({ initial }: { initial?: Excursion }) {
  const router = useRouter()
  const [name, setName] = useState<Localized>(initial?.name ?? { fr: "", en: "" })
  const [desc, setDesc] = useState<Localized>(initial?.desc ?? { fr: "", en: "" })
  const [price, setPrice] = useState(initial?.price ?? "")
  const [images, setImages] = useState<string[]>(initial?.images ?? [])
  const [active, setActive] = useState(initial?.active ?? true)
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<ActionResult | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setResult(null)
    const res = await saveExcursionAction({
      id: initial?.id,
      name,
      desc,
      price,
      images,
      active,
    })
    if (!res.ok) {
      setResult(res)
      setSaving(false)
      return
    }
    router.push("/admin/excursions")
    router.refresh()
  }

  async function handleDelete() {
    if (!initial) return
    if (!confirm(`Supprimer définitivement l'excursion « ${initial.name.fr || initial.name.en} » ?`)) {
      return
    }
    setSaving(true)
    setResult(null)
    const res = await deleteExcursionAction(initial.id)
    if (!res.ok) {
      setResult(res)
      setSaving(false)
      return
    }
    router.push("/admin/excursions")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {result?.error ? <Alert type="error">{result.error}</Alert> : null}

      <Card className="space-y-5">
        <h2 className="text-lg font-bold text-neutral-900">Informations</h2>

        <LocaleField label="Nom de l'excursion" value={name} onChange={setName} placeholder="Ex : Désert d'Agafay" />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Prix à partir de (€)">
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              inputMode="decimal"
              placeholder="Ex : 130"
              className={inputClass}
            />
          </Field>
          <label className="flex items-center gap-3 self-end rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2.5">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="h-4 w-4 accent-[#C9A227]"
            />
            <span className="text-sm font-medium text-neutral-700">
              Visible sur le site
            </span>
          </label>
        </div>

        <LocaleField
          label="Description"
          value={desc}
          onChange={setDesc}
          multiline
          placeholder="Décrivez l'excursion en quelques phrases..."
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-neutral-900">Photos de l&apos;excursion</h2>
          <p className="mt-1 text-sm text-neutral-500">
            La première image est l&apos;image principale. Vous pouvez réordonner, supprimer et
            ajouter des photos.
          </p>
        </div>
        <ImageManager value={images} onChange={setImages} />
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {initial ? "Enregistrer les modifications" : "Créer l'excursion"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/excursions")}
          className={btnGhost}
          disabled={saving}
        >
          Annuler
        </button>
        {initial ? (
          <button type="button" onClick={handleDelete} disabled={saving} className={`${btnDanger} ml-auto`}>
            <Trash2 className="h-4 w-4" />
            Supprimer
          </button>
        ) : null}
      </div>
    </form>
  )
}
