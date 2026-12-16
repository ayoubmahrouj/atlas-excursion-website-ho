"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Plus, Save, Trash2 } from "lucide-react"
import { savePricingAction } from "@/lib/admin-actions"
import type {
  ActionResult,
  Localized,
  PricingCategory,
  PricingContent,
  PricingIcon,
} from "@/lib/content-types"
import { Alert, Card, Field, btnDanger, btnGhost, btnPrimary, inputClass } from "@/components/admin/ui"

function Loc({
  label,
  value,
  onChange,
}: {
  label: string
  value: Localized
  onChange: (v: Localized) => void
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={`${label} (FR)`}>
        <input value={value.fr} onChange={(e) => onChange({ ...value, fr: e.target.value })} className={inputClass} />
      </Field>
      <Field label={`${label} (EN)`}>
        <input value={value.en} onChange={(e) => onChange({ ...value, en: e.target.value })} className={inputClass} />
      </Field>
    </div>
  )
}

export function PricingForm({ initial }: { initial: PricingContent }) {
  const router = useRouter()
  const [data, setData] = useState<PricingContent>(initial)
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<ActionResult | null>(null)

  function updateCategory(index: number, patch: Partial<PricingCategory>) {
    setData((d) => ({
      ...d,
      categories: d.categories.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    }))
  }

  function removeCategory(index: number) {
    if (!confirm("Supprimer cette catégorie de tarifs ?")) return
    setData((d) => ({ ...d, categories: d.categories.filter((_, i) => i !== index) }))
  }

  function addCategory() {
    setData((d) => ({
      ...d,
      categories: [
        ...d.categories,
        {
          icon: "car",
          title: { fr: "Nouvelle catégorie", en: "New category" },
          startPrice: "",
          services: [],
        },
      ],
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setResult(null)
    const res = await savePricingAction(data)
    setResult(res)
    setSaving(false)
    if (res.ok) router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {result?.error ? <Alert type="error">{result.error}</Alert> : null}
      {result?.ok ? <Alert type="success">Tarifs enregistrés. Les modifications sont visibles sur le site.</Alert> : null}

      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900">Textes de la section tarifs</h2>
        <Loc label="Badge" value={data.badge} onChange={(v) => setData({ ...data, badge: v })} />
        <Loc label="Titre" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
        <Loc label="Sous-titre" value={data.subtitle} onChange={(v) => setData({ ...data, subtitle: v })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Loc label="« À partir de »" value={data.fromLabel} onChange={(v) => setData({ ...data, fromLabel: v })} />
          <Loc label="Bouton réserver" value={data.bookLabel} onChange={(v) => setData({ ...data, bookLabel: v })} />
        </div>
      </Card>

      {data.categories.map((category, ci) => (
        <Card key={ci} className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-neutral-900">Catégorie {ci + 1}</h2>
            <button type="button" onClick={() => removeCategory(ci)} className={btnDanger}>
              <Trash2 className="h-4 w-4" /> Supprimer
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Titre (FR)">
              <input
                value={category.title.fr}
                onChange={(e) => updateCategory(ci, { title: { ...category.title, fr: e.target.value } })}
                className={inputClass}
              />
            </Field>
            <Field label="Titre (EN)">
              <input
                value={category.title.en}
                onChange={(e) => updateCategory(ci, { title: { ...category.title, en: e.target.value } })}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Prix « à partir de » (€)">
              <input
                value={category.startPrice}
                onChange={(e) => updateCategory(ci, { startPrice: e.target.value })}
                inputMode="decimal"
                className={inputClass}
              />
            </Field>
            <Field label="Icône">
              <select
                value={category.icon}
                onChange={(e) => updateCategory(ci, { icon: e.target.value as PricingIcon })}
                className={inputClass}
              >
                <option value="plane">Avion (transferts aéroport)</option>
                <option value="car">Voiture (transferts)</option>
                <option value="mountain">Montagne (excursions)</option>
              </select>
            </Field>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Services
            </div>
            {category.services.map((service, si) => (
              <div key={si} className="grid gap-2 rounded-xl border border-neutral-200 p-3 sm:grid-cols-[1fr_1fr_100px_auto]">
                <input
                  value={service.name.fr}
                  placeholder="Nom FR"
                  onChange={(e) =>
                    updateCategory(ci, {
                      services: category.services.map((s, i) =>
                        i === si ? { ...s, name: { ...s.name, fr: e.target.value } } : s
                      ),
                    })
                  }
                  className={inputClass}
                />
                <input
                  value={service.name.en}
                  placeholder="Nom EN"
                  onChange={(e) =>
                    updateCategory(ci, {
                      services: category.services.map((s, i) =>
                        i === si ? { ...s, name: { ...s.name, en: e.target.value } } : s
                      ),
                    })
                  }
                  className={inputClass}
                />
                <input
                  value={service.price}
                  placeholder="Prix €"
                  inputMode="decimal"
                  onChange={(e) =>
                    updateCategory(ci, {
                      services: category.services.map((s, i) =>
                        i === si ? { ...s, price: e.target.value } : s
                      ),
                    })
                  }
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateCategory(ci, { services: category.services.filter((_, i) => i !== si) })
                  }
                  className="inline-flex items-center justify-center rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                  aria-label="Supprimer le service"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                updateCategory(ci, {
                  services: [...category.services, { name: { fr: "", en: "" }, price: "" }],
                })
              }
              className={btnGhost}
            >
              <Plus className="h-4 w-4" /> Ajouter un service
            </button>
          </div>
        </Card>
      ))}

      <button type="button" onClick={addCategory} className={btnGhost}>
        <Plus className="h-4 w-4" /> Ajouter une catégorie
      </button>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={saving} className={btnPrimary}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Enregistrer les tarifs
        </button>
      </div>
    </form>
  )
}
