import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUp } from "../components/icons";
import { NAV, PROFILE, SOCIALS } from "../data/profile";
import { useLocalTime } from "../lib/hooks";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const time = useLocalTime(PROFILE.timezone);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["45%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink pt-20 md:pt-28">
      <div className="frame">
        <div className="grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="display text-[1.6rem]">{PROFILE.name}</p>
            <p className="mt-3 max-w-[34ch] text-[0.98rem] leading-relaxed text-fog">
              Full-stack developer and web designer in Kollam, Kerala. Building with brands, founders and students across India.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="label text-fog-2">Sections</p>
            <ul className="mt-3 space-y-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="ulink min-h-9 text-bone/85 hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="ulink min-h-9 text-bone/85 hover:text-bone">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label text-fog-2">Elsewhere</p>
            <ul className="mt-3 space-y-1">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="ulink min-h-9 text-bone/85 hover:text-bone">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${PROFILE.email}`} className="ulink min-h-9 text-bone/85 hover:text-bone">
                  Email
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-between gap-6">
            <div>
              <p className="label text-fog-2">Local time</p>
              <p className="display mt-2 text-[1.8rem] tabular-nums">{time || "--:--"}</p>
              <p className="label mt-1 text-fog">Kollam · IST, UTC+5:30</p>
            </div>
            <a href="#top" className="btn btn--ghost btn--sm">
              <span>Back to top</span>
              <span className="btn__disc">
                <ArrowUp size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-16 select-none overflow-hidden md:mt-24" aria-hidden="true">
        <motion.p
          style={{ y: wordY }}
          className="display-xl whitespace-nowrap text-center text-[15.2vw] leading-[0.8] text-bone"
        >
          musammil<span className="text-volt">.</span>
        </motion.p>
      </div>

      <div className="frame flex flex-col gap-2 border-t border-white/10 py-6 text-[0.85rem] text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Designed and built from scratch.</p>
        <p className="label text-fog-2">React · Tailwind CSS · Motion · Vite</p>
      </div>
    </footer>
  );
}
