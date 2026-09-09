import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

/**
 * Discovers project imagery from public/work/<slug>/ at build time.
 *
 * Filenames are fixed (see public/work/README.md) so that adding an image is a
 * drag-and-drop operation with no code change. Nothing is required: a project
 * with no folder, or an empty folder, resolves to empty and the UI omits the
 * corresponding sections rather than rendering a gap.
 */

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".avif"]
const WORK_DIR = path.join(process.cwd(), "public", "work")

/** Ordered so gallery output is stable regardless of filesystem ordering. */
const SCREEN_SLOTS = [
  "screen-01",
  "screen-02",
  "screen-03",
  "screen-04",
  "screen-05",
  "screen-06",
]
const MOBILE_SLOTS = ["mobile-01", "mobile-02", "mobile-03"]

export type WorkImage = {
  src: string
  width: number
  height: number
}

export type WorkAssets = {
  cover?: WorkImage
  hero?: WorkImage
  dashboard?: WorkImage
  screens: WorkImage[]
  mobiles: WorkImage[]
  logo?: WorkImage
  /** True when the project has no imagery at all. */
  isEmpty: boolean
}

function findFile(slug: string, base: string): string | undefined {
  for (const ext of EXTENSIONS) {
    const rel = `/work/${slug}/${base}${ext}`
    if (fs.existsSync(path.join(WORK_DIR, slug, `${base}${ext}`))) return rel
  }
  return undefined
}

async function measure(src: string): Promise<WorkImage | undefined> {
  const abs = path.join(process.cwd(), "public", src.replace(/^\//, ""))
  try {
    const { width, height } = await sharp(abs).metadata()
    if (!width || !height) return undefined
    return { src, width, height }
  } catch {
    // An unreadable or corrupt file is treated as absent rather than failing
    // the build — a bad upload should never take the site down.
    return undefined
  }
}

async function resolve(slug: string, base: string) {
  const found = findFile(slug, base)
  return found ? measure(found) : undefined
}

export async function getWorkAssets(slug: string): Promise<WorkAssets> {
  if (!fs.existsSync(path.join(WORK_DIR, slug))) {
    return { screens: [], mobiles: [], isEmpty: true }
  }

  const [cover, hero, dashboard, logo] = await Promise.all([
    resolve(slug, "cover"),
    resolve(slug, "hero"),
    resolve(slug, "dashboard"),
    resolve(slug, "logo"),
  ])

  const screens = (
    await Promise.all(SCREEN_SLOTS.map((s) => resolve(slug, s)))
  ).filter((x): x is WorkImage => Boolean(x))

  const mobiles = (
    await Promise.all(MOBILE_SLOTS.map((s) => resolve(slug, s)))
  ).filter((x): x is WorkImage => Boolean(x))

  return {
    cover,
    hero,
    dashboard,
    logo,
    screens,
    mobiles,
    isEmpty:
      !cover && !hero && !dashboard && screens.length === 0 && mobiles.length === 0,
  }
}

/** The image used for cards on /work and the home page. Falls back through hero. */
export async function getCardImage(slug: string) {
  const assets = await getWorkAssets(slug)
  return assets.cover ?? assets.hero ?? assets.dashboard
}

/** Which filenames are still missing, for the upload guide. */
export function missingSlots(slug: string) {
  return ["cover", "hero", "dashboard", "screen-01", "screen-02"].filter(
    (base) => !findFile(slug, base)
  )
}
