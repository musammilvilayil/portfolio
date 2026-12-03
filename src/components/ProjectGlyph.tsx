import type { Project } from "../data/projects";
import { KIND_LABELS } from "../data/projects";

/**
 * Typographic cover for projects without a public live site: the project's
 * own colours, its name set large, and a ruled grid like a spec sheet.
 */
export function ProjectGlyph({ project, compact = false, className = "" }: { project: Project; compact?: boolean; className?: string }) {
  const { theme } = project;
  const initials = project.name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 3);
  return (
    <div
      className={`relative isolate flex aspect-[16/10] w-full flex-col justify-between overflow-hidden ${compact ? "p-4" : "p-6 md:p-8"} ${className}`}
      style={{ background: theme.bg, color: theme.fg }}
      role="img"
      aria-label={`${project.name}: ${project.category}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.16]"
        style={{
          backgroundImage: `linear-gradient(${theme.muted} 1px, transparent 1px), linear-gradient(90deg, ${theme.muted} 1px, transparent 1px)`,
          backgroundSize: compact ? "22px 22px" : "32px 32px",
          maskImage: "radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-[8%] -top-[30%] -z-10 aspect-square w-[62%] rounded-full blur-3xl"
        style={{ background: theme.accent, opacity: 0.22 }}
      />
      <div className="flex items-center justify-between gap-3">
        <span className="label" style={{ color: theme.muted }}>
          {KIND_LABELS[project.kind]}
        </span>
        <span
          className="label rounded-full px-2.5 py-1"
          style={{ background: theme.accent, color: theme.onAccent }}
        >
          {project.status === "Private" ? "Private" : "Source"}
        </span>
      </div>
      <div>
        <span
          aria-hidden="true"
          className="display-xl block select-none"
          style={{ color: theme.accent, fontSize: compact ? "clamp(2.6rem, 9vw, 4.2rem)" : "clamp(3.4rem, 10vw, 7.5rem)" }}
        >
          {initials}
        </span>
        <span className={`display mt-2 block ${compact ? "text-xl" : "text-2xl md:text-3xl"}`}>{project.name}</span>
      </div>
    </div>
  );
}
