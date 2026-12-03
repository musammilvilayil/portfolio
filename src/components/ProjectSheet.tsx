import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { PROJECTS, KIND_LABELS, type Project } from "../data/projects";
import { shotsFor } from "../lib/images";
import { useMediaQuery, useScrollLock } from "../lib/hooks";
import { BrowserFrame, PhoneFrame } from "./Devices";
import { ProjectGlyph } from "./ProjectGlyph";
import { ArrowRight, ArrowUpRight, Close, Code } from "./icons";
import { EASE } from "./motion";

function useFocusTrap(active: boolean, container: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement as HTMLElement | null;
    const node = container.current;
    const focusables = () =>
      Array.from(
        node?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? [],
      ).filter((el) => el.offsetParent !== null);

    const timer = window.setTimeout(() => node?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [active, container, onClose]);
}

function SheetBody({ project, onNavigate }: { project: Project; onNavigate: (slug: string) => void }) {
  const shots = shotsFor(project.shot);
  const { theme } = project;
  const i = PROJECTS.indexOf(project);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const vars = {
    ["--p-accent" as string]: theme.accent,
    ["--p-on" as string]: theme.onAccent,
  } as CSSProperties;

  return (
    <>
      {/* Brand header */}
      <div className="relative overflow-hidden px-6 pb-8 pt-20 sm:px-10 md:pt-24" style={{ background: theme.bg, color: theme.fg, ...vars }}>
        <div aria-hidden="true" className="absolute -right-[10%] -top-[40%] h-[120%] w-[60%] rounded-full blur-3xl" style={{ background: theme.accent, opacity: 0.18 }} />
        <div className="relative">
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-1" style={{ color: theme.muted }}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <span aria-hidden="true">/</span>
            <span>{KIND_LABELS[project.kind]}</span>
            {project.place && (
              <>
                <span aria-hidden="true">/</span>
                <span>{project.place}</span>
              </>
            )}
          </p>
          <h2 id="sheet-title" className="display mt-4 text-[clamp(2.6rem,7vw,5.4rem)]">
            {project.name}
          </h2>
          <p className="serif mt-3 max-w-[32ch] text-[clamp(1.3rem,2.6vw,1.9rem)] leading-[1.15]">{project.tagline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn btn--sm"
                style={{ ["--btn-bg" as string]: theme.accent, ["--btn-fg" as string]: theme.onAccent, ["--disc-bg" as string]: theme.onAccent, ["--disc-fg" as string]: theme.accent }}
              >
                <span>Visit live site</span>
                <span className="btn__disc">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="ulink">
                <Code size={16} /> Source code
              </a>
            )}
            {!project.repo && !project.live && <span className="label" style={{ color: theme.muted }}>Private repository · details on request</span>}
          </div>
        </div>
      </div>

      {/* Media */}
      <div className="bg-ink-2 px-6 py-8 sm:px-10">
        {shots ? (
          <div className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_150px] md:grid-cols-[minmax(0,1fr)_180px]">
            <div className="grid gap-4">
              <BrowserFrame src={shots.desktop} alt={`${project.name}: home page on desktop`} url={project.live} />
              {shots.desktop2 && <BrowserFrame src={shots.desktop2} alt={`${project.name}: a section further down the page`} url={project.live} />}
            </div>
            <PhoneFrame src={shots.mobile} alt={`${project.name} on a phone`} className="mx-auto w-[60%] max-w-[200px] sm:w-full" />
          </div>
        ) : (
          <div className="overflow-hidden rounded-[16px] ring-1 ring-white/10">
            <ProjectGlyph project={project} />
          </div>
        )}
        {shots && <p className="label mt-4 text-fog-2">Screenshots captured from the live site, December 2026.</p>}
      </div>

      {/* Story */}
      <div className="grid gap-10 px-6 py-10 sm:px-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div>
          <p className="label text-fog">The project</p>
          <p className="mt-3 text-[1.06rem] leading-relaxed text-bone/85">{project.summary}</p>
          <p className="label mt-10 text-fog">Highlights</p>
          <ul className="mt-3 border-t border-white/10">
            {project.built.map((b) => (
              <li key={b} className="flex gap-4 border-b border-white/10 py-3.5 text-[0.98rem] leading-snug text-bone/85">
                <span className="mt-[0.55em] h-[2px] w-3 flex-none" style={{ background: theme.accent }} aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <dl className="flex flex-col gap-6">
          <div>
            <dt className="label text-fog">Role</dt>
            <dd className="mt-1.5 font-semibold">{project.credit}</dd>
          </div>
          <div>
            <dt className="label text-fog">Type</dt>
            <dd className="mt-1.5 font-semibold">{project.category}</dd>
          </div>
          <div>
            <dt className="label text-fog">Stack</dt>
            <dd className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="chip text-fog">
                  <span className="text-bone">{s}</span>
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="label text-fog">Status</dt>
            <dd className="mt-1.5 font-semibold">
              {project.status === "Live" ? "Live and public" : project.status === "Source" ? "Source code on GitHub" : "Private repository"}
            </dd>
          </div>
        </dl>
      </div>

      {/* Next */}
      <button
        type="button"
        onClick={() => onNavigate(next.slug)}
        className="group flex w-full items-center justify-between gap-6 border-t border-white/10 px-6 py-8 text-left transition-colors duration-500 hover:bg-ink-3 sm:px-10"
      >
        <span>
          <span className="label block text-fog">Next project</span>
          <span className="display mt-1 block text-[clamp(1.6rem,3.4vw,2.6rem)]">{next.name}</span>
        </span>
        <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-volt text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
          <ArrowRight size={20} />
        </span>
      </button>
    </>
  );
}

export function ProjectSheet({
  project,
  onClose,
  onNavigate,
}: {
  project: Project | undefined;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}) {
  const reduce = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)", true);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const open = Boolean(project);
  useScrollLock(open);
  useFocusTrap(open, panelRef, onClose);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project?.slug]);

  const from = reduce ? { opacity: 0 } : desktop ? { x: "100%" } : { y: "100%" };
  const to = reduce ? { opacity: 1 } : desktop ? { x: "0%" } : { y: "0%" };

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            initial={from}
            animate={to}
            exit={from}
            transition={{ duration: reduce ? 0.2 : 0.75, ease: EASE }}
            className="absolute bottom-0 right-0 flex h-[94dvh] w-full flex-col overflow-hidden rounded-t-[26px] bg-ink-2 shadow-[0_0_80px_rgb(0_0_0/0.5)] md:top-0 md:h-full md:w-[min(960px,94vw)] md:rounded-l-[30px] md:rounded-tr-none"
          >
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              className="absolute right-4 top-4 z-10 flex h-12 items-center gap-2 rounded-full bg-ink/80 pl-4 pr-1.5 text-bone ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-ink sm:right-6 sm:top-6"
            >
              <span className="label">Close</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-bone text-ink">
                <Close size={16} />
              </span>
            </button>
            <div ref={scrollRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
              <SheetBody project={project} onNavigate={onNavigate} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
