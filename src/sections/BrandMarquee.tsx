import { Sparkle } from "../components/icons";

const NAMES = [
  "Zenith Softworks",
  "GrowXpace",
  "Vilayil Gardens",
  "Poonkavanam",
  "Mama Coco",
  "Aishwariyam",
  "OpsPilot AI",
  "MEGHAM",
  "Malhar",
  "MISMA",
  "LifeDrop",
  "FITO",
];

function Track({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      className="marquee-track flex w-max animate-marquee items-center"
      style={{ ["--marquee-duration" as string]: "48s", animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex items-center" aria-hidden={copy === 1 ? "true" : undefined}>
          {NAMES.map((name) => (
            <li key={name} className="flex items-center">
              <span className="display whitespace-nowrap px-6 text-[clamp(1.6rem,3.6vw,3rem)] md:px-9">{name}</span>
              <Sparkle size={22} className="flex-none" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** A volt band of the names I’ve built for, between the hero and the work. */
export function BrandMarquee() {
  return (
    <section aria-label="Brands and products I have built for" className="relative z-10 -my-2 overflow-hidden py-6">
      <div className="-mx-4 -rotate-[1.6deg] bg-volt py-4 text-ink shadow-[0_20px_60px_-20px_rgb(212_255_58/0.35)] md:py-5">
        <Track />
      </div>
    </section>
  );
}
