import crypto from "crypto"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const COOKIE_NAME = "atlas_admin"
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7 // 7 days

export function getAdminEmail(): string {
  return process.env.ADMIN_EMAIL || "admin@atlasexcursion.com"
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "atlas2026"
}

function getSecret(): string {
  return process.env.SESSION_SECRET || "atlas-excursion-change-me-in-production"
}

function sign(value: string): string {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url")
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ba.length !== bb.length) return false
  return crypto.timingSafeEqual(ba, bb)
}

export function verifyCredentials(email: string, password: string): boolean {
  const okEmail = safeEqual(email.trim().toLowerCase(), getAdminEmail().trim().toLowerCase())
  const okPass = safeEqual(password, getAdminPassword())
  return okEmail && okPass
}

export function createSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: email, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS })
  ).toString("base64url")
  return `${payload}.${sign(payload)}`
}

export function readSessionToken(token: string | undefined): { sub: string; exp: number } | null {
  if (!token) return null
  const [payload, sig] = token.split(".")
  if (!payload || !sig) return null
  if (!safeEqual(sig, sign(payload))) return null
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"))
    if (typeof data.exp !== "number" || data.exp * 1000 < Date.now()) return null
    return data
  } catch {
    return null
  }
}

export async function getSession(): Promise<{ sub: string } | null> {
  const store = await cookies()
  const data = readSessionToken(store.get(COOKIE_NAME)?.value)
  return data ? { sub: data.sub } : null
}

export async function setSessionCookie(email: string): Promise<void> {
  const store = await cookies()
  store.set(COOKIE_NAME, createSessionToken(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE === "true",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  })
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 })
}

export async function requireSession(): Promise<{ sub: string }> {
  const session = await getSession()
  if (!session) redirect("/admin/login")
  return session
}
