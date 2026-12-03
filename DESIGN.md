---
name: Muhammad Musammil — Portfolio
description: Many worlds, one hand. A neutral ink-and-bone gallery that lets every project arrive in its own colours.
colors:
  ink: "#0b0b0c"
  ink-2: "#131315"
  ink-3: "#1c1c1f"
  fog: "#a3a3a8"
  fog-2: "#8a8a90"
  bone: "#efede6"
  bone-2: "#e4e1d8"
  stone: "#57564f"
  volt: "#d4ff3a"
typography:
  display:
    fontFamily: "Archivo Variable"
    fontWeight: 800
    fontStretch: "112–118%"
    letterSpacing: "-0.035em to -0.045em"
    lineHeight: 0.86–0.92
  serif:
    fontFamily: "Instrument Serif"
    fontStyle: italic
    use: "one word or phrase per heading"
  label:
    fontFamily: "JetBrains Mono Variable"
    fontSize: "0.75rem"
    letterSpacing: "0.06em"
    textTransform: uppercase
  body:
    fontFamily: "Archivo Variable"
    fontSize: "1rem–1.18rem"
    lineHeight: 1.6
spacing:
  gutter: "clamp(20px, 4.2vw, 64px)"
  section: "clamp(96px, 12vw, 176px)"
  max: "1440px"
rounded:
  pill: "999px"
  panel: "22–30px"
  card: "22–26px"
  frame: "14px (browser), 34px (phone)"
---

# Design system

## Creative north star: “Many worlds, one hand”

Every client site in this portfolio has its own design system — Zenith’s drawing set, GrowXpace’s
black-and-yellow stage, Vilayil’s monsoon greens, Poonkavanam’s poster colours, Mama Coco’s
brutalist cocoa, Aishwariyam’s wine and gold. The portfolio is the gallery that holds them, so its own
shell stays deliberately neutral — **Ink** and **Bone** with a single **Volt** accent — and each
featured project takes over its panel in its own palette.

The shell’s voice: heavy, wide Archivo for statements; one Instrument Serif italic word per heading for
warmth (*made*, *worlds*, *shipped*); JetBrains Mono for numbers, labels and metadata.

## Colour

- **Ink** `#0b0b0c` — the main ground. Hero, work, services, about, footer.
- **Bone** `#efede6` — the paper ground for the index and the method, to break the rhythm.
- **Volt** `#d4ff3a` — the one accent: primary buttons, the status dot, the italic word, the marquee
  band and the contact panel. Text on Volt is always Ink.
- **Fog / Fog 2 / Stone** — secondary text. Fog 2 is the faintest text allowed on Ink (≥ 4.5:1).

### Rules

- **Volt never sits as text on Bone.** On Bone it is only a fill (with Ink text) or an Ink pill.
- **Projects bring their own colours.** A project’s `theme` (bg, fg, accent, muted, onAccent) is used
  only inside its own panel, sheet header and cover, never in the shell.
- **One accent per view.** No second shell accent; gradients are limited to soft radial light behind
  the hero and behind device frames.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Hero / contact | Archivo 800, stretch 118%, −0.045em, 0.86 | `display-xl` |
| Section headings | Archivo 800, stretch 112%, −0.035em, 0.92 | `display` |
| The warm word | Instrument Serif italic | one per heading, in Volt on Ink |
| Labels, numbers | JetBrains Mono 500, 12px, uppercase, +0.06em | `label` |
| Body | Archivo 400–600, 16–19px, 1.6 | max 52–56ch |

## Layout

- Fluid gutter 20–64px, 1440px max, sections on a 96–176px rhythm.
- Section heads split: heading left (with a `(0n)` index label), lede right.
- Featured work is a stack of sticky panels (on screens ≥ 1024 × 720): each panel pins below the header
  10px lower than the one before, so the deck stays visible; earlier panels scale back and dim.
- The index is a ruled list: 2px Ink rule on top, hairlines between rows; hovering a row dims its
  siblings and shows a screenshot that follows the cursor.

## Components

- **Pill button with arrow disc** — Volt (primary), Ghost (outline on Ink), Ink and Ghost-ink on Bone.
  The arrow rotates −45° on hover. Minimum height 44px (52px default).
- **Device frames** — a browser frame with traffic lights and the real host name, and a phone frame
  with a notch. Screenshots are always real captures of the live site.
- **Project glyph** — for work without a public site: the project’s colours, its initials set huge,
  a faint grid and its status. Never a fake screenshot.
- **Project sheet** — a right-hand panel on desktop, a bottom sheet on phones, opened by
  `?project=<slug>`. Focus is trapped; Escape and Back close it.
- **Brief composer** — name, what you need (chips), a message; opens WhatsApp or email with the
  brief already written. Nothing is stored.

## Motion

- Ease: `cubic-bezier(0.16, 1, 0.3, 1)` everywhere.
- Headings rise line by line from behind a clip, once. The hero entrance is pure CSS so it plays from
  the prerendered HTML before JavaScript loads.
- The hero wall of screenshots rises from a 38° tilt to flat as you scroll; the rows drift sideways.
- Device frames and the “mm.” mark on the about card use gentle scroll parallax; the footer wordmark slides up.
- Wheel scrolling is smoothed with Lenis on desktop only.
- **Reduced motion:** no smoothing, no parallax, no marquee drift, no tilt; everything is shown in
  place.

## Accessibility

- Skip link, landmark sections with headings, `aria-current` on the active nav item.
- Every interactive target ≥ 44px; visible Volt focus ring (Ink on Bone).
- axe-core: 0 violations at desktop and phone widths.
