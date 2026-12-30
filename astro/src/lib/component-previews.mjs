// Shared discovery for the component browser pages: every
// src/components/**/<Name>.fixtures.mjs file becomes an entry,
// rendered with the sibling <Name>.astro component. Fixtures are pure
// data (see astro/README.md) so the same variants can drive the
// Jekyll/Astro golden-output parity tests later.
const fixtureModules = import.meta.glob("../components/**/*.fixtures.mjs", {
  eager: true,
});
const componentModules = import.meta.glob("../components/**/*.astro", {
  eager: true,
});

// Names for the folders under components/, in the order the browser
// lists them. A folder that is not listed shows its path.
const groups = {
  "": "Shared",
  "connect/aux-2": "Connect AUX-2",
  link: "Link",
  "what-the-heck": "What the Heck?!",
};
const groupOrder = Object.values(groups);

export function getComponentPreviews() {
  const entries = Object.entries(fixtureModules)
    .map(([path, mod]) => {
      const data = mod.default ?? {};
      const componentPath = path.replace(/\.fixtures\.mjs$/, ".astro");
      const fileName = path.split("/").pop().replace(".fixtures.mjs", "");
      // Slug from the whole path under components/, so fixtures in
      // nested directories cannot collide on their basename alone
      // (forms/TextField -> forms-text-field).
      const slug = path
        .replace(/^.*?\/components\//, "")
        .replace(/\.fixtures\.mjs$/, "")
        .split("/")
        .map((part) =>
          part.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
        )
        .join("-");
      const folder = path
        .replace(/^.*?\/components\//, "")
        .split("/")
        .slice(0, -1)
        .join("/");
      return {
        slug,
        group: groups[folder] ?? folder,
        name: data.title ?? fileName,
        description: data.description,
        // Full-width components (header, footer) render edge to edge,
        // without the demo padding.
        wide: Boolean(data.wide),
        // Components that sit inside a page section (a card, a label,
        // a button) set the width they are used at, so their demos
        // do not stretch across the window. Variants then sit side by
        // side when the window has room.
        width: data.width,
        variants: data.variants ?? [],
        Component: componentModules[componentPath]?.default,
        path: componentPath.replace("../", "src/"),
      };
    })
    .sort((a, b) => {
      const rank = (g) => {
        const i = groupOrder.indexOf(g);
        return i === -1 ? groupOrder.length : i;
      };
      return (
        rank(a.group) - rank(b.group) ||
        a.group.localeCompare(b.group) ||
        a.name.localeCompare(b.name)
      );
    });

  const seen = new Map();
  for (const entry of entries) {
    if (seen.has(entry.slug)) {
      throw new Error(
        `Duplicate component preview slug "${entry.slug}": ` +
          `${seen.get(entry.slug)} and ${entry.path}. Rename one of ` +
          `the components so every preview gets a unique route.`,
      );
    }
    seen.set(entry.slug, entry.path);
  }
  return entries;
}
