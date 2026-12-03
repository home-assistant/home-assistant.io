---
name: document-dashboard-docs
description: Document dashboard cards, badges, card features, views, and dashboard options, or update the dashboard docs when the frontend changes.
---

Use this skill when a frontend change adds or changes something people see or configure on a dashboard: a card, badge, card feature, heading entity, view, or dashboard option. Also use it when the frontend renames a label or changes what a page shows, so the documentation still matches the UI.

Load `home-assistant-docs-writing-style` and `home-assistant-markdown-liquid-style` as well. Load `home-assistant-yaml-style` when you touch YAML.

Keep the main context small. Treat the frontend code as the source of truth for option names, defaults, labels, and behavior. Do not trust the parent pull request description over the code.

Do not invent new dashboard or card examples unless asked. Reuse or lightly improve the existing ones, as the repository instructions describe.

## Where things go

Dashboard pages live in two places:

- `source/_dashboards/<name>.markdown`: one page per card, and for views. The front matter sets the page:
  - `type: card` or `type: view` puts the page in the matching list of the sidebar.
  - `title` is the page title and `sidebar_label` is the short name in the sidebar.
  - `description` and `related` follow the existing pages.
- `source/dashboards/`: hand-written pages such as `cards.markdown`, `badges.markdown`, `features.markdown`, `views.markdown`, and `dashboards.markdown`.

Decisions:

- **New card**: add `source/_dashboards/<name>.markdown`, named after the card type with dashes (`picture-entity`). Copy the structure of a similar card page. Document options in a `{% configuration %}` block, with `required`, `description`, `type`, and `default` where one exists.
- **New card, also list it** in the category lists of `source/dashboards/cards.markdown`. That index is hand-kept and does not pick up new pages.
- **Card feature**: add a section to `source/dashboards/features.markdown`, not a new page. Sections are in alphabetical order. If the feature works on a card that is not in the list at the top of the page, add the card there and link the feature from that card's page.
- **Badge**: badges are documented on `source/dashboards/badges.markdown`. Update that page.
- **Heading card entities**: these are documented in `source/_dashboards/heading.markdown`.
- **Option changes on an existing card**: edit its `{% configuration %}` block and any prose or example that mentions the option.
- **Renamed or moved page**: add an entry to `source/_redirects`. The repository instructions require this.

Sidebars and the documentation sitemap list the `_dashboards` pages by `type`, so a new card or view page appears in `source/_includes/asides/dashboards_navigation.html` and `source/_includes/asides/docs_sitemap.html` by itself. Only edit those files for the fixed links (the introduction, features, header and footer, and actions pages), or when you add a new hand-written page under `source/dashboards/`. If you edit one, edit both.

## Live demos and screenshots

Show a card, feature, or view with a live demo where the embed supports it. Use a screenshot, in `source/images/dashboards/`, only for what a demo can't show: the picture cards (picture, picture-entity, picture-glance, and picture-elements), the map and iframe cards, grid and stack examples that only hold picture cards, and the editor.

A demo is an entry in `source/_data/dashboard_demos.yml`, shown with:

```liquid
{% include dashboard/demo.html demo="<name>" caption="Caption." %}
```

The file has four parts:

- `entities`: the mocked entities (state and attributes) that demos can use.
- `areas`: the mocked areas.
- `heights`: the height in pixels of each demo, keyed by demo name.
- `demos`: the demo itself. An entry is a list of cards, or a single `section`, `view`, or `dashboard` with the same configuration as in a dashboard.

How they fit together:

- A demo only gets the entities and areas its configuration names by quoted ID, plus the entities in those areas. Entities in nested cards and badges count too. Add any entity the demo needs to `entities`, with the attributes the card or feature reads, such as `supported_features`.
- Entities are shared by every demo that names them. Changing an entity's state or attributes for a new demo changes the others, so check the other demos that use it.
- Add a `heights` entry for every demo. The page reserves that space while the demo loads, so it must match the rendered height, or the content below jumps. Measure the rendered demo rather than guessing: wait a few seconds after scrolling it into view, since cards render one row tall at first and then resize. The comments in the file have the usual sizes.
- Put new entities, heights, and demos next to the related entries, not at the end of each list, so parallel pull requests don't conflict.
- Keep the caption short, and say what the reader should notice.

The demo script loads from `demo.home-assistant.io`, which runs the released frontend (see `source/_includes/javascripts/scripts.html`). A frontend change, including a fix to the embed's mocks, reaches the demos only once it is released. For an unreleased change, add the demo as usual, and say in the pull request that it renders only after the release.

To check a demo locally without building the whole site, build with an extra Jekyll config that excludes the large collections (such as `_integrations`, `_posts`, `blog`, and `_docs`), serve the output, and open `/dashboards/<page>/`.

The comments in `source/_includes/dashboard/demo.html` and at the top of `source/_data/dashboard_demos.yml` have the details.

## Process

- Ideally, write one documentation pull request for each frontend pull request, and link them to each other. The repository instructions say where the parent link goes, and the pull request template has the checklist.
- Target `next` for a new card, feature, or option that is not released yet. Target `current` for fixes to what is already released. The repository instructions have the rule.
- Run `npx pnpm run markdown:lint` and `npx pnpm run textlint` before you hand the change over.
