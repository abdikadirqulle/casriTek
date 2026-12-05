import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

/**
 * Discovers project imagery from public/work/<slug>/ at build time.
 *
 * COVER: `cover.png` (or .jpg / .webp) — home card, /work card, case-study hero.
 *
 * GALLERY: drop up to six extra shots as `1.png` … `6.png` (or .jpg / .webp).
 * They appear on the case-study page under “More from the project”.
 * `screen-01` … `screen-06` still work as aliases.
 *
 * A project with no cover falls back to the generated schematic.
 */

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".avif"]
const WORK_DIR = path.join(process.cwd(), "public", "work")

/** Simple numbered gallery slots — easiest for dropping extra screenshots. */
const GALLERY_SLOTS = ["1", "2", "3", "4", "5", "6"] as const

/** Legacy aliases still resolved if the numbered file is missing. */
const SCREEN_ALIASES = [
  "screen-01",
  "screen-02",
  "screen-03",
  "screen-04",
  "screen-05",
  "screen-06",
] as const

const MOBILE_SLOTS = ["mobile-01", "mobile-02", "mobile-03"] as const

export type WorkImage = {
  src: string
  width: number
  height: number
  /** 1–6 when this is a gallery slot. */
  slot?: number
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

async function measure(
  src: string,
  slot?: number
): Promise<WorkImage | undefined> {
  const abs = path.join(process.cwd(), "public", src.replace(/^\//, ""))
  try {
    const { width, height } = await sharp(abs).metadata()
    if (!width || !height) return undefined
    return { src, width, height, slot }
  } catch {
    return undefined
  }
}

async function resolve(slug: string, base: string, slot?: number) {
  const found = findFile(slug, base)
  return found ? measure(found, slot) : undefined
}

/** Prefer `1.png` … `6.png`, fall back to `screen-01` … `screen-06`. */
async function resolveGallery(slug: string): Promise<WorkImage[]> {
  const shots = await Promise.all(
    GALLERY_SLOTS.map(async (n, i) => {
      const slot = i + 1
      return (
        (await resolve(slug, n, slot)) ??
        (await resolve(slug, SCREEN_ALIASES[i], slot))
      )
    })
  )
  return shots.filter((x): x is WorkImage => Boolean(x))
}

export async function getWorkAssets(slug: string): Promise<WorkAssets> {
  if (!fs.existsSync(path.join(WORK_DIR, slug))) {
    return { screens: [], mobiles: [], isEmpty: true }
  }

  const [cover, hero, dashboard, logo, screens, mobiles] = await Promise.all([
    resolve(slug, "cover"),
    resolve(slug, "hero"),
    resolve(slug, "dashboard"),
    resolve(slug, "logo"),
    resolveGallery(slug),
    Promise.all(MOBILE_SLOTS.map((s) => resolve(slug, s))).then((list) =>
      list.filter((x): x is WorkImage => Boolean(x))
    ),
  ])

  return {
    cover,
    hero,
    dashboard,
    logo,
    screens,
    mobiles,
    isEmpty:
      !cover &&
      !hero &&
      !dashboard &&
      screens.length === 0 &&
      mobiles.length === 0,
  }
}

/**
 * The single primary image for a project — cards and the case-study hero all
 * use this. `hero`/`dashboard` are only consulted as a courtesy for projects
 * that happen to have them but no cover.
 */
export async function getCoverImage(slug: string) {
  const assets = await getWorkAssets(slug)
  return assets.cover ?? assets.hero ?? assets.dashboard
}

/**
 * Extra gallery shots for the case study (`1`–`6`, plus optional mobile-*).
 * Excludes the cover so the gallery is never a duplicate of the hero.
 */
export async function getSupportingImages(slug: string) {
  const assets = await getWorkAssets(slug)
  const hero = assets.cover ?? assets.hero ?? assets.dashboard
  return [...assets.screens, ...assets.mobiles]
    .filter((img): img is WorkImage => Boolean(img))
    .filter((img) => img.src !== hero?.src)
}

/** Whether a project still needs its one cover image — used by the guide. */
export function hasCover(slug: string) {
  return Boolean(findFile(slug, "cover"))
}
