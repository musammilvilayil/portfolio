import { useEffect, useState, useSyncExternalStore } from "react";

/** Subscribes to a media query; returns `fallback` during prerender. */
export function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", notify);
      return () => mql.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

/** True when the device has a mouse-like pointer that can hover. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

/** Local time in Kerala, updated every 15 seconds. Empty until mounted. */
export function useLocalTime(timeZone = "Asia/Kolkata") {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone,
      }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return time;
}

/** Locks page scroll while `locked` is true (used by the menu and the project sheet). */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    const lenis = window.__lenis;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [locked]);
}
