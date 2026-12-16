import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { getSession } from "@/lib/auth"
import { LoginForm } from "@/components/admin/login-form"

export const metadata: Metadata = {
  title: "Connexion | Administration",
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage() {
  const session = await getSession()
  if (session) redirect("/admin")

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A227] text-xl font-bold text-white">
            A
          </div>
          <h1 className="font-display text-2xl font-bold text-neutral-900">Espace Administration</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Atlas Excursion Tours — gérez le contenu de votre site
          </p>
        </div>

        <LoginForm />

        <p className="mt-6 text-center text-xs text-neutral-400">
          Accès réservé à l&apos;administrateur du site.
        </p>
      </div>
    </div>
  )
}
