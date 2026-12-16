export type Lang = "fr" | "en"

export interface Localized {
  fr: string
  en: string
}

export interface Excursion {
  id: string
  price: string
  active: boolean
  name: Localized
  desc: Localized
  images: string[]
}

export interface Stat {
  value: string
  label: Localized
}

export type PricingIcon = "plane" | "car" | "mountain"

export interface PricingService {
  name: Localized
  price: string
}

export interface PricingCategory {
  icon: PricingIcon
  title: Localized
  startPrice: string
  services: PricingService[]
}

export interface PricingContent {
  badge: Localized
  title: Localized
  subtitle: Localized
  fromLabel: Localized
  bookLabel: Localized
  categories: PricingCategory[]
}

export interface Review {
  name: string
  location: string
  rating: number
  text: Localized
}

export interface ReviewsContent {
  badge: Localized
  title: Localized
  subtitle: Localized
  items: Review[]
}

export interface SiteInfo {
  brand: string
  logo: string
  whatsapp: string
  phone: string
  email: string
  instagramUrl: string
  instagramHandle: string
  location: Localized
}

export interface HeroContent {
  bg: string
  badge: Localized
  titleLine1: Localized
  titleLine2: Localized
  subtitle: Localized
  ctaExcursions: Localized
  ctaWhatsapp: Localized
}

export interface ExcursionsIntro {
  badge: Localized
  title: Localized
  subtitle: Localized
  badgePrivate: Localized
  fromLabel: Localized
  bookLabel: Localized
}

export interface TransportContent {
  badge: Localized
  title: Localized
  desc: Localized
  image: string
}

export interface ContactContent {
  badge: Localized
  title: Localized
  subtitle: Localized
}

export interface SiteContent {
  site: SiteInfo
  hero: HeroContent
  stats: Stat[]
  excursionsIntro: ExcursionsIntro
  excursions: Excursion[]
  pricing: PricingContent
  reviews: ReviewsContent
  transport: TransportContent
  contact: ContactContent
}

export interface ExcursionInput {
  id?: string
  name: Localized
  desc: Localized
  price: string
  images: string[]
  active: boolean
}

export interface SettingsInput {
  site: SiteInfo
  hero: HeroContent
  stats: Stat[]
  excursionsIntro: ExcursionsIntro
  transport: TransportContent
  contact: ContactContent
}

export interface ActionResult {
  ok: boolean
  error?: string
  id?: string
}

export type LoginState = { error?: string }

export function emptyLocalized(): Localized {
  return { fr: "", en: "" }
}
