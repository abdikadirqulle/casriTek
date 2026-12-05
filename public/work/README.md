<!-- GENERATED FILE — do not edit by hand.
     Run `npm run work:guide` to regenerate from content/work.ts. -->

# Project images

**One image per project. That is the whole ask.**

Save it as `cover.png` in that project's folder and the site does the rest — it
becomes the home-page card, the `/work` card, the case-study hero and the social
share image. No second screenshot is needed anywhere.

Projects without a cover render a generated schematic instead and still look
finished, so there is no rush and no gap.

**Progress: 12 of 13 covers supplied.**

## How to add one

1. Take one screenshot of the project.
2. Name it exactly `cover.png` (`.jpg` and `.webp` also work).
3. Drop it in `public/work/<slug>/`.
4. Tell me, and I'll check each one renders correctly.

**Recommended:** roughly 16:10, at least 1600px wide, browser zoom at 100%.
Anything close works — the site frames it for you, so there's no need to include
the address bar or crop precisely.

## Choosing the screenshot

| Project type                 | Use                                                      |
| ---------------------------- | -------------------------------------------------------- |
| Websites                     | The home page, captured from the top                     |
| Web applications             | The dashboard or main working screen                     |
| Secure institutional systems | **The login screen** — or any other non-sensitive screen |
| Mobile products              | The best representative product screen                   |
| No usable image              | Leave it — the schematic stays                           |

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

| Project    | Save as                         | Suggested screenshot |
| ---------- | ------------------------------- | -------------------- |
| Trackly ⭐ | `public/work/trackly/cover.png` | undefined            |

⭐ = appears on the home page, so these carry the most visual weight.

## Covers already in place

- HARRDO — `public/work/harrdo/cover.png`
- Noya SPA — `public/work/noya-spa/cover.png`
- Blue Plastic Center — `public/work/blue-plastic/cover.png`
- Agan Place Hotel — `public/work/agan-hotel/cover.png`
- BBC Materials — `public/work/bbs-company/cover.png`
- Official Website — `public/work/mojca-website/cover.png`
- MaragCloud — `public/work/maragcloud/cover.png`
- FixSnap — `public/work/fixsnap/cover.png`
- Annual Planning and Activities Management System — `public/work/apams/cover.png`
- Prison Management System — `public/work/kismayo-prison/cover.png`
- Ministry Performance Report — `public/work/mojca-performance-2025/cover.png`
- Ministry Performance Report — `public/work/mojca-performance-2024/cover.png`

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

**Official Website**

- [ ] Live URL
- [ ] Year delivered
- [ ] Technology stack / CMS
- [ ] A cover image: the home page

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

**FixSnap**

- [ ] CONFIRM: the brief described FixSnap as an internal employee application, but the supplied cover is a public consumer marketplace. This entry now follows the screenshot — tell me if that is wrong.
- [ ] Year delivered
- [ ] Technology stack and platforms
- [ ] App store links, if they may be published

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
