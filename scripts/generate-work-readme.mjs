/**
 * Generates public/work/README.md from content/work.ts so the upload guide can
 * never drift from the actual portfolio. Run: npm run work:guide
 */
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const workDir = path.join(root, "public", "work")

// Node strips the TypeScript types natively, so the real module is imported —
// the guide can never drift from the actual content model.
const { work: projects, groupLabels } = await import(
  pathToFileURL(path.join(root, "content", "work.ts")).href
)

const EXT = [".png", ".jpg", ".jpeg", ".webp", ".avif"]
const has = (slug, base) =>
  EXT.some((ext) => fs.existsSync(path.join(workDir, slug, base + ext)))

const SHOTS = [
  {
    file: "cover.png",
    what: "The single most representative screen. Used as the card image on /work and (for featured projects) on the home page.",
    ratio: "16:10 — 1600×1000 recommended",
    where: "Home page card + /work card + social share image",
  },
  {
    file: "hero.png",
    what: "The lead screen at the top of the case-study page. Can be the same shot as cover.png if you only have one.",
    ratio: "16:9 — 1920×1080 recommended",
    where: "Top of /work/<slug>",
  },
  {
    file: "dashboard.png",
    what: "The main dashboard or primary working interface.",
    ratio: "16:10 or 16:9 — at least 1600px wide",
    where: "Case-study gallery (or the lead image if there is no hero.png)",
    groups: ["institutional-systems", "digital-products"],
  },
  {
    file: "screen-01.png",
    what: "A core workflow screen — the thing users do most often.",
    ratio: "at least 1600px wide",
    where: "Case-study gallery",
  },
  {
    file: "screen-02.png",
    what: "A list, register or search view.",
    ratio: "at least 1600px wide",
    where: "Case-study gallery",
  },
  {
    file: "screen-03.png",
    what: "A report, export or detail view.",
    ratio: "at least 1600px wide",
    where: "Case-study gallery",
    groups: ["institutional-systems", "digital-products"],
  },
  {
    file: "mobile-01.png",
    what: "Mobile view, where the product has one.",
    ratio: "9:19.5 — 1170×2532 recommended",
    where: "Case-study gallery",
    groups: ["digital-products"],
  },
  {
    file: "logo.png",
    what: "Product or client logo, only where you have the right to publish it.",
    ratio: "transparent PNG, at least 400px wide",
    where: "Not yet rendered — reserved",
  },
]

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))

let md = `<!-- GENERATED FILE — do not edit by hand.
     Run \`npm run work:guide\` to regenerate from content/work.ts. -->

# Project screenshot upload guide

Drop correctly named image files into the folders below and the site picks them
up automatically — no code change needed. Nothing is required: any project with
no images renders a clean schematic plate instead of a screenshot, and any
missing section is omitted rather than left blank.

## How it works

1. Take the screenshot.
2. Rename it **exactly** as listed (lowercase, with the hyphen, \`.png\` or \`.jpg\`).
3. Put it in that project's folder under \`public/work/<slug>/\`.
4. Tell me to integrate — I'll verify each one renders correctly.

## Filenames the site looks for

| Filename | What it should show | Recommended size | Where it appears |
|---|---|---|---|
`

for (const s of SHOTS) {
  md += `| \`${s.file}\` | ${s.what} | ${s.ratio} | ${s.where} |\n`
}

md += `
Also accepted: \`screen-04\`, \`screen-05\`, \`screen-06\`, \`mobile-02\`, \`mobile-03\`.
Any of \`.png\`, \`.jpg\`, \`.webp\` or \`.avif\` works — \`.png\` is best for UI screenshots.

## Before you screenshot

- **Redact real data.** Use a demo or seed dataset wherever a screen shows real
  names, case numbers, inmate records or client details.
- Capture at a **desktop width of 1600px or wider**, browser zoom at 100%.
- Full-window captures are fine — the site draws its own browser chrome around
  them, so you do not need to include the address bar.

## Priority order

These are the projects doing the most work on the site. Screenshots for these
change the most:

${featured.map((p, i) => `${i + 1}. **${p.title}** — \`public/work/${p.slug}/\` — appears on the home page`).join("\n")}

---

# Per-project checklist

`

for (const [group, meta] of Object.entries(groupLabels)) {
  const label = meta.title
  const inGroup = projects.filter((p) => p.group === group)
  if (!inGroup.length) continue
  md += `## ${label}\n\n`

  for (const p of inGroup) {
    const relevant = SHOTS.filter(
      (s) => s.file !== "logo.png" && (!s.groups || s.groups.includes(p.group))
    )
    const done = relevant.filter((s) => has(p.slug, s.file.replace(/\.png$/, "")))
    const missing = relevant.filter(
      (s) => !has(p.slug, s.file.replace(/\.png$/, ""))
    )

    md += `### ${p.title}\n\n`
    md += `**Folder:** \`public/work/${p.slug}/\`${p.featured ? "  ·  **shown on the home page**" : ""}\n\n`

    if (p.screensWithheld) {
      md += `> Screens for this system are currently marked as **not published** —\n`
      md += `> the case study shows a "walkthrough available on request" note instead\n`
      md += `> of a gallery. If redacted screenshots may be published, add them here\n`
      md += `> and tell me to remove that flag.\n\n`
    }

    if (done.length) {
      md += `Already supplied: ${done.map((s) => `\`${s.file}\``).join(", ")}\n\n`
    }

    md += `Still needed:\n\n`
    for (const s of missing) {
      md += `- [ ] \`${s.file}\` — ${s.what}\n`
    }
    md += `\n`

    if (p.needs?.length) {
      md += `**Facts I still need from you** (these are left out of the site entirely until you confirm them — nothing is guessed):\n\n`
      for (const n of p.needs) md += `- [ ] ${n}\n`
      md += `\n`
    }
    md += `\n`
  }
}

md += `---

## What is deliberately absent

Nothing on this site states a statistic, outcome, date, technology, client name,
testimonial or URL that was not supplied. Where a fact is unknown the section is
omitted rather than filled — that is why some entries above are short. Fill in
the checkboxes and those sections appear.
`

fs.writeFileSync(path.join(workDir, "README.md"), md)
console.log(`Wrote public/work/README.md (${projects.length} projects)`)
