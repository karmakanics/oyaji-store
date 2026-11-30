# CLAUDE.md — Car Shop Oyaji Shopify theme

This repo is the Shopify theme for Car Shop Oyaji (Sydney JDM performance workshop + parts shop).
It started as Shopify's **Horizon** theme. We are customising it to match the approved design.

Read `docs/SPEC.md` before starting any task. It holds the design system, page layouts, data model and filter rules.

**Visual reference:** `docs/mockups/` has the approved design for each page as HTML (see its README for how to read them).
Before building a page, open the matching mockup and match its layout, spacing, sizes, colours and copy.
If the mockup and SPEC disagree, SPEC wins.

## How we work

- **Branches:** `staging` is connected to an unpublished preview theme. `main` is (or will be) the live theme.
  - Do all work on `staging` (or a feature branch merged into `staging`). Never commit directly to `main`.
  - Merging `staging` → `main` is a release. Tag releases (`v1.0`, `v1.1` …) so we can roll back.
- **Preview:** `shopify theme dev --store <store>.myshopify.com` for live local preview with hot reload.
- **Check before commit:** run `shopify theme check` and fix errors.
- **One page/feature per commit**, with a clear message (e.g. `home: hero + services sections`).
- The Shopify GitHub integration also commits edits made in the Shopify admin (theme editor). Always `git pull` before starting.

## Rules for the code

- **Don't rewrite Horizon core files unless needed.** Build our UI as new sections/blocks prefixed `oyaji-` (e.g. `sections/oyaji-hero.liquid`). This keeps Horizon updates mergeable.
- **Everything editable in the theme editor.** Copy, images, links and toggles are section/block settings, not hard-coded. Placeholder copy goes in setting defaults.
- **Design tokens** (colours, fonts, spacing) live in one place: `snippets/oyaji-tokens.liquid` (CSS custom properties) + `assets/oyaji.css`. Don't scatter hex values.
- **Fonts:** Barlow Condensed (italic 800) for display, Inter for body. Self-host the woff2 files in `assets/` (both are SIL OFL), using `font-display: swap`. No Google Fonts requests at runtime.
- **Accessibility:** real `<a>`/`<button>`/`<label>`, visible focus states, 44px minimum touch targets, text contrast ≥ 4.5:1 (see colour rules in SPEC).
- **SEO:** exactly one `<h1>` per page; sections use `<h2>`, cards use `<h3>`. The big display slogans are styled text, not headings, unless the spec says so.
- **Performance:** lazy-load images below the fold, use Shopify `image_url` with widths + `srcset`. YouTube embeds load only on click (thumbnail + play button "facade").
- **Mobile first:** every section must work at 375px wide. No horizontal scroll except intentional strips (e.g. build thumbnails).
- Data comes from metafields/metaobjects defined in SPEC § Data model. Use the exact namespaces/keys listed there.

## Who's who

- Andrew: product owner, non-engineer, reviews in the preview theme. Explain changes in plain language.
- Design reference: `docs/mockups/` (exported from the approved canvas "Car Shop Oyaji — Website Mockup"). If Andrew changes the design on the canvas, he'll re-export these files.
