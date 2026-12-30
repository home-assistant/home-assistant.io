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
- The hero photo (`src/assets/link/hero.webp`) and the team headshots
  (`src/assets/link/team/`) come from the artifact.
- There is no Figma file for this page yet.

## Files

- `src/pages/link/index.astro`: the page and its section styles. It
  uses the site's shared tokens, breakpoints and content container
  (`layout.container`, at the product width of 1300px), like the AUX-2
  page; the concept's own design tokens and its `.wrap` container are
  gone (December 2026). The scroll reveal is `revealAll()` from
  `src/lib/motion.ts`, with its styles in `src/styles/_reveal.scss`.
- `src/pages/link/_content.ts`: prices, the comparison, the cards,
  specs, the team and FAQ.
- `src/components/link/`: one component per component of the concept,
  with its markup and styles carried over as is: `LinkNav`,
  `LinkCompare`, `LinkSpecsGrid`, `LinkPrice`, `LinkBannerBig`,
  `LinkTeamStream`, `LinkSpecs`. None of
  them has a `.fixtures.mjs` yet, so they are not in the component
  previews.
  - `LinkTeamStream`: columns of team headshots
    (`src/assets/link/team/`) scrolling up in the media side of
    "Brought to you by Nabu Casa", with a name and role tooltip on
    hover, a pause button, and a hidden list for screen readers.
  - `LinkSpecs` is not on the page: the Specs section is off for now
    and will come back later. Its data in `_content.ts` and the
    component are kept until then.
- Shared components: `Label` (`src/components/Label.astro`) for the
  block labels, in its `default` and `secondary` variants, and `Faq`
  (`src/components/Faq.astro`) with `title="FAQ"`. They replaced the
  concept's `LinkLabel` and `LinkFaq`. The labels now have the AUX-2
  page's shape (Figtree, the dot inside even padding) in the concept's
  colors; the concept set them in Instrument Sans with the dot pulled
  into the left padding. The FAQ now has the AUX-2 page's accordion: questions slide open, all
  start closed (the concept opened the first), and the heading is
  larger. The page sets the FAQ's content width and margins to its own
  (`.link-faq`) and keeps its light band behind it.
- The voice assistant section is a plain list in the page, not a
  component.
- The page passes `stickyHeader={false}` to `Site`, so the site
  header scrolls away and `LinkNav` stays, as on the Connect pages. A
  banner at the top says the page was formerly called Home Assistant
  Cloud and links to the rename announcement.

## Differences from the concept

- Fonts are the site's Figtree and Instrument Sans (the concept used the
  variable Instrument Sans from Fontsource; the same face).
- Logos are files: Nabu Casa from `src/assets/collaboration/`, the Open
  Home Foundation inline lockup from the brand assets API (added to
  `astro.config.mjs`). The concept drew them as inline SVG pieces.
- The hero photo is optimized by Astro (`getImage`) in two sizes,
  1920px and 1280px (phones, where it sits behind a white wash). They
  are passed to the CSS as `--hero-img-lg` and `--hero-img-sm`,
  `--hero-img` switches between them by breakpoint, and both are
  preloaded in the head.
- Internal links are root-relative, not absolute.
- Sizes snap to the site's token scale, as on the AUX-2 page: content
  1300px wide with the site's gutters (the concept: 1200px with
  120/40/20px margins), section padding 80px (40px on phones, the
  concept: 96/64px), 12px radii as 16px, and the fluid section heading
  size. Layouts switch at the shared breakpoints (the desktop layout
  from 992px).

## Open

- No social sharing image yet: the page uses the site default. Pass
  one with the `image` prop on `Site`.
- The calls to action are the site's `Button` (December 2026; the
  concept's `LinkCta` is gone): `primary` for the sign-up buttons, and
  `secondary` outline with the arrow for "See features". The price
  section's Monthly and Yearly toggle is two plain buttons styled in
  `LinkPrice`, as it is a choice rather than a call to action.
