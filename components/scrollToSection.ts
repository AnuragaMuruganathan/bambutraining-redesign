/** Gap between the bottom of the fixed nav bar and the section heading after a jump. */
const GAP = 40;

/**
 * Scrolls so the section's heading sits just under the fixed nav bar,
 * regardless of how much top padding the section has.
 */
export function scrollToSection(hash: string, behavior: ScrollBehavior = "smooth") {
  const section = document.querySelector<HTMLElement>(hash);
  if (!section) return false;
  // Top of the section's content. Measured from the section box, not the heading, because
  // headings waiting to fade in (data-reveal) are still offset by their entrance transform.
  const contentTop = section.getBoundingClientRect().top + parseFloat(getComputedStyle(section).paddingTop);
  // The bar row only, so an open mobile menu doesn't count towards the offset.
  const bar = document.querySelector("header nav > div")?.getBoundingClientRect().bottom ?? 0;
  const y = window.scrollY + contentTop - bar - GAP;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : behavior });
  return true;
}
