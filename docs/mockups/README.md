# Design mockups (reference only)

Exported from the approved design canvas "Car Shop Oyaji — Website Mockup".
These are **reference files, not theme code**. Use them for exact layout, spacing, colours,
font sizes, copy and section order when building the Shopify sections. docs/SPEC.md wins
wherever the two disagree (the spec includes decisions made after the mockup, e.g. the
home page H1 and the product data model).

| File | Page |
|---|---|
| Home.html | Home page |
| Builds.html | Builds list |
| Build.html | Single build with photo/video gallery |
| Shop.html | Parts collection page with filters |
| Booking.html | Booking request form |
| About.html | About / how we work |

## How to read them

They were written in a small templating format used by the design tool:

- Layout + styles are plain HTML with **inline styles**. Shared classes (`.disp`, `.ph`, etc.)
  are in the `<style>` inside `<helmet>` at the top of each file.
- `{{name}}` = a value filled in from the script at the bottom of the file.
- `<sc-for list="{{items}}" as="item">…</sc-for>` = repeat for each item (→ a Liquid `{% for %}`).
- `<sc-if value="{{cond}}">…</sc-if>` = conditional (→ Liquid `{% if %}`).
- The `<script type="text/x-dc">` block at the bottom holds sample data (e.g. product/build
  card content) and, in Build.html, the gallery's prev/next/filter behaviour.
- Grey striped boxes (`.ph` / `.phl`) are **image placeholders**; their label describes the
  intended photo. In the theme these become image settings.
- `[BRACKETED]` text is placeholder copy for Andrew to supply.
- Asset paths point at `../../assets/` (logos + old-man illustration in the theme's assets folder).

They won't render perfectly if opened directly in a browser (the templating needs the design
tool's runtime), so read the source rather than relying on a browser view.
