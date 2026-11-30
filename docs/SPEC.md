# Car Shop Oyaji — Theme build spec

Source of truth for the Shopify theme. Mirrors the approved mockup (Home, Builds, Build, Shop, Booking, About).
`[BRACKETS]` = content Andrew still has to supply.

---

## 1. Brand & design system

### Colours
| Token | Hex | Use |
|---|---|---|
| `--c-black` | `#000000` | Main dark background, header, footer |
| `--c-ink` | `#111111` | Body text on light sections |
| `--c-pink` | `#DB1A5B` | Brand pink. **Fills only** (buttons, badges, large display text ≥ 24px). Fails contrast as small text on black. |
| `--c-pink-on-dark` | `#FF4F8B` | Small pink text/labels on black (passes 4.5:1) |
| `--c-pink-on-light` | `#B0124A` | Small pink text/labels on light backgrounds |
| `--c-paper` | `#F2F0EB` | Light section background (warm off-white) |
| `--c-stone` | `#E6E3DC` | Alternate light section background |
| `--c-line-dark` | `#262626` | Borders/dividers on black |
| `--c-line-light` | `#D6D2C9` | Borders/dividers on light |
| `--c-muted-dark` | `#A3A3A3` | Secondary text on black |
| `--c-muted-light` | `#4A4741` | Secondary text on light |

Rules: alternate dark and light sections so the page never has huge runs of black. **Pink is an accent**: buttons, small labels, badges. Never a full section background.

### Type
- **Display:** Barlow Condensed, italic, weight 800, UPPERCASE, line-height 0.9, letter-spacing −0.01em.
  - Sizes (desktop → mobile): page title 104–120px → 56px; section title 88px → 48px; card title 34–40px → 28px. Use `clamp()`.
- **Body:** Inter 400/500/600/700. Body 16–19px, line-height 1.6–1.7.
- **Eyebrow labels:** Inter 600, 13px, letter-spacing 0.16em, uppercase, pink (`--c-pink-on-dark` / `--c-pink-on-light`).

### Layout
- Content max-width 1280px, side padding 24px.
- Section vertical padding 120px desktop / 72px mobile.
- Square corners everywhere (radius 0). Hairline borders, no drop shadows (except the example quote card).
- Buttons: min-height 52–56px (44px in header), padding 0 28–32px, Inter 700.
  - Primary: pink fill, white text.
  - Secondary on dark: 1px white border. Secondary on light: 1px black border.
- Image placeholders/frames: dark `#1A1A1A` on dark sections, `#D9D6CF` on light.

### Brand assets
- `logo-horizontal.png`: header + small footer use (transparent, white + pink).
- `logo-primary.png`: large footer logo (with flames).
- `oyaji-white.png` / `oyaji-black.png`: the old man illustration. **Easter egg only:** small, 35% opacity in the footer, full opacity on hover, tooltip "親父 — Senior is watching". Also used as the **favicon**. Do not use him large anywhere.

---

## 2. Global elements

### Header (black)
Logo (left) · nav: Services, Builds, Shop parts, About, Contact · right: WhatsApp button (outline) + "Book your car in" (pink).
Mobile: logo + menu button + Book button; nav in a drawer.

### Footer (black)
Primary logo · link columns (Workshop / Shop / Follow) · bottom bar: "© Car Shop Oyaji · Sydney" + old-man easter egg.

### WhatsApp
- Theme setting `whatsapp_number` (international format, digits only, e.g. `614XXXXXXXX`).
- All WhatsApp links: `https://wa.me/{{ settings.whatsapp_number }}?text=<url-encoded prefill>`.
  - Header/general: "Hi Oyaji, "
  - Product page: "Hi Oyaji, question about {{ product.title }}: "
  - Build page: "Hi Oyaji, I'd like something similar to the {{ build.title }} build"

---

## 3. Pages

### Home (`templates/index.json`)
1. **Hero:** full-bleed workshop photo, dark gradient at the bottom for legibility. Eyebrow "Japanese performance workshop · Sydney". `<h1>`: "Japanese performance workshop in Sydney" (styled as the eyebrow/subtitle); big display slogan "JDM, done properly." as non-heading text. Body line + buttons: Request a booking (pink), See our builds (white).
2. **Services** (paper bg): `<h2>` "What we do", 6 cards (blocks): photo, `<h3>` title, text, price/CTA line. Links to booking.
3. **Recent builds** (black): latest 3 `build` metaobjects (featured first). Card: photo, count badge ("17 photos · 3 videos"), Major/Minor tag, work type, title, summary. "All builds →".
4. **Shop teaser** (stone bg): `<h2>` "Off our shelves", 4 products from a chosen collection, "Shop all parts" button.
5. **Booking band** (black): short booking form (car, mobile, what it needs) + WhatsApp link.
6. **Contact** (paper bg): big WhatsApp card, address, hours, phone, email, map embed.

### Builds list (metaobject `build` list via page `/pages/builds`)
- Paper bg. `<h1>` "Builds". Filters: All / Major builds / Minor work; make links.
- Featured build (large card, black) + grid of build cards (3 cols → 1). "Load more".

### Single build (metaobject web page, `templates/metaobject/build.json`)
- URL: `/pages/builds/<handle>` (set the metaobject URL handle to `builds`).
- **Two-column grid** (7fr / 5fr). The gallery column is `position: sticky; top: 24px` **only ≥ 960px**. Below 960px: single column, gallery static (not sticky). This was a real overlap bug in the mockup; don't reintroduce it.
- **Gallery:** main viewer (3:2) with prev/next buttons, counter, caption bar. Filter chips All / Photos / Videos + count label. Horizontally scrolling thumbnail strip (96×72). Videos are YouTube: thumbnail `https://i.ytimg.com/vi/<id>/hqdefault.jpg` + pink play button; swap to `youtube-nocookie.com` iframe on click.
- **Write-up:** tags (Major/Minor + work types), `<h1>` car name, date/duration line, spec list (chassis, engine, used for, owner), "The job" (rich text), "Work done" list, "Parts used" (linked products), CTA card (Request a booking / WhatsApp), small "Checked by the old man" sign-off.
- Bottom: previous / next build.

### Shop / collections (`templates/collection.json`)
- Header + search bar. Left sidebar filters (Search & Discovery), product grid (auto-fill, min 260px).
- **"Your car" selector:** make → model. Selecting a car applies the make/model filters.
- **Universal parts behaviour** (see § 5).
- Product card: image, condition badge (NEW = pink, USED = black/white), fitment line, title, price, stock note ("1 only" when inventory = 1), "Universal fit" label when applicable.
- Paper-bg trust strip: Packed by the workshop / Tracked shipping / Used, but checked / Want it fitted?

### Product page
- Gallery, title, price, condition, fitment ("Fits: Nissan 180SX (RPS13)" or "Universal fit" + fitment notes), wheel specs table for wheels, add to cart, "Not sure it fits? Ask on WhatsApp" prefilled link, shipping note.

### Booking (`/pages/book`, `templates/page.booking.json`)
- Shopify contact form (`{% form 'contact' %}`) with fields: Make, Model, Year, Engine & mods, Services (checkbox pills: Servicing, Suspension/coilovers, Engine work, Track/race prep, Build enquiry, Something else), Tell us more, Preferred drop-off date, Flexibility, Name, Mobile, Email, Best way to reach you (WhatsApp/Phone/Email).
- Field names `contact[Make]` etc. so they show in the notification email. Subject tag "Booking request".
- Right column: "What happens next" (3 steps) + WhatsApp card + address/hours. Photo upload is a later phase (contact form can't take files; use WhatsApp for photos at launch).

### About (`/pages/about`, `templates/page.about.json`)
1. **Story** (black): eyebrow "About us · 親父", `<h1>` "Old-school, from Japan to Sydney", three story paragraphs (Oyaji meaning + Senior; Oyaji Global founded 2024 by Maurice Abrahams & Andrew Purchas, Japan sourcing, ≥1×40ft container/month; Oyaji Motorsports, a decade in the workshop). **6-photo mosaic** (4-col grid, 240px rows: 1 tile 2×2, then 2-wide, 1, 1, 2-wide, 2-wide). Stats row: 10+ years · 1+ containers/month · 2024 founded · All makes.
2. **How we work** (paper): `<h2>` "From quote to keys", 4 numbered cards: An indicative quote · We firm it up in person · We get stuck in · Everyone stays in the loop. CTA row: Get a quote / WhatsApp us.
- Copy is final unless Andrew edits it. Don't mention other workshops, "fast", or "pick two".

---

## 4. Data model

All custom product fields use namespace `oyaji`. Activate **storefront access** on every definition (required for filters).

### Metaobject: `vehicle` (the shared car list)
| Key | Type | Example |
|---|---|---|
| `make` | single line text | Nissan |
| `model` | single line text | 180SX |
| `chassis_code` | single line text | RPS13 |
| `year_from` / `year_to` | integer | 1989 / 1998 |
Display name: `{make} {model} ({chassis_code})`.

### Metaobject: `build` (web pages ON, URL handle `builds`)
| Key | Type |
|---|---|
| `title` | single line text (e.g. "Nissan 180SX") |
| `vehicle` | metaobject reference → vehicle |
| `scope` | single line text, choices: Major, Minor |
| `work_types` | list of single line text (Suspension, Engine, Service, …) |
| `summary` | single line text (card one-liner) |
| `body` | rich text ("The job") |
| `work_done` | list of single line text |
| `specs_engine`, `specs_used_for`, `specs_owner` | single line text |
| `photos` | list of file (image) |
| `photo_captions` | list of single line text (same order as photos; optional) |
| `youtube_urls` | list of URL |
| `parts_used` | list of product reference |
| `completed_on` | date |
| `days_in_workshop` | integer |
| `featured` | true/false |

### Product metafields (`oyaji.*`)
| Key | Type | Applies to | Filter? |
|---|---|---|---|
| `condition` | single line text, choices New / Used | all | ✅ |
| `part_number` | single line text | all | — |
| `make` | list of single line text (choices from vehicle makes + nothing for universal) | parts | ✅ Make |
| `fits` | list of metaobject reference → vehicle | parts | ✅ Model/chassis |
| `universal_fit` | true/false | parts | ✅ "Universal fit" |
| `area` | single line text, choices: Engine, Suspension, Brakes, Drivetrain, Exterior, Interior, Electrical, Cooling | parts | ✅ Area of car |
| `fitment_notes` | multi-line text | parts | — |
| `thread_size` | single line text (e.g. M10x1.25) | shifters/knobs | ✅ (later, if worth it) |
| `wheel_pcd` | single line text, choices (4x100, 4x114.3, 5x100, 5x114.3 …) | wheels | ✅ Bolt pattern |
| `wheel_diameter` | decimal (in) | wheels | ✅ |
| `wheel_width` | decimal (J) | wheels | ✅ |
| `wheel_offset` | integer (mm) | wheels | ✅ |
| `wheel_centre_bore` | decimal (mm) | wheels | — |
| `sold_as` | single line text, choices Set of 4 / Pair / Single | wheels | ✅ |

Product **type** (Shopify field): `Wheels`, `Performance parts`, (later: `Tyres`, `Merch`). Filters only show where products in the collection have values, so wheel filters appear on Wheels and parts filters on Parts automatically.

Keep **make** and **fits** separate: a filter shows at most 100 values, so a single combined chassis list will outgrow it.

### Product title convention
`{Make} {Model} ({Chassis}) {Part} — {detail/condition}` → "Nissan 180SX (RPS13) AC compressor — used".
Universal: `Universal {part} — {key spec}` → "Universal gear knob — M10x1.25".
Add alternative names as tags (e.g. `aircon`, `a/c`).

---

## 5. Universal parts behaviour

- Universal parts: `universal_fit = true`, `make`/`fits` left empty.
- When a customer has a car selected (make/model filter active) on a collection page, render **two groups**:
  1. "Parts for your {model}": the normal filtered results (universal parts are naturally excluded because they have no make).
  2. "Universal parts": a second request for the same collection with `filter.p.m.oyaji.universal_fit=1` (Section Rendering API), shown below with the "Universal fit" label.
- Toggle **"Show universal parts"** (default on) hides/shows group 2. Persist the choice in the URL param `universal=0|1`.
- With no car selected, show one normal grid (universal parts mixed in, labelled).
- Search results page: within each page of results, list non-universal products before universal ones. (A search app can add cross-page ranking later if needed.)

---

## 6. SEO

- One `<h1>` per page (as specified above). Logical h2/h3 below it.
- Every page/product/collection/build has an SEO title + meta description. Builds: "{Car} {work types} | Car Shop Oyaji Sydney".
- Structured data: `AutoRepair` LocalBusiness (name, address, hours, phone, geo) on Home/About/Contact; Product schema on products (Horizon handles this); `VideoObject` for build videos.
- YouTube video descriptions link back to the build page.
- Handles short and keyword-led: `/pages/builds/180sx-coilovers-timing-belt`.

---

## 7. Build order

1. Tokens, fonts, global CSS, header, footer, favicon, WhatsApp setting
2. Home sections
3. Data model set up in admin (Andrew, from § 4 checklist)
4. Collection page + filters + universal parts groups
5. Product page
6. Builds list + single build (gallery)
7. About
8. Booking + contact
9. QA at 375 / 768 / 1280 / 1440, `shopify theme check`, Lighthouse, then merge to `main` and tag `v1.0`
