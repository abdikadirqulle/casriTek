import fs from "node:fs"
import path from "node:path"
import sharp from "sharp"

/**
 * Discovers project imagery from public/work/<slug>/ at build time.
 *
 * ONE image per project is the design target: `cover.png`. It is the only file
 * the portfolio asks for, and it is used for the home page card, the /work card
 * and the case-study hero. A project with no cover falls back to the generated
 * schematic in components/system-plate.tsx and still reads as finished.
 *
 * Extra files (hero, dashboard, screen-*, mobile-*) remain supported for the
 * rare project that has them, but nothing in the UI depends on their presence
 * and no page renders a gap when they are absent.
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
 * Genuinely additional imagery, i.e. everything that is not already being shown
 * as the hero. Returns an empty array for the normal one-cover project, so the
 * showcase section is omitted rather than padded with the same picture twice.
 */
export async function getSupportingImages(slug: string) {
  const assets = await getWorkAssets(slug)
  const hero = assets.cover ?? assets.hero ?? assets.dashboard
  return [assets.hero, assets.dashboard, ...assets.screens, ...assets.mobiles]
    .filter((img): img is WorkImage => Boolean(img))
    .filter((img) => img.src !== hero?.src)
}

/** Whether a project still needs its one cover image — used by the guide. */
export function hasCover(slug: string) {
  return Boolean(findFile(slug, "cover"))
}
