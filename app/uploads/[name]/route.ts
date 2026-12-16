import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

export const runtime = "nodejs"

const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params
  if (!/^[a-zA-Z0-9._-]+$/.test(name) || name.includes("..")) {
    return NextResponse.json({ error: "Nom invalide" }, { status: 400 })
  }

  const ext = name.split(".").pop()?.toLowerCase() || ""
  const type = MIME[ext]
  if (!type) {
    return NextResponse.json({ error: "Type non supporté" }, { status: 400 })
  }

  const file = path.join(process.cwd(), "data", "uploads", name)
  try {
    const data = await fs.readFile(file)
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": type,
        "Content-Length": String(data.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch {
    return NextResponse.json({ error: "Image introuvable" }, { status: 404 })
  }
}
