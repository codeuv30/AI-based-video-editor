import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import useScrollTo from "../hooks/useScrollTo";

/** Resets scroll on page changes and follows #hash links, including deep links. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const scrollTo = useScrollTo();
  const previousPath = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    const frame = requestAnimationFrame(() => {
      previousPath.current = pathname;
      if (hash) scrollTo(hash.slice(1));
      else if (changedPage) scrollTo(null, { immediate: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, scrollTo]);

  return null;
};

export default ScrollManager;
