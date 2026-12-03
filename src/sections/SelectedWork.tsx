import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { BrowserFrame, PhoneFrame } from "../components/Devices";
import { ArrowUpRight, Code } from "../components/icons";
import { Lines, Reveal } from "../components/motion";
import { FEATURED, type Project } from "../data/projects";
import { shotsFor } from "../lib/images";

const WORDS: Record<number, string> = { 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten" };

function themeVars(p: Project): CSSProperties {
  return {
    ["--p-bg" as string]: p.theme.bg,
    ["--p-fg" as string]: p.theme.fg,
    ["--p-accent" as string]: p.theme.accent,
    ["--p-muted" as string]: p.theme.muted,
    ["--p-on" as string]: p.theme.onAccent,
    background: p.theme.bg,
    color: p.theme.fg,
  };
}

function WorkPanel({
  project,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (slug: string) => void;
}) {
  const reduce = useReducedMotion();
  const shots = shotsFor(project.shot)!;
  const [alt, setAlt] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // As later panels slide over this one, it settles back slightly.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (total - index) * 0.025]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1.4 / total)], [0, reduce || index === total - 1 ? 0 : 0.35]);

  // The phone drifts against the browser while the panel crosses the screen.
  const { scrollYProgress: own } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const phoneY = useTransform(own, [0, 1], reduce ? ["0%", "0%"] : ["14%", "-10%"]);
  const browserY = useTransform(own, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-4%"]);

  const no = String(index + 1).padStart(2, "0");

  return (
    <div
      className="tall:sticky tall:top-[calc(var(--header-h)+12px+var(--stack-offset))]"
      style={{ zIndex: index + 1, ["--stack-offset" as string]: `${index * 10}px` }}
    >
      <motion.article
        ref={panelRef}
        aria-labelledby={`work-${project.slug}`}
        style={{ ...themeVars(project), scale, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[22px] md:rounded-[30px] tall:h-[min(calc(100svh-var(--header-h)-108px),780px)]"
        onMouseEnter={() => shots.desktop2 && setAlt(true)}
        onMouseLeave={() => setAlt(false)}
      >
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />

        <div className="grid h-full lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* Story */}
          <div className="order-2 flex flex-col justify-between gap-8 p-6 sm:p-8 lg:order-1 lg:p-12">
            <div className="flex items-center justify-between gap-4">
              <span className="label" style={{ color: "var(--p-muted)" }}>
                <span style={{ color: "var(--p-fg)" }}>{no}</span> / {String(total).padStart(2, "0")}
              </span>
              <span className="label text-right" style={{ color: "var(--p-muted)" }}>
                {project.category}
              </span>
            </div>

            <div>
              <h3 id={`work-${project.slug}`} className="display text-[clamp(2.5rem,5.4vw,5.4rem)]">
                {project.name}
              </h3>
              <p className="serif mt-3 max-w-[30ch] text-[clamp(1.3rem,2vw,1.8rem)] leading-[1.15]" style={{ color: "var(--p-fg)" }}>
                {project.tagline}
              </p>
              <p className="mt-5 max-w-[54ch] text-[0.98rem] leading-relaxed lg:line-clamp-4" style={{ color: "var(--p-muted)" }}>
                {project.summary}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <ul className="flex flex-wrap gap-2" aria-label="Built with">
                {project.stack.slice(0, 5).map((s) => (
                  <li key={s} className="chip" style={{ color: "var(--p-muted)" }}>
                    <span style={{ color: "var(--p-fg)" }}>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--sm"
                    style={{ ["--btn-bg" as string]: "var(--p-accent)", ["--btn-fg" as string]: "var(--p-on)", ["--disc-bg" as string]: "var(--p-on)", ["--disc-fg" as string]: "var(--p-accent)" }}
                  >
                    <span>Visit live site</span>
                    <span className="btn__disc">
                      <ArrowUpRight size={16} />
                    </span>
                  </a>
                )}
                <button type="button" onClick={() => onOpen(project.slug)} className="ulink" aria-haspopup="dialog">
                  Project details <ArrowUpRight size={16} />
                </button>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="ulink" style={{ color: "var(--p-muted)" }}>
                    <Code size={16} /> Source
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Devices */}
          <div className="relative order-1 min-h-[300px] overflow-hidden sm:min-h-[420px] lg:order-2 lg:min-h-0">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: `radial-gradient(70% 60% at 60% 40%, color-mix(in oklab, var(--p-accent) 26%, transparent), transparent 70%)` }}
            />
            <motion.div style={{ y: browserY }} className="absolute left-[8%] right-[-10%] top-[10%] sm:left-[10%] lg:left-[6%] lg:top-[14%]">
              <div className="relative">
                <BrowserFrame src={shots.desktop} alt={`${project.name} home page`} url={project.live} />
                {shots.desktop2 && (
                  <img
                    src={shots.desktop2}
                    alt=""
                    aria-hidden="true"
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-0 bottom-0 aspect-[16/10] w-full rounded-b-[14px] object-cover object-top transition-opacity duration-700"
                    style={{ opacity: alt ? 1 : 0 }}
                  />
                )}
              </div>
            </motion.div>
            <motion.div style={{ y: phoneY }} className="absolute bottom-[4%] left-[5%] w-[28%] max-w-[190px] sm:w-[22%] lg:bottom-[8%] lg:left-[3%] lg:w-[24%] lg:max-w-[200px]">
              <PhoneFrame src={shots.mobile} alt={`${project.name} on a phone`} />
            </motion.div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function SelectedWork({ onOpen }: { onOpen: (slug: string) => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const total = FEATURED.length;

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-ink pb-[var(--section)] pt-[calc(var(--section)*0.8)]">
      <div className="frame">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <Reveal>
              <p className="label flex items-center gap-3 text-fog">
                <span className="text-volt">(01)</span> Selected work
              </p>
            </Reveal>
            <h2 id="work-title" className="display mt-5 text-[clamp(2.6rem,6.4vw,6.6rem)]">
              <Lines>
                <span>{WORDS[total] ?? total} brands,</span>
                <span>
                  {(WORDS[total] ?? String(total)).toLowerCase()} different <span className="serif text-volt">worlds.</span>
                </span>
              </Lines>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-bone/75">
              No two of these share a template. Each one started from the client’s own story — a shop poster, a logo, an owner’s brief — and got its own palette, type and motion before a line of code was written.
            </p>
            <p className="label mt-5 text-fog-2">Hover a panel to see a second page. Screenshots taken from the live sites.</p>
          </Reveal>
        </div>

        <div ref={listRef} className="mt-14 flex flex-col gap-5 md:mt-20 md:gap-8 tall:gap-[34vh]">
          {FEATURED.map((p, i) => (
            <WorkPanel key={p.slug} project={p} index={i} total={total} progress={scrollYProgress} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
