import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Github, LinkedIn, Mail, WhatsApp } from "../components/icons";
import { Lines, Reveal } from "../components/motion";
import { PROFILE, SOCIALS, mailLink, whatsappLink } from "../data/profile";

const NEEDS = ["Website", "Online store", "Web app / SaaS", "AI or automation", "Redesign", "Something else"] as const;

function composeBrief(name: string, needs: string[], message: string) {
  const lines = [`Hi Musammil, I’m ${name.trim() || "reaching out"} (via your portfolio).`];
  if (needs.length) lines.push(`I need: ${needs.join(", ")}.`);
  if (message.trim()) lines.push("", message.trim());
  return lines.join("\n");
}

export function Contact() {
  const [name, setName] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const toggle = (n: string) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  const send = (channel: "whatsapp" | "email") => (e?: FormEvent) => {
    e?.preventDefault();
    if (!needs.length && !message.trim()) {
      setError("Pick what you need or write a line about the project, so I can reply properly.");
      return;
    }
    setError("");
    const brief = composeBrief(name, needs, message);
    const url = channel === "whatsapp" ? whatsappLink(brief) : mailLink(`Project enquiry${name.trim() ? ` from ${name.trim()}` : ""}`, brief);
    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-bone relative bg-ink px-2 pb-2 md:px-3 md:pb-3">
      <div className="relative overflow-hidden rounded-[28px] bg-volt text-ink md:rounded-[40px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[15%] -top-[40%] h-[90%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),transparent)]" />
        <div className="frame relative py-[clamp(72px,10vw,150px)]">
          <Reveal>
            <p className="label flex items-center gap-3">
              <span className="rounded-full bg-ink px-2 py-0.5 text-volt">(06)</span> Contact
            </p>
          </Reveal>
          <h2 id="contact-title" className="display-xl mt-6 text-[clamp(2.9rem,8.4vw,9.2rem)]">
            <Lines>
              <span>Let’s build</span>
              <span>
                something <span className="serif">worth</span>
              </span>
              <span>shipping.</span>
            </Lines>
          </h2>

          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
            {/* Brief composer */}
            <Reveal>
              <form onSubmit={send("whatsapp")} noValidate className="rounded-[24px] bg-ink p-6 text-bone md:p-9" aria-describedby="brief-help">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="display text-[1.5rem] md:text-[1.8rem]">Write a quick brief</h3>
                  <span className="label hidden text-fog sm:block">~1 minute</span>
                </div>
                <p id="brief-help" className="mt-2 text-[0.95rem] text-fog">
                  It opens WhatsApp (or your email app) with the message already written. Nothing is stored here.
                </p>

                <label className="mt-8 block">
                  <span className="label text-fog">Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Your name or your company"
                    className="mt-2 h-14 w-full rounded-2xl bg-ink-3 px-5 text-[1.02rem] text-bone placeholder:text-fog-2 ring-1 ring-white/10 transition-shadow focus:outline-none focus:ring-2 focus:ring-volt"
                  />
                </label>

                <fieldset className="mt-6">
                  <legend className="label text-fog">I need</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {NEEDS.map((n) => {
                      const on = needs.includes(n);
                      return (
                        <button
                          key={n}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(n)}
                          className={`flex h-11 items-center gap-2 rounded-full px-4 text-[0.92rem] font-semibold transition-all duration-300 ${
                            on ? "bg-volt text-ink" : "text-bone/85 ring-1 ring-white/15 hover:ring-white/40"
                          }`}
                        >
                          {on && <Check size={15} />}
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="mt-6 block">
                  <span className="label text-fog">About the project</span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="What are you building, who is it for, and when do you need it?"
                    className="mt-2 w-full resize-y rounded-2xl bg-ink-3 px-5 py-4 text-[1.02rem] leading-relaxed text-bone placeholder:text-fog-2 ring-1 ring-white/10 transition-shadow focus:outline-none focus:ring-2 focus:ring-volt"
                  />
                </label>

                <p role="alert" aria-live="polite" className="mt-3 min-h-[1.5em] text-[0.92rem] text-[#ff9b85]">
                  {error}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button type="submit" className="btn">
                    <span>Send on WhatsApp</span>
                    <span className="btn__disc">
                      <WhatsApp size={18} />
                    </span>
                  </button>
                  <button type="button" onClick={send("email")} className="btn btn--ghost">
                    <span>Send by email</span>
                    <span className="btn__disc">
                      <Mail size={17} />
                    </span>
                  </button>
                </div>
              </form>
            </Reveal>

            {/* Direct lines */}
            <Reveal delay={0.1} className="flex flex-col">
              <p className="label">Or reach me directly</p>
              <ul className="mt-4 border-t-2 border-ink">
                <li className="flex items-center justify-between gap-4 border-b border-ink/20 py-5">
                  <a href={`mailto:${PROFILE.email}`} className="min-w-0">
                    <span className="label block text-ink/60">Email</span>
                    <span className="mt-1 block truncate text-[clamp(1.05rem,1.8vw,1.35rem)] font-bold">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="grid h-11 w-11 flex-none place-items-center rounded-full bg-ink text-volt transition-transform duration-300 hover:scale-105"
                  >
                    <span className="sr-only">{copied ? "Email copied" : "Copy email address"}</span>
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                </li>
                <li className="border-b border-ink/20">
                  <a
                    href={whatsappLink("Hi Musammil, I found your portfolio and would like to talk about a project.")}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="label block text-ink/60">WhatsApp</span>
                      <span className="mt-1 block text-[clamp(1.05rem,1.8vw,1.35rem)] font-bold">{PROFILE.whatsappDisplay}</span>
                    </span>
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-ink text-volt transition-transform duration-500 group-hover:rotate-[-45deg]">
                      <WhatsApp size={19} />
                    </span>
                  </a>
                </li>
                {SOCIALS.map((s) => (
                  <li key={s.label} className="border-b border-ink/20">
                    <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-5">
                      <span>
                        <span className="label block text-ink/60">{s.label}</span>
                        <span className="mt-1 block text-[clamp(1.05rem,1.8vw,1.35rem)] font-bold">{s.handle}</span>
                      </span>
                      <span className="grid h-11 w-11 flex-none place-items-center rounded-full ring-1 ring-ink/30 transition-all duration-500 group-hover:bg-ink group-hover:text-volt">
                        {s.label === "GitHub" ? <Github size={18} /> : s.label === "LinkedIn" ? <LinkedIn size={17} /> : <ArrowUpRight size={18} />}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2.5 text-[0.95rem] font-medium">
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
                Happy to talk in English or Malayalam.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
