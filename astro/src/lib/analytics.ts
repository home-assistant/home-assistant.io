// Custom Plausible events. The shared Open Home Foundation loader
// (SiteHead.astro) defines window.plausible; a small queue function next
// to its tag lets events be sent before the loader has run. Every event
// goes through track(), which checks that plausible is a function, as
// the repository's analytics rules require (see CLAUDE.md), so a page
// without the loader, or with it blocked, never throws.
type Props = Record<string, string | number | boolean>;

export function track(name: string, props?: Props) {
  const plausible = (window as { plausible?: unknown }).plausible;
  if (typeof plausible !== "function") return;
  if (props) {
    // Plausible stores custom properties as strings.
    const values = Object.fromEntries(
      Object.entries(props).map(([key, value]) => [key, String(value)]),
    );
    plausible(name, { props: values });
  } else {
    plausible(name);
  }
}
