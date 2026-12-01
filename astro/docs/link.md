# Home Assistant Link page (Astro): build notes

Working notes for the Home Assistant Link landing page at `/link/`.
Home Assistant Link is the new name for Home Assistant Cloud; the
integration documentation stays at `/cloud/`.

## Status

- First pass, built from the copy doc and the concept artifact. Copy and
  structure are under review with marketing.
- Served at `/link/`: it is in `served-routes.json` and has no Jekyll
  version.

## Sources

- Copy: "Home Assistant Link new web copy proposal" (Google Doc,
  December 2026).
- Look: the "Home Assistant Link" concept artifact made with the
  marketing machine (light hero on a photo, HA Blue accents, a dark
  comparison). Its hero photo and the Voice Preview Edition photo are in
  `src/assets/link/`.
- There is no Figma file for this page yet.

## Files

- `src/pages/link/index.astro`: the page and its page-level styles.
- `src/pages/link/_content.ts`: prices, the comparison and the FAQ.
- `src/components/link/`: `LinkNav`, `LinkHero`, `LinkSectionHeader`,
  `LinkLabel`, `LinkFeature`, `LinkCompare`, `LinkPrice`,
  `LinkCollaboration`. Each is the light counterpart of a Connect
  component, where there is one.
- Shared components: `Faq` (moved up from the Connect AUX-2 page for
  this page, with an optional `title`), `CollaborationBadge` (new
  `light` variant), `Button`.

## Decisions

- Section order follows the copy doc, with one change it suggests: the
  comparison ("Link does things differently") comes right after the
  features, before "Use what you already own".
- Prices show in one currency: euros in European time zones, US dollars
  elsewhere (`LinkPrice`). Without JavaScript both show.
- Every "Try it free" button leads to Nabu Casa's sign-up page,
  `https://www.nabucasa.com/link/` (`signUp` in `_content.ts`).

## Open

- The hero's price line is in US dollars only, as in the copy doc.
- "Discover the technical details at the bottom of the page" links to
  the FAQ until the page has a specifications section ("Add specs?" in
  the copy doc).
- No social sharing image yet.
