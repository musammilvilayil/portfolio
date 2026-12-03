import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { Children, type ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article" | "p" | "span";
  amount?: number;
};

/** Fades and lifts content in once, as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, as = "div", amount = 0.2, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Masked line-by-line reveal for headings. Pass each line as a child; the
 * lines rise from behind a clip, one after another. The in-view check sits on
 * the wrapper, because the clipped lines themselves are never "visible".
 */
export function Lines({
  children,
  delay = 0,
  stagger = 0.08,
  className = "",
  onView = true,
}: {
  children: ReactNode;
  delay?: number;
  stagger?: number;
  className?: string;
  onView?: boolean;
}) {
  const reduce = useReducedMotion();
  const lines = Children.toArray(children);
  const trigger = reduce
    ? {}
    : onView
      ? { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.4 } }
      : { initial: "hidden", animate: "shown" };
  return (
    <motion.span className="block" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
          <motion.span
            className="block will-change-transform"
            variants={{
              hidden: { y: "108%" },
              shown: { y: "0%", transition: { duration: 1.05, delay: delay + i * stagger, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
