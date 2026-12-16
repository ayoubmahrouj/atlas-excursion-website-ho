"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Plus, Save, Trash2 } from "lucide-react"
import { saveReviewsAction } from "@/lib/admin-actions"
import type { ActionResult, Localized, Review, ReviewsContent } from "@/lib/content-types"
import { Alert, Card, Field, btnDanger, btnGhost, btnPrimary, inputClass } from "@/components/admin/ui"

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

export function ReviewsForm({ initial }: { initial: ReviewsContent }) {
  const router = useRouter()
  const [data, setData] = useState<ReviewsContent>(initial)
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<ActionResult | null>(null)

  function updateItem(index: number, patch: Partial<Review>) {
    setData((d) => ({
      ...d,
      items: d.items.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setResult(null)
    const res = await saveReviewsAction(data)
    setResult(res)
    setSaving(false)
    if (res.ok) router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {result?.error ? <Alert type="error">{result.error}</Alert> : null}
      {result?.ok ? <Alert type="success">Avis enregistrés. Ils sont visibles sur le site.</Alert> : null}

      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Textes de la section avis</h2>
        <Loc label="Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <Loc label="Titre" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
        <Loc label="Sous-titre" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} />
      </Card>

      {data.items.map((item, index) => (
        <Card key={index} className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-neutral-900">Avis {index + 1}</h2>
            <button
              type="button"
              onClick={() => {
                if (confirm("Supprimer cet avis ?")) {
                  setData((d) => ({ ...d, items: d.items.filter((_, i) => i !== index) }))
                }
              }}
              className={btnDanger}
            >
              <Trash2 className="h-4 w-4" /> Supprimer
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Nom du client">
              <input
                value={item.name}
                onChange={(e) => updateItem(index, { name: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Ville / Pays">
              <input
                value={item.location}
                onChange={(e) => updateItem(index, { location: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Note (1 à 5 étoiles)">
              <select
                value={item.rating}
                onChange={(e) => updateItem(index, { rating: Number(e.target.value) })}
                className={inputClass}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {"★".repeat(n)} ({n})
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Loc label="Témoignage" value={item.text} onChange={(v) => updateItem(index, { text: v })} multiline />
        </Card>
      ))}

      <button
        type="button"
        onClick={() =>
          setData((d) => ({
            ...d,
            items: [
              ...d.items,
              { name: "", location: "", rating: 5, text: { fr: "", en: "" } },
            ],
          }))
        }
        className={btnGhost}
      >
        <Plus className="h-4 w-4" /> Ajouter un avis
      </button>

      <div>
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Enregistrer les avis
        </button>
      </div>
    </form>
  )
}
