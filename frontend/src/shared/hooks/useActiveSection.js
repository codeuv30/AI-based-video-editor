import { useEffect, useState } from "react";

/**
 * Tracks which section ("#editor", …) has passed the activation line.
 * `ids` must be a stable (module-level) array.
 */
export function useActiveSection(ids, { offset = 0.35 } = {}) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * offset;
      let current = "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      setActive(current);
    };

    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids, offset]);

  return active;
}
