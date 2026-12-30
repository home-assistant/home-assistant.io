// Shared helpers for decorative motion.

// The visitor's reduced-motion setting. Animations that move things do
// not run while it matches.
export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

interface RevealOptions extends IntersectionObserverInit {
  // The element to watch, when it is not the element itself.
  target?: Element;
}

// Play a one-off entrance animation when an element scrolls into view.
// The element gets .is-armed straight away (style its "before" state
// on that) and .is-revealed once it is in view. Without the script, or
// when the visitor prefers reduced motion, neither class is set, so the
// element's own styles are its final state.
export function reveal(
  el: Element,
  { target = el, ...options }: RevealOptions = {},
) {
  if (reducedMotion.matches) return;
  el.classList.add("is-armed");
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    el.classList.add("is-revealed");
    io.disconnect();
  }, options);
  io.observe(target);
}

// The class revealAll() adds to <html>: blocks are only hidden, ready
// to fade up, under it (src/styles/_reveal.scss).
export const revealClass = "js-reveal";

// Fade up every block that matches `selector` as it scrolls into view,
// for pages with many such blocks. The script adds .js-reveal to
// <html> (styles: src/styles/_reveal.scss) and .is-in to each block in
// view; a block's data-delay ("1" or "2") staggers it after its
// neighbors. Without the script, without IntersectionObserver, or when
// the visitor prefers reduced motion, nothing is hidden.
//
// A jump to a section (an in-page link, or a URL with a #) shows that
// section's blocks at once, so it never lands on a blank section
// mid-fade.
export function revealAll(selector = "[data-reveal]") {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add(revealClass);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(selector).forEach((block) => observer.observe(block));

  const revealTarget = () => {
    const target =
      location.hash && document.getElementById(location.hash.slice(1));
    if (!target) return;
    target.querySelectorAll(selector).forEach((block) => {
      block.classList.add("is-in");
      observer.unobserve(block);
    });
  };
  addEventListener("hashchange", revealTarget);
  revealTarget();
}
