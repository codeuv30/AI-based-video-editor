import { useCallback } from "react";
import { useLenis } from "lenis/react";

/** Space kept above a section so the floating navbar never covers it. */
const NAV_OFFSET = 88;

/**
 * Scrolls to a section id, or to the top when no id is given.
 * Goes through Lenis when it is running so the two never fight.
 */
export default function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (id, { immediate = false } = {}) => {
      const element = id ? document.getElementById(id) : null;
      if (id && !element) return;

      const top = element
        ? element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
        : 0;

      if (lenis) lenis.scrollTo(top, { immediate, force: true });
      else window.scrollTo({ top, behavior: immediate ? "instant" : "auto" });
    },
    [lenis],
  );
}
