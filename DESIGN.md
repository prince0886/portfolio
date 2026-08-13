# DESIGN.md — Prince Kumar, portfolio

## Scene

A recruiter has forty minutes and eleven candidates. They open this on a laptop in an office at
2pm. They need the shape of the person in twenty seconds and a reason to click GitHub. Nothing
here is allowed to make them scroll to find out something a line of text could have told them.

That sentence forces **short** (one sitting, no exploration required) and it forces the split: a
**dark field** for the two things they must not miss — who this is, and what he built — and a
**paper sheet** for the detail they'll only read if the top half earned it.

## Aesthetic lane

**A product sheet on top, a printed specimen sheet below.** The dark half is matched to the
reference the site was briefed against: near-black field, cyan accent, tile-and-label facts,
two-up project cards with drawn covers. The light half is hairline rules, margin-set headings and
a strict measure.

Explicitly not: a stack of centred hero sections, cream-and-serif editorial, or decoration that
isn't carrying information.

## Structure — the idea that carries it

**A header, a fact strip, work cards, then margin-set sections.**

1. **Header** — the claim, in one sentence, at 60px. Sub-line, then four real buttons. A recruiter
   who reads nothing else has the role, the voice and every link within one screen.
2. **Fact strip** — four cells across one rule: *Seeking · Latest work · Education · Graduated
   from*. Each is a 68px tile, a mono label and a value. This is the twenty-second answer, and it
   is adapted from the reference the site was briefed against. The tiles carry glyphs and
   monograms rather than company logos — inventing a logo for someone else's brand is a
   fabrication, and a monogram is honest.
3. **Selected work** — four cards, two up, still in the dark field: a drawn cover, the title, a
   mono meta line, then an *Outcomes* pair. Matched to the reference. The covers are hand-drawn
   inline SVG rather than screenshots — they explain the mechanism (a knight's move over a live
   socket, a cache lane hitting and missing, an inbox compressing to three lines, keys hashed
   across nodes) and cost nothing to load. Two light fields and two dark ones, alternating, so the
   grid has the same rhythm as the reference.
4. **The rest** — heading in the left margin, content beside it, separated by a hairline spine that
   runs unbroken from the first section to the last. The vertical padding lives inside the columns
   rather than on the section, which is the only way that rule stays continuous.

The page is therefore in two halves: a dark field that carries identity and work, and a paper sheet
that carries the detail. One cyan hue spans both — bright on the dark, darkened on the paper so it
clears 4.5:1.

Below 860px the sections stack, the spine disappears, and the fact strip goes two-up, then one-up
under 560px.

## Colour — strategy: Restrained, one committed spot

One hue — cyan — carried across both halves at the weight each background can hold.

Dark half (scoped to `.band`, matched to the reference):

```
--b-bg    #151515   field
--b-fg    #ffffff   primary text
--b-dim   #9c9c9c   secondary text     — 7.0:1
--b-label #8f8f8f   mono micro labels  — 5.8:1
--b-cyan  #5bc8e9   the accent         — 9.9:1
```

Light half:

```
--paper   oklch(0.988 0.002 230)  page
--field   oklch(0.960 0.005 230)  close band, row hover
--rule    oklch(0.885 0.006 230)  hairlines
--ink     oklch(0.205 0.012 230)  primary text        — 16.4:1
--ink-2   oklch(0.455 0.011 230)  secondary text      —  7.5:1
--ink-3   oklch(0.500 0.011 230)  micro labels ≥10px  —  5.6:1 (and ≥4.5:1 on --field)
--flame   oklch(0.505 0.128 228)  the accent          —  6.4:1
--flame-t oklch(0.955 0.022 228)  highlight tint
```

`--flame` is the same hue as `--b-cyan`, dropped in lightness until it clears 4.5:1 on paper —
bright cyan is unreadable on white, and two different accents would read as two different sites.
Light-half neutrals carry a 0.002–0.012 chroma toward that hue for the same reason.

Per-card cover fields (pale blue, indigo, mint-white, near-black) alternate light and dark to give
the grid the reference's rhythm. They are scoped to the artwork and never leak into UI chrome.

## Type — one family, committed contrast

**Archivo** (variable, `wdth` 62–125, `wght` 300–800) for everything, plus **Martian Mono** for
micro-labels and metadata only.

One family across two registers beats a timid display-plus-body pair. The claim runs at 46px /
weight 400 with `wdth` 104; body sits at 100% / 400; monograms in the fact tiles are 700 at
`wdth` 94.

The reference's own headline face could not be identified with confidence, so it was not guessed
at. Archivo is the nearest grotesque that the rest of the page can also be set in.

Reflex picks (Inter, Space Grotesk, DM Sans, IBM Plex, Instrument, Fraunces) were rejected as
training-data defaults. Archivo is a grotesque built for small sizes and dense setting, which is
exactly what a specimen sheet asks for.

Scale is modular at 1.25. Prose capped at 62ch.

## Motion

Almost none, and that is the point — over-animation is a tell. One staggered rise on load, and
link/row states that respond in 180–220ms. No scroll-triggered reveals below the fold: content is
in the DOM and painted, always. `prefers-reduced-motion` removes the load stagger entirely.

## Length

Five sections plus the work grid — roughly a quarter of a recruiter's patience. Every number is embedded in the
sentence that earns it rather than parked in a statistics wall. Anything that needed a photograph
to justify itself was cut instead of padded with stock imagery.

## Bans observed

No gradient text, no glass, no side-stripe borders, no uppercase eyebrow above every section, no
numbered section scaffolding, no hero-metric template, no emoji icons, no stock photography
standing in for a life, and no invented company logos — monograms instead.

Cards *are* used, against the usual advice, because the reference is a card layout and the covers
carry real information. They earn the affordance; they aren't icon-heading-text filler.
