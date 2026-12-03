import { ArrowUpRight } from "../components/icons";
import { Lines, Reveal } from "../components/motion";
import { SERVICES, STACK } from "../data/content";
import { PROJECTS } from "../data/projects";

const slugByName = Object.fromEntries(PROJECTS.map((p) => [p.name, p.slug]));

export function Services({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink section-y">
      <div className="frame">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <Reveal>
              <p className="label flex items-center gap-3 text-fog">
                <span className="text-volt">(03)</span> Services
              </p>
            </Reveal>
            <h2 id="services-title" className="display mt-5 text-[clamp(2.6rem,6.4vw,6.6rem)]">
              <Lines>
                <span>What I can</span>
                <span>
                  build <span className="serif text-volt">for you.</span>
                </span>
              </Lines>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-bone/75">
              From a five-page site for a local shop to a multi-tenant SaaS with AI in the loop. One person from the first conversation to the deploy, so nothing gets lost in hand-offs.
            </p>
          </Reveal>
        </div>

        <ol className="dim-list mt-14 border-t-2 border-bone md:mt-20">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.no} delay={i * 0.05} className="dim-item group border-b border-white/12">
              <div className="grid gap-5 py-8 md:grid-cols-[80px_minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8 md:py-12">
                <span className="label pt-2 text-fog transition-colors duration-300 group-hover:text-volt">{s.no}</span>
                <h3 className="display text-[clamp(1.9rem,3.8vw,3.4rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] md:group-hover:translate-x-3">
                  {s.title}
                </h3>
                <div>
                  <p className="max-w-[48ch] leading-relaxed text-bone/75">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Examples">
                    {s.proof.map((name) => (
                      <li key={name}>
                        <button
                          type="button"
                          onClick={() => onOpen(slugByName[name])}
                          aria-haspopup="dialog"
                          className="chip h-9 gap-1.5 px-3.5 text-fog transition-colors duration-300 hover:bg-bone hover:text-ink"
                        >
                          {name} <ArrowUpRight size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 md:mt-28">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="display text-[clamp(1.8rem,3.4vw,3rem)]">
                The <span className="serif text-volt">toolbox</span>
              </h3>
              <p className="label text-fog">Picked per project, not per habit</p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((g, i) => (
              <Reveal key={g.group} delay={(i % 3) * 0.06} className="rounded-[22px] bg-ink-2 p-6 ring-1 ring-white/[0.07] md:p-7">
                <p className="label text-volt">{g.group}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="text-[1.02rem] font-medium text-bone/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
