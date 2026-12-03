import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Lines, Reveal } from "../components/motion";
import { FACTS, JOURNEY } from "../data/content";
import portrait from "../assets/me/portrait.webp";

function SpinningBadge() {
  const text = "MUSAMMIL • FULL-STACK • KERALA • ";
  return (
    <div className="absolute -right-4 -top-6 z-10 h-[116px] w-[116px] md:-right-8 md:-top-8 md:h-[140px] md:w-[140px]" aria-hidden="true">
      <div className="absolute inset-0 grid place-items-center rounded-full bg-volt text-ink">
        <span className="display text-[1.6rem]">hi!</span>
      </div>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] text-ink">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono text-[8.6px] font-semibold tracking-[0.12em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
    </div>
  );
}

export function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-ink section-y">
      <div className="frame">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[520px] lg:mx-0">
            <SpinningBadge />
            <div ref={imgRef} className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-3">
              <motion.img
                src={portrait}
                alt="Muhammad Musammil, smiling, outdoors in Kerala"
                width={880}
                height={1100}
                loading="lazy"
                decoding="async"
                style={{ y: imgY, scale: 1.16 }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
                <span className="label text-bone">Muhammad Musammil</span>
                <span className="label text-bone/70">Kollam, KL</span>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="label flex items-center gap-3 text-fog">
                <span className="text-volt">(05)</span> About
              </p>
            </Reveal>
            <h2 id="about-title" className="display mt-5 text-[clamp(2.4rem,5vw,5rem)]">
              <Lines>
                <span>I sweat the</span>
                <span>
                  bits <span className="serif text-volt">most people</span>
                </span>
                <span>skip.</span>
              </Lines>
            </h2>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-[1.06rem] leading-relaxed text-bone/80">
                <p>
                  I’m Muhammad Musammil, a full-stack developer from Kollam, Kerala. I studied computer applications at Sree Narayana College of Technology, and today I run Zenith Softworks, building for local brands, founders and students.
                </p>
                <p>
                  The things I care about rarely make it into a screenshot: the WhatsApp message that arrives already written, Malayalam that gets its own line-height, a reduced-motion version of every animation, and a README the shop owner can actually follow.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-3">
                {FACTS.map((f) => (
                  <div key={f.k}>
                    <dt className="label text-fog">{f.k}</dt>
                    <dd className="mt-1 font-semibold">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Journey */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="display text-[clamp(1.8rem,3.4vw,3rem)]">
                The <span className="serif text-volt">journey</span> so far
              </h3>
              <p className="label text-fog">Studio · Agency · Freelance · College</p>
            </div>
          </Reveal>
          <ol className="relative mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {JOURNEY.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.07} className="group relative flex flex-col rounded-[22px] bg-ink-2 p-6 ring-1 ring-white/[0.07] transition-colors duration-500 hover:bg-ink-3 md:p-7">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-volt" : "bg-fog-2"}`} aria-hidden="true" />
                  <span className="label text-fog">{j.when}</span>
                </div>
                <h4 className="display mt-6 text-[1.55rem]">{j.title}</h4>
                <p className="label mt-2 text-volt/90">{j.role}</p>
                <p className="mt-4 text-[0.96rem] leading-relaxed text-bone/70">{j.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
