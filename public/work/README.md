<!-- GENERATED FILE — do not edit by hand.
     Run `npm run work:guide` to regenerate from content/work.ts. -->

# Project images

## Cover (required for a photo hero)

Save `cover.png` in that project's folder — it becomes the home-page card, the
`/work` card, the case-study hero and the social share image.

Projects without a cover render a generated schematic instead and still look
finished.

**Progress: 11 of 11 covers supplied.**

### How to add a cover

1. Take one screenshot of the project.
2. Name it exactly `cover.png` (`.jpg` and `.webp` also work).
3. Drop it in `public/work/<slug>/`.

**Recommended:** roughly 16:10, at least 1600px wide, browser zoom at 100%.

## Gallery (optional — up to 6 extra shots)

On the case-study page you can show more images. Drop files named:

```
public/work/<slug>/1.png
public/work/<slug>/2.png
public/work/<slug>/3.png
public/work/<slug>/4.png
public/work/<slug>/5.png
public/work/<slug>/6.png
```

`.jpg` / `.webp` also work. Only add the numbers you have — empty slots are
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

Those projects are marked `internalSystem` in `content/work.ts`, and their case
study states plainly:

> **Internal system.** Interface details are not publicly displayed.

That reads as a security position, which is what it is.

---

## Covers still to add

All 11 projects have a cover. Nothing outstanding.

## Covers already in place

- HARRDO — `public/work/harrdo/cover.png`
- Ministry of Justice & Constitutional Affairs — `public/work/mojca-website/cover.png`
- Noya SPA — `public/work/noya-spa/cover.png`
- Blue Plastic Center — `public/work/blue-plastic/cover.png`
- Agan Place Hotel — `public/work/agan-hotel/cover.png`
- BBC Materials — `public/work/bbs-company/cover.png`
- MaragCloud — `public/work/maragcloud/cover.png`
- Trackly — `public/work/trackly/cover.png`
- Annual Planning and Activities Management System — `public/work/apams/cover.png`
- Prison Management System — `public/work/kismayo-prison/cover.png`
- Annual Performance Report for MOJCA Jubaland — `public/work/mojca-performance-2025/cover.png`

---

## Facts still outstanding

Nothing on the site states a statistic, outcome, date, technology, client name,
testimonial or URL that was not supplied — where a fact is unknown the section is
left out rather than filled. These are the gaps; none of them block anything.

### Websites & Digital Experiences

**Noya SPA**

- [ ] Live URL, if there is one
- [ ] Year delivered

**Blue Plastic Center**

- [ ] CONFIRM: I have described this as a website plus the staff platform behind it, based on the storefront cover and its Staff sign-in. Tell me if the balance is wrong.
- [ ] Year delivered
- [ ] Technology stack

**Agan Place Hotel**

- [ ] Live URL, if there is one
- [ ] Year delivered

**BBC Materials**

- [ ] CONFIRM: the cover brands this as BBC Materials / Brothers Business Commercial, while the brief called it BBS Company. I have followed the screenshot — tell me which name to publish.
- [ ] Live URL, if there is one
- [ ] Year delivered

### Software & Digital Products

**MaragCloud**

- [ ] Year delivered
- [ ] Technology stack
- [ ] Public URL, if there is one

**Trackly**

- [ ] Year delivered
- [ ] Technology stack and platforms (iOS / Android / web)
- [ ] App store or public URL, if there is one
- [ ] A cover image: the best representative product screen

### Business & Institutional Systems

**Annual Planning and Activities Management System**

- [ ] Client / institution name, if it may be published
- [ ] Year delivered
- [ ] Technology stack
- [ ] A cover image: the annual plan view or main dashboard
- [ ] Anything verifiable about who uses it today
- [ ] Whether this should be marked an internal system like Kismayo Prison

**Prison Management System**

- [ ] Year delivered
- [ ] Technology stack
- [ ] Anything verifiable about current operational use

---

## Optional extras

Not required, and no page depends on them. If a project happens to have more
imagery, these filenames are recognised and appear in a "More from the system"
section beneath the hero:

`dashboard`, `screen-01` … `screen-06`, `mobile-01` … `mobile-03`, plus `hero`
if you want the case-study hero to differ from the card image.

The cover is never repeated to pad that section — with one image per project it
simply does not render.
