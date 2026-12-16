import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { promises as fs } from "fs"
import path from "path"
import { getSession } from "@/lib/auth"

export const runtime = "nodejs"

const MAX_FILE_SIZE = 15 * 1024 * 1024 // 15 MB

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
  }

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 })
  }

  const files = form.getAll("files").filter((f): f is File => f instanceof File)
  if (files.length === 0) {
    return NextResponse.json({ error: "Aucun fichier" }, { status: 400 })
  }

  const urls: string[] = []
  const dir = path.join(process.cwd(), "data", "uploads")
  await fs.mkdir(dir, { recursive: true })

  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: `Fichier non image : ${file.name}` }, { status: 400 })
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: `Fichier trop volumineux : ${file.name}` }, { status: 413 })
    }
    const rawExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "")
    const ext = rawExt === "jpeg" ? "jpg" : rawExt || "jpg"
    const name = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.writeFile(path.join(dir, name), buffer)
    urls.push(`/uploads/${name}`)
  }

  return NextResponse.json({ urls })
}
