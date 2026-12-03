import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

const ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Index", href: "#index" },
  { label: "About", href: "#about" },
];

/** Thumb-reach navigation for phones, shown once the hero has scrolled away. */
export function MobileDock() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [past, setPast] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setPast(y > window.innerHeight * 0.9));

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = past && !atContact;

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick"
          className="fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center md:hidden"
          initial={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <ul className="flex items-center gap-1 rounded-full bg-ink/85 p-1.5 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6)] ring-1 ring-white/12 backdrop-blur-xl">
            {ITEMS.map((i) => (
              <li key={i.href}>
                <a href={i.href} className="flex h-11 items-center rounded-full px-4 text-[0.9rem] font-semibold text-bone/85">
                  {i.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="flex h-11 items-center rounded-full bg-volt px-5 text-[0.9rem] font-bold text-ink">
                Let’s talk
              </a>
            </li>
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
