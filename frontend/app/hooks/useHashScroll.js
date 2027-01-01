import { useEffect } from "react";

// Keeps a hash-linked section in view while the page above it settles.
export function useHashScroll(ref, id) {
  // Sections above use content-visibility: auto and html has scroll-behavior: smooth,
  // so native hash navigation can stop short using intrinsic placeholder heights.
  useEffect(() => {
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const scrollToSection = () => {
      if (cancelled || window.location.hash !== `#${id}` || !ref.current) {
        return;
      }
      ref.current.scrollIntoView({ behavior: "instant", block: "start" });
    };

    const onHashChange = () => {
      cancelled = false;
      scrollToSection();
    };
    const userEvents = ["wheel", "touchstart", "pointerdown", "keydown"];
    userEvents.forEach((ev) => window.addEventListener(ev, cancel, { passive: true }));
    window.addEventListener("hashchange", onHashChange);

    scrollToSection();
    const t1 = setTimeout(scrollToSection, 150);
    const t2 = setTimeout(scrollToSection, 500);
    const t3 = setTimeout(scrollToSection, 1000);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scrollToSection())
        : null;
    if (observer) observer.observe(document.body);
    const stopObserver = setTimeout(() => {
      observer?.disconnect();
    }, 1800);

    return () => {
      cancelled = true;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(stopObserver);
      observer?.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      userEvents.forEach((ev) => window.removeEventListener(ev, cancel));
    };
  }, [ref, id]);
}
