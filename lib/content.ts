import { promises as fs } from "fs"
import path from "path"
import type { SiteContent } from "./content-types"

const DATA_DIR = path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "content.json")

export async function getContent(): Promise<SiteContent> {
  const raw = await fs.readFile(DATA_FILE, "utf8")
  return JSON.parse(raw) as SiteContent
}

export async function saveContent(content: SiteContent): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const tmp = `${DATA_FILE}.${Date.now()}.tmp`
  await fs.writeFile(tmp, JSON.stringify(content, null, 2), "utf8")
  await fs.rename(tmp, DATA_FILE)
}
