import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Lines, Reveal } from "../components/motion";
import { METHOD } from "../data/content";

export function Method() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="method" aria-labelledby="method-title" className="on-bone relative bg-bone text-ink section-y">
      <div className="frame grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
          <Reveal>
            <p className="label flex items-center gap-3 text-stone">
              <span className="rounded-full bg-ink px-2 py-0.5 text-volt">(04)</span> Method
            </p>
          </Reveal>
          <h2 id="method-title" className="display mt-5 text-[clamp(2.6rem,5.6vw,5.8rem)]">
            <Lines>
              <span>Four rules</span>
              <span>
                behind <span className="serif">every</span>
              </span>
              <span>build.</span>
            </Lines>
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-relaxed text-stone">
              Zenith, Vilayil, Poonkavanam, Mama Coco — different clients, same way of working. This is the part a template can’t copy.
            </p>
          </Reveal>
          <div aria-hidden="true" className="mt-10 hidden h-[3px] w-full max-w-[320px] overflow-hidden rounded-full bg-ink/10 lg:block">
            <motion.div className="h-full origin-left bg-ink" style={{ scaleX: reduce ? 1 : fill }} />
          </div>
        </div>

        <ol ref={listRef} className="flex flex-col gap-4">
          {METHOD.map((m, i) => (
            <Reveal as="li" key={m.no} delay={0.05} className="rounded-[26px] bg-bone-2 p-7 ring-1 ring-ink/[0.06] md:p-10">
              <div className="flex items-start justify-between gap-6">
                <span className="display text-[clamp(3rem,6vw,5rem)] leading-none text-ink/15">{m.no}</span>
                <span className="label mt-2 rounded-full bg-ink px-3 py-1.5 text-[0.66rem] text-bone">Rule {i + 1}</span>
              </div>
              <h3 className="display mt-6 text-[clamp(1.6rem,2.8vw,2.5rem)]">{m.title}</h3>
              <p className="mt-4 max-w-[56ch] leading-relaxed text-stone">{m.body}</p>
              <p className="mt-6 flex gap-3 border-t border-ink/10 pt-5 text-[0.95rem]">
                <span className="label mt-0.5 flex-none text-ink">Proof</span>
                <span className="serif text-[1.2rem] leading-snug">{m.evidence}</span>
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
