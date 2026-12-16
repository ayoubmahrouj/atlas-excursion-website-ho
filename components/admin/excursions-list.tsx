"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import {
  deleteExcursionAction,
  moveExcursionAction,
  toggleExcursionAction,
} from "@/lib/admin-actions"
import type { Excursion } from "@/lib/content-types"
import { PageHeader, btnDanger, btnGhost, btnPrimary } from "@/components/admin/ui"

export function ExcursionsList({ excursions }: { excursions: Excursion[] }) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function run(id: string, fn: () => Promise<{ ok: boolean; error?: string }>) {
    setBusyId(id)
    setError(null)
    const res = await fn()
    if (!res.ok) setError(res.error || "Une erreur est survenue")
    setBusyId(null)
    router.refresh()
  }

  return (
    <div>
      <PageHeader
        title="Excursions"
        subtitle="Ajoutez, modifiez, réordonnez ou masquez vos excursions."
        actions={
          <Link href="/admin/excursions/new" className={btnPrimary}>
            <Plus className="h-4 w-4" />
            Nouvelle excursion
          </Link>
        }
      />

      {error ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {excursions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center">
          <p className="mb-4 text-sm text-neutral-500">Aucune excursion pour le moment.</p>
          <Link href="/admin/excursions/new" className={btnPrimary}>
            <Plus className="h-4 w-4" /> Créer la première excursion
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {excursions.map((excursion, index) => {
            const busy = busyId === excursion.id
            const name = excursion.name[`fr`]
            return (
              <div
                key={excursion.id}
                className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
                  excursion.active ? "border-neutral-200" : "border-neutral-200 opacity-70"
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                    {excursion.images[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={excursion.images[0]}
                        alt={name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold text-neutral-900">{name}</h3>
                      {!excursion.active ? (
                        <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-[10px] font-bold uppercase text-neutral-600">
                          Masquée
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 truncate text-xs text-neutral-500">
                      {excursion.name.en}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                      <span className="font-semibold text-[#C9A227]">
                        {excursion.price ? `${excursion.price}€` : "Prix non défini"}
                      </span>
                      <span>{excursion.images.length} image(s)</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={busy || index === 0}
                    onClick={() => run(excursion.id, () => moveExcursionAction(excursion.id, -1))}
                    className="rounded-lg border border-neutral-200 p-2 text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
                    title="Monter"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy || index === excursions.length - 1}
                    onClick={() => run(excursion.id, () => moveExcursionAction(excursion.id, 1))}
                    className="rounded-lg border border-neutral-200 p-2 text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
                    title="Descendre"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      run(excursion.id, () => toggleExcursionAction(excursion.id, !excursion.active))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
                    title={excursion.active ? "Masquer du site" : "Afficher sur le site"}
                  >
                    {busy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : excursion.active ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                    {excursion.active ? "Visible" : "Masquée"}
                  </button>
                  <Link
                    href={`/admin/excursions/${excursion.id}`}
                    className={btnGhost}
                  >
                    <Pencil className="h-4 w-4" /> Modifier
                  </Link>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      if (confirm(`Supprimer définitivement « ${name} » ?`)) {
                        run(excursion.id, () => deleteExcursionAction(excursion.id))
                      }
                    }}
                    className={btnDanger}
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
