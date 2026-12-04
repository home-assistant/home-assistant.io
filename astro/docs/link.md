# Home Assistant Link page (Astro): build notes

Working notes for the Home Assistant Link landing page at `/link/`.
Home Assistant Link is the new name for Home Assistant Cloud. The old
overview page (`source/link/index.markdown`, formerly `/cloud/`) is
removed, so `/link/` is this page. `/cloud` and `/cloud/` redirect here
(301, in `source/_redirects`), and the site footer links here. The
documentation sub-pages, such as `/link/alexa/`, are not affected.

## Status

- A faithful port of the Link concept artifact made with the marketing
  machine: same sections, copy, components, styles and interactions.
  Only the site's own header and footer are the website's.
- Served at `/link/`: it is in `served-routes.json` and has no Jekyll
  version.

## Sources

- Design and copy: the "Home Assistant Link" concept artifact (an Astro
  build itself). Its copy follows "Home Assistant Link new web copy
  proposal" (Google Doc, December 2026).
- The hero photo and the Voice Preview Edition photo come from the
  artifact (`src/assets/link/`).
- There is no Figma file for this page yet.

## Files

- `src/pages/link/index.astro`: the page, its section styles, and the
  concept's design tokens and base styles, scoped to `.link-page`.
- `src/pages/link/_content.ts`: prices, the comparison, the cards,
  specs and FAQ.
- `src/components/link/`: one component per component of the concept,
  with its markup and styles carried over as is: `LinkNav`, `LinkCta`,
  `LinkLabel`, `LinkCompare`, `LinkVoiceHello`, `LinkSpecsGrid`,
  `LinkPrice`, `LinkBannerBig`, `LinkSpecs`, `LinkFaq`.

## Differences from the concept

- Fonts are the site's Figtree and Instrument Sans (the concept used the
  variable Instrument Sans from Fontsource; the same face).
- Logos are files: Nabu Casa from `src/assets/collaboration/`, the Open
  Home Foundation inline lockup from the brand assets API (added to
  `astro.config.mjs`). The concept drew them as inline SVG pieces.
- The hero photo is optimized by Astro (`getImage`) and passed to the
  CSS background as `--hero-img`.
- Internal links are root-relative, not absolute.

## Open

- "Brought to you by Nabu Casa" has a placeholder for a photo of the
  people behind Link, as in the concept.
- No social sharing image yet.
- The page uses its own call-to-action, label and FAQ components, ported
  from the concept, rather than the site's `Button` and the Connect FAQ.
  They come from the same design system and could be merged later.
