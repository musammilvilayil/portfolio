import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smooth wheel scrolling for desktop. Touch scrolling stays native, and
 * nothing is smoothed when the visitor prefers reduced motion.
 */
export function startSmoothScroll() {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const lenis = new Lenis({
    lerp: 0.11,
    wheelMultiplier: 1,
    anchors: { offset: -72 },
  });
  window.__lenis = lenis;

  let frame = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(frame);
    lenis.destroy();
    delete window.__lenis;
  };
}

/** Scrolls to an in-page anchor, through Lenis when it is running. */
export function scrollToId(id: string) {
  const target = document.getElementById(id.replace(/^#/, ""));
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -72 });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}
