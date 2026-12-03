import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "../components/Button";
import { EASE, Lines } from "../components/motion";
import { PROFILE } from "../data/profile";
import { LIVE_COUNT, PROJECTS } from "../data/projects";
import { allThumbs } from "../lib/images";
import { useLocalTime } from "../lib/hooks";

const THUMBS = allThumbs();
const NAMES: Record<string, string> = Object.fromEntries(
  PROJECTS.filter((p) => p.shot).map((p) => [p.shot as string, p.name]),
);

/** Rotate the list so each row starts on a different project. */
function rowFrom(offset: number) {
  return THUMBS.map((_, i) => THUMBS[(i + offset) % THUMBS.length]);
}
const ROWS = [rowFrom(0), rowFrom(4), rowFrom(8)];

function WallRow({ items, reverse, duration }: { items: typeof THUMBS; reverse?: boolean; duration: number }) {
  return (
    <div className="flex w-max animate-marquee gap-3 md:gap-5" style={{ ["--marquee-duration" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}>
      {[...items, ...items].map((t, i) => (
        <div
          key={`${t.key}-${i}`}
          className="relative w-[200px] flex-none overflow-hidden rounded-[10px] bg-ink-3 ring-1 ring-white/10 sm:w-[260px] md:w-[340px] md:rounded-[14px]"
          aria-hidden={i >= items.length ? "true" : undefined}
        >
          <img src={t.url} alt={i < items.length ? `${NAMES[t.key] ?? t.key} website` : ""} width={640} height={400} loading={i < 4 ? "eager" : "lazy"} decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const time = useLocalTime(PROFILE.timezone);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.55], [reduce ? 0 : 38, 0]);
  const wallY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [reduce ? 1 : 0.92, 1.02]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, reduce ? 1 : 0.15]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="grain relative isolate overflow-hidden bg-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[10%] -top-[30%] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(212_255_58/0.10),transparent)]" />
        <div className="absolute -right-[20%] top-[10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgb(120_140_255/0.07),transparent)]" />
      </div>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="frame relative z-10 pt-[calc(var(--header-h)+clamp(36px,7vw,104px))]">
        <motion.div {...fade(0.05)} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4">
          <p className="label flex items-center gap-2.5 text-bone">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <p className="label text-fog">
            <span className="hidden sm:inline">
              {PROFILE.role} <span className="mx-1.5 text-fog-2">/</span>
            </span>
            Kollam {time && <span className="tabular-nums text-bone">{time} IST</span>}
          </p>
        </motion.div>

        <h1 id="hero-title" className="display-xl mt-8 text-[clamp(2.75rem,7.6vw,8.6rem)] md:mt-12">
          <span className="sr-only">Muhammad Musammil, full-stack developer and web designer in Kerala. </span>
          <Lines onView={false} delay={0.15} stagger={0.09}>
            <span>Websites &amp; software</span>
            <span>
              that feel <span className="serif pr-[0.06em] text-volt">made,</span>
            </span>
            <span className="text-bone/35">not templated.</span>
          </Lines>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end">
          <motion.div {...fade(0.55)}>
            <p className="max-w-[52ch] text-[1.06rem] leading-relaxed text-bone/80 md:text-[1.18rem]">
              I’m <strong className="font-semibold text-bone">Muhammad Musammil</strong>, a full-stack developer from Kollam, Kerala. I run{" "}
              <a href={PROFILE.studio.url} target="_blank" rel="noreferrer" className="text-bone underline decoration-volt decoration-2 underline-offset-4 hover:text-volt">
                Zenith Softworks
              </a>{" "}
              and build brand websites, online stores and product software — each with its own design system, motion and SEO built in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#work" down>
                See the work
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                Start a project
              </ButtonLink>
            </div>
          </motion.div>

          <motion.dl {...fade(0.7)} className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0">
            {[
              { v: String(LIVE_COUNT), k: "Live websites" },
              { v: String(PROJECTS.length), k: "Projects built" },
              { v: "100%", k: "Custom-built" },
            ].map((s) => (
              <div key={s.k} className="flex flex-col-reverse lg:border-l lg:border-white/10 lg:pl-5">
                <dt className="label mt-1 text-fog">{s.k}</dt>
                <dd className="display text-[clamp(1.5rem,3.4vw,2.9rem)] tabular-nums">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>

      {/* The wall of shipped work: rises from the floor as you scroll. */}
      <div className="relative mt-14 h-[clamp(340px,58vw,720px)] md:mt-20" aria-label="Screenshots of live websites I have built" role="group">
        <motion.div
          className="absolute inset-0 [perspective:1100px]"
          initial={reduce ? false : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: EASE }}
        >
          <motion.div
            style={{ rotateX, y: wallY, scale, transformOrigin: "50% 0%" }}
            className="fade-x absolute inset-x-0 top-0 flex flex-col gap-3 will-change-transform md:gap-5"
          >
            <WallRow items={ROWS[0]} duration={70} />
            <WallRow items={ROWS[1]} duration={82} reverse />
            <WallRow items={ROWS[2]} duration={76} />
          </motion.div>
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      </div>
    </section>
  );
}
