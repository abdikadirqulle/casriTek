/**
 * Generates public/work/README.md from content/work.ts so the image guide can
 * never drift from the actual portfolio. Run: npm run work:guide
 */
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const workDir = path.join(root, "public", "work")

// Node strips the TypeScript types natively, so the real module is imported.
const { work: projects, groupLabels } = await import(
  pathToFileURL(path.join(root, "content", "work.ts")).href
)

const EXT = [".png", ".jpg", ".jpeg", ".webp", ".avif"]
const has = (slug, base) =>
  EXT.some((ext) => fs.existsSync(path.join(workDir, slug, base + ext)))

/** What the one cover should show, by project type. */
const COVER_HINT = {
  "institutional-systems": "the main dashboard or primary working screen",
  "digital-products": "the dashboard or the main working screen",
  websites: "the home page, captured from the top",
  "client-work": "whichever screen best represents the delivered work",
}

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))

const done = projects.filter((p) => has(p.slug, "cover"))
const todo = projects.filter((p) => !has(p.slug, "cover"))

let md = `<!-- GENERATED FILE — do not edit by hand.
     Run \`npm run work:guide\` to regenerate from content/work.ts. -->

# Project images

## Cover (required for a photo hero)

Save \`cover.png\` in that project's folder — it becomes the home-page card, the
\`/work\` card, the case-study hero and the social share image.

Projects without a cover render a generated schematic instead and still look
finished.

**Progress: ${done.length} of ${projects.length} covers supplied.**

### How to add a cover

1. Take one screenshot of the project.
2. Name it exactly \`cover.png\` (\`.jpg\` and \`.webp\` also work).
3. Drop it in \`public/work/<slug>/\`.

**Recommended:** roughly 16:10, at least 1600px wide, browser zoom at 100%.

## Gallery (optional — up to 6 extra shots)

On the case-study page you can show more images. Drop files named:

\`\`\`
public/work/<slug>/1.png
public/work/<slug>/2.png
public/work/<slug>/3.png
public/work/<slug>/4.png
public/work/<slug>/5.png
public/work/<slug>/6.png
\`\`\`

\`.jpg\` / \`.webp\` also work. Only add the numbers you have — empty slots are
skipped. They appear under “More from the project” when you open the work page.

## Choosing the screenshot

| Project type | Use |
|---|---|
| Websites | The home page, captured from the top |
| Web applications | The dashboard or main working screen |
| Secure institutional systems | **The login screen** — or any other non-sensitive screen |
| Mobile products | The best representative product screen |
| No usable image | Leave it — the schematic stays |

### Secure systems

For internal institutional systems a login screen is the right choice, not a
compromise. Never capture real records, personal data, live internal dashboards,
or anything showing credentials.

Those projects are marked \`internalSystem\` in \`content/work.ts\`, and their case
study states plainly:

> **Internal system.** Interface details are not publicly displayed.

That reads as a security position, which is what it is.

---

## Covers still to add

`

if (todo.length === 0) {
  md += `All ${projects.length} projects have a cover. Nothing outstanding.\n\n`
} else {
  md += `| Project | Save as | Suggested screenshot |\n|---|---|---|\n`
  for (const p of todo) {
    const star = p.featured ? " ⭐" : ""
    const hint = p.internalSystem
      ? "**the login screen** — no internal screens needed"
      : COVER_HINT[p.group]
    md += `| ${p.title}${star} | \`public/work/${p.slug}/cover.png\` | ${hint} |\n`
  }
  md += `\n⭐ = appears on the home page, so these carry the most visual weight.\n\n`
}

if (done.length) {
  md += `## Covers already in place\n\n`
  for (const p of done) {
    md += `- ${p.title} — \`public/work/${p.slug}/cover.png\`\n`
  }
  md += `\n`
}

md += `---

## Facts still outstanding

Nothing on the site states a statistic, outcome, date, technology, client name,
testimonial or URL that was not supplied — where a fact is unknown the section is
left out rather than filled. These are the gaps; none of them block anything.

`

for (const [group, meta] of Object.entries(groupLabels)) {
  const inGroup = projects.filter((p) => p.group === group && p.needs?.length)
  if (!inGroup.length) continue
  md += `### ${meta.title}\n\n`
  for (const p of inGroup) {
    md += `**${p.title}**\n\n`
    for (const n of p.needs) md += `- [ ] ${n}\n`
    md += `\n`
  }
}

md += `---

## Optional extras

Not required, and no page depends on them. If a project happens to have more
imagery, these filenames are recognised and appear in a "More from the system"
section beneath the hero:

\`dashboard\`, \`screen-01\` … \`screen-06\`, \`mobile-01\` … \`mobile-03\`, plus \`hero\`
if you want the case-study hero to differ from the card image.

The cover is never repeated to pad that section — with one image per project it
simply does not render.
`

fs.writeFileSync(path.join(workDir, "README.md"), md)
console.log(
  `Wrote public/work/README.md — ${done.length}/${projects.length} covers, ${todo.length} outstanding`
)
