import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useMemo, useState } from "react";
import { ProjectGlyph } from "../components/ProjectGlyph";
import { ArrowUpRight } from "../components/icons";
import { EASE, Lines, Reveal } from "../components/motion";
import { KIND_LABELS, PROJECTS, type Project, type ProjectKind } from "../data/projects";
import { shotsFor } from "../lib/images";
import { useFinePointer } from "../lib/hooks";

type Filter = "all" | ProjectKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...(Object.keys(KIND_LABELS) as ProjectKind[]).map((k) => ({ id: k, label: KIND_LABELS[k] })),
];

function StatusBadge({ status }: { status: Project["status"] }) {
  const tone =
    status === "Live"
      ? "bg-ink text-bone"
      : status === "Private"
        ? "text-stone shadow-[inset_0_0_0_1px_rgb(11_11_12/0.25)]"
        : "text-ink shadow-[inset_0_0_0_1px_rgb(11_11_12/0.55)]";
  return (
    <span className={`label inline-flex h-7 items-center gap-2 rounded-full px-3 text-[0.66rem] ${tone}`}>
      {status === "Live" && <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden="true" />}
      {status === "Source" ? "Source code" : status}
    </span>
  );
}

function Thumb({ project, tiny = false, className = "" }: { project: Project; tiny?: boolean; className?: string }) {
  const shots = shotsFor(project.shot);
  if (shots)
    return (
      <img
        src={shots.thumb}
        alt=""
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        className={`aspect-[16/10] w-full object-cover object-top ${className}`}
      />
    );
  return <ProjectGlyph project={project} compact tiny={tiny} className={className} />;
}

export function ProjectIndex({ onOpen }: { onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [hovered, setHovered] = useState<Project | null>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });

  const list = useMemo(() => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.kind === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length };
    for (const p of PROJECTS) c[p.kind] = (c[p.kind] ?? 0) + 1;
    return c;
  }, []);

  return (
    <section
      id="index"
      aria-labelledby="index-title"
      className="on-bone relative bg-bone text-ink section-y"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="frame">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <Reveal>
              <p className="label flex items-center gap-3 text-stone">
                <span className="rounded-full bg-ink px-2 py-0.5 text-volt">(02)</span> The full index
              </p>
            </Reveal>
            <h2 id="index-title" className="display mt-5 text-[clamp(2.6rem,6.4vw,6.6rem)]">
              <Lines>
                <span>Everything</span>
                <span>
                  I’ve <span className="serif">shipped.</span>
                </span>
              </Lines>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-stone">
              Client websites, stores, SaaS products, AI systems, an Android + ESP32 wearable and a Windows network tool. Open any row for the full story, the stack and the links.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1">
            {FILTERS.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.id)}
                  className={`relative flex h-11 flex-none items-center gap-2 rounded-full px-5 text-[0.92rem] font-semibold transition-colors duration-300 ${
                    on ? "text-bone" : "text-ink shadow-[inset_0_0_0_1.5px_rgb(11_11_12/0.18)] hover:shadow-[inset_0_0_0_1.5px_rgb(11_11_12/0.6)]"
                  }`}
                >
                  {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ duration: reduce ? 0 : 0.45, ease: EASE }} />}
                  <span className="relative">{f.label}</span>
                  <span className={`relative font-mono text-[0.7rem] ${on ? "text-volt" : "text-stone"}`}>{counts[f.id]}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 hidden grid-cols-[64px_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_150px] gap-6 border-b-2 border-ink pb-3 md:grid">
          {["No.", "Project", "Type", "Stack", "Status"].map((h, i) => (
            <span key={h} className={`label text-stone ${i === 4 ? "text-right" : ""}`}>
              {h}
            </span>
          ))}
        </div>

        <ul className="dim-list mt-4 md:mt-0" onMouseLeave={() => setHovered(null)}>
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((p) => {
              const n = String(PROJECTS.indexOf(p) + 1).padStart(2, "0");
              return (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="dim-item border-b border-ink/15"
                >
                  <button
                    type="button"
                    onClick={() => onOpen(p.slug)}
                    onMouseEnter={() => setHovered(p)}
                    onFocus={() => setHovered(p)}
                    aria-haspopup="dialog"
                    className="group grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-4 py-4 text-left md:grid-cols-[64px_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_150px] md:gap-6 md:py-6"
                  >
                    <span className="label hidden text-stone md:block">{n}</span>

                    {/* Mobile thumbnail */}
                    <span className="block overflow-hidden rounded-lg ring-1 ring-ink/10 md:hidden">
                      <Thumb project={p} tiny />
                    </span>

                    <span className="min-w-0">
                      <span className="flex items-center gap-3">
                        <span className="display text-[clamp(1.35rem,2.5vw,2.2rem)] transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2">
                          {p.name}
                        </span>
                        <ArrowUpRight size={20} className="hidden flex-none -translate-x-2 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100 md:block" />
                      </span>
                      <span className="mt-1 block text-[0.92rem] leading-snug text-stone md:line-clamp-1">{p.tagline}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-2 md:hidden">
                        <StatusBadge status={p.status} />
                        <span className="label text-[0.66rem] text-stone">{p.category}</span>
                      </span>
                    </span>

                    <span className="hidden text-[0.92rem] leading-snug md:block">{p.category}</span>
                    <span className="label hidden leading-relaxed text-stone md:block">{p.stack.slice(0, 3).join(" · ")}</span>
                    <span className="hidden justify-end md:flex">
                      <StatusBadge status={p.status} />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      {/* Cursor-following preview, for mouse users. */}
      {fine && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-30 aspect-[16/10] w-[340px]"
          style={{ x: sx, y: sy, translateX: "24px", translateY: "-50%" }}
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                key={hovered.slug}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute inset-0 overflow-hidden rounded-2xl bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] ring-1 ring-ink/10"
              >
                <Thumb project={hovered} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
