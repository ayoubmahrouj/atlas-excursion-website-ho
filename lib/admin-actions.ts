"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getContent, saveContent } from "./content"
import { clearSessionCookie, getSession, setSessionCookie, verifyCredentials } from "./auth"
import type {
  ActionResult,
  Excursion,
  ExcursionInput,
  Localized,
  PricingContent,
  ReviewsContent,
  SettingsInput,
  LoginState,
} from "./content-types"

async function ensureAuth(): Promise<void> {
  const session = await getSession()
  if (!session) throw new Error("Non autorisé")
}

function refresh() {
  revalidatePath("/")
  revalidatePath("/admin", "layout")
}

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
}

function cleanLoc(value: Localized | undefined): Localized {
  const fr = (value?.fr || "").trim()
  const en = (value?.en || "").trim()
  return { fr, en }
}

function uniqueId(base: string, existing: Excursion[], ignoreId?: string): string {
  const cleanBase = slugify(base) || `excursion-${Date.now()}`
  const taken = new Set(existing.filter((e) => e.id !== ignoreId).map((e) => e.id))
  if (!taken.has(cleanBase)) return cleanBase
  let i = 2
  while (taken.has(`${cleanBase}-${i}`)) i++
  return `${cleanBase}-${i}`
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") || "")
  const password = String(formData.get("password") || "")
  if (!verifyCredentials(email, password)) {
    return { error: "Email ou mot de passe incorrect." }
  }
  await setSessionCookie(email)
  redirect("/admin")
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie()
  redirect("/admin/login")
}

export async function saveExcursionAction(input: ExcursionInput): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    const name = cleanLoc(input.name)
    if (!name.fr && !name.en) {
      return { ok: false, error: "Le nom de l'excursion est obligatoire (FR ou EN)." }
    }
    if (!name.fr) name.fr = name.en
    if (!name.en) name.en = name.fr

    const images = (input.images || []).map((i) => i.trim()).filter(Boolean)
    const desc = cleanLoc(input.desc)
    const price = String(input.price ?? "").trim()

    if (input.id) {
      const index = content.excursions.findIndex((e) => e.id === input.id)
      if (index === -1) return { ok: false, error: "Excursion introuvable." }
      content.excursions[index] = {
        ...content.excursions[index],
        name,
        desc,
        price,
        images,
        active: Boolean(input.active),
      }
      await saveContent(content)
      refresh()
      return { ok: true, id: input.id }
    }

    const id = uniqueId(name.en || name.fr, content.excursions)
    content.excursions.push({ id, name, desc, price, images, active: Boolean(input.active) })
    await saveContent(content)
    refresh()
    return { ok: true, id }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function deleteExcursionAction(id: string): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    const before = content.excursions.length
    content.excursions = content.excursions.filter((e) => e.id !== id)
    if (content.excursions.length === before) return { ok: false, error: "Excursion introuvable." }
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function toggleExcursionAction(id: string, active: boolean): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    const item = content.excursions.find((e) => e.id === id)
    if (!item) return { ok: false, error: "Excursion introuvable." }
    item.active = active
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function moveExcursionAction(id: string, direction: -1 | 1): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    const index = content.excursions.findIndex((e) => e.id === id)
    const target = index + direction
    if (index === -1 || target < 0 || target >= content.excursions.length) {
      return { ok: true }
    }
    const list = content.excursions
    ;[list[index], list[target]] = [list[target], list[index]]
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function savePricingAction(pricing: PricingContent): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    content.pricing = {
      badge: cleanLoc(pricing.badge),
      title: cleanLoc(pricing.title),
      subtitle: cleanLoc(pricing.subtitle),
      fromLabel: cleanLoc(pricing.fromLabel),
      bookLabel: cleanLoc(pricing.bookLabel),
      categories: (pricing.categories || []).map((cat) => ({
        icon: cat.icon === "plane" || cat.icon === "mountain" ? cat.icon : "car",
        title: cleanLoc(cat.title),
        startPrice: String(cat.startPrice ?? "").trim(),
        services: (cat.services || []).map((svc) => ({
          name: cleanLoc(svc.name),
          price: String(svc.price ?? "").trim(),
        })),
      })),
    }
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function saveReviewsAction(reviews: ReviewsContent): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    content.reviews = {
      badge: cleanLoc(reviews.badge),
      title: cleanLoc(reviews.title),
      subtitle: cleanLoc(reviews.subtitle),
      items: (reviews.items || []).map((item) => ({
        name: (item.name || "").trim(),
        location: (item.location || "").trim(),
        rating: Math.min(5, Math.max(1, Math.round(Number(item.rating) || 5))),
        text: cleanLoc(item.text),
      })),
    }
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}

export async function saveSettingsAction(input: SettingsInput): Promise<ActionResult> {
  try {
    await ensureAuth()
    const content = await getContent()
    content.site = {
      brand: (input.site.brand || "").trim(),
      logo: (input.site.logo || "").trim(),
      whatsapp: (input.site.whatsapp || "").replace(/[^0-9]/g, ""),
      phone: (input.site.phone || "").trim(),
      email: (input.site.email || "").trim(),
      instagramUrl: (input.site.instagramUrl || "").trim(),
      instagramHandle: (input.site.instagramHandle || "").trim(),
      location: cleanLoc(input.site.location),
    }
    content.hero = {
      bg: (input.hero.bg || "").trim(),
      badge: cleanLoc(input.hero.badge),
      titleLine1: cleanLoc(input.hero.titleLine1),
      titleLine2: cleanLoc(input.hero.titleLine2),
      subtitle: cleanLoc(input.hero.subtitle),
      ctaExcursions: cleanLoc(input.hero.ctaExcursions),
      ctaWhatsapp: cleanLoc(input.hero.ctaWhatsapp),
    }
    content.stats = (input.stats || []).map((s) => ({
      value: (s.value || "").trim(),
      label: cleanLoc(s.label),
    }))
    content.excursionsIntro = {
      badge: cleanLoc(input.excursionsIntro.badge),
      title: cleanLoc(input.excursionsIntro.title),
      subtitle: cleanLoc(input.excursionsIntro.subtitle),
      badgePrivate: cleanLoc(input.excursionsIntro.badgePrivate),
      fromLabel: cleanLoc(input.excursionsIntro.fromLabel),
      bookLabel: cleanLoc(input.excursionsIntro.bookLabel),
    }
    content.transport = {
      badge: cleanLoc(input.transport.badge),
      title: cleanLoc(input.transport.title),
      desc: cleanLoc(input.transport.desc),
      image: (input.transport.image || "").trim(),
    }
    content.contact = {
      badge: cleanLoc(input.contact.badge),
      title: cleanLoc(input.contact.title),
      subtitle: cleanLoc(input.contact.subtitle),
    }
    await saveContent(content)
    refresh()
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erreur inconnue" }
  }
}
