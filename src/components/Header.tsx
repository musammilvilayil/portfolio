import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { NAV, PROFILE, SOCIALS, whatsappLink } from "../data/profile";
import { useScrollLock } from "../lib/hooks";
import { EASE } from "./motion";
import { ArrowUpRight, WhatsApp } from "./icons";

const SECTION_IDS = NAV.map((n) => n.href.slice(1));

function useActiveSection() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group flex items-center gap-3 ${className}`} aria-label={`${PROFILE.name}, back to top`}>
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-volt text-ink">
        <span className="display text-[1.05rem] leading-none transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-[140%]">
          mm
        </span>
        <span className="display absolute text-[1.05rem] leading-none translate-y-[140%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0">
          ↑
        </span>
      </span>
      <span className="hidden leading-tight sm:block">
        <span className="block text-[0.98rem] font-bold tracking-tight">{PROFILE.shortName}</span>
        <span className="label block text-[0.62rem] text-fog">Developer · Kerala</span>
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const active = useActiveSection();
  const reduce = useReducedMotion();
  useScrollLock(open);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 480 && y > prev && !open);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
      >
        <div
          className={`transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
            solid || open ? "bg-ink/80 shadow-[0_1px_0_rgb(255_255_255/0.07)] backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <div className="frame flex h-[var(--header-h)] items-center justify-between gap-6">
            <Logo />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1 rounded-full bg-white/[0.04] p-1 ring-1 ring-white/[0.07]">
                {NAV.map((item) => {
                  const isActive = active === item.href.slice(1);
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative flex h-10 items-center rounded-full px-4 text-[0.92rem] font-medium transition-colors duration-300 ${
                          isActive ? "text-ink" : "text-bone/75 hover:text-bone"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 -z-10 rounded-full bg-bone"
                            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                          />
                        )}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a href="#contact" className="btn btn--sm hidden sm:inline-flex">
                <span>Let’s talk</span>
                <span className="btn__disc">
                  <ArrowUpRight size={16} />
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="relative grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10 lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span
                  aria-hidden="true"
                  className={`absolute h-[1.5px] w-[18px] bg-bone transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "rotate-45" : "-translate-y-[4px]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute h-[1.5px] w-[18px] bg-bone transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "-rotate-45" : "translate-y-[4px]"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[var(--header-h)] lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.15 : 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile" className="frame flex-1 overflow-y-auto pt-8">
              <ul className="border-t border-white/10">
                {NAV.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-white/10">
                    <motion.a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4"
                      initial={reduce ? false : { y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.05, ease: EASE }}
                    >
                      <span className="display text-[clamp(2.4rem,11vw,4rem)]">{item.label}</span>
                      <span className="label text-fog">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="frame flex flex-col gap-4 pb-8 pt-6">
              <a
                href={whatsappLink("Hi Musammil, I found your portfolio and would like to talk about a project.")}
                className="btn w-full justify-between"
                target="_blank"
                rel="noreferrer"
              >
                <span>WhatsApp me</span>
                <span className="btn__disc">
                  <WhatsApp size={18} />
                </span>
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="ulink text-sm text-fog">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
