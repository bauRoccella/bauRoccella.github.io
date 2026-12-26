---
name: Bautista Roccella Elizalde
description: A personal site read as a live RF spectrum analyzer: career signals streaming down a waterfall.
colors:
  analyzer-black: "#06080a"
  graticule: "#16262a"
  phosphor-white: "#e8f6f4"
  readout-dim: "#9cc4c0"
  noise-floor: "#5f8a86"
  carrier-teal: "#2ad1c9"
  marker-yellow: "#f2e85c"
  marker-yellow-lit: "#fff6a0"
  peak-red: "#ff5a36"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4.4vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  readout:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SF Mono, monospace"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SF Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 4.5vw, 4rem)"
  key-gap: "0.75rem"
  row: "0.85rem"
  band-top: "2rem"
  section-gap: "clamp(4rem, 9vw, 7rem)"
  measure: "66ch"
  band-max: "64rem"
  list-max: "50rem"
components:
  key:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.analyzer-black}"
    typography: "{typography.readout}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.2rem"
  key-hover:
    backgroundColor: "{colors.marker-yellow-lit}"
    textColor: "{colors.analyzer-black}"
  lang-key:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.analyzer-black}"
    typography: "{typography.label}"
    padding: "0.2rem 0.55rem"
  nav-link:
    textColor: "{colors.readout-dim}"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.carrier-teal}"
  carrier-label:
    backgroundColor: "{colors.analyzer-black}"
    textColor: "{colors.carrier-teal}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.55rem 0.4rem"
  carrier-label-near:
    textColor: "{colors.marker-yellow}"
  carrier-band:
    textColor: "{colors.phosphor-white}"
    width: "{spacing.band-max}"
  list-band:
    textColor: "{colors.phosphor-white}"
    width: "{spacing.list-max}"
  instrument-line:
    textColor: "{colors.carrier-teal}"
    typography: "{typography.readout}"
  state-live:
    textColor: "{colors.peak-red}"
    typography: "{typography.label}"
  state-done:
    textColor: "{colors.noise-floor}"
    typography: "{typography.label}"
  state-next:
    textColor: "{colors.carrier-teal}"
    typography: "{typography.label}"
---

# Design System: Bautista Roccella Elizalde

## Overview

**Creative North Star: "The Live Waterfall"**

The site is the screen of a spectrum analyzer of the kind used on 4G/5G sites. Every job and project is a carrier: a signal peak on a shared frequency axis, given a marker number, a start date, and an on-air state. The first viewport is a full-bleed waterfall streaming downward as ASCII density glyphs on analyzer black; everything below is a sequence of unboxed carrier bands, each opening with a frozen sweep of the spectrum and a marker line dropping from its peak to its heading, all over the analyzer's frequency graticule. The page reads as an instrument being operated, not a portfolio being browsed.

Density is high but legible: dark ground, thin teal hairlines, wide uppercase display caps for the things a person needs to read, monospace only where an instrument would print a value. Colour is never decoration; it is power. The heat ramp (teal, yellow, red-orange) means the same thing in the waterfall, in the frozen sweeps, in the bar fills, in the instrument lines and in the state words, so a visitor who learns it once in the hero reads it everywhere.

Motion is one continuous stream in the hero, paused off-screen and frozen under reduced motion; below the fold, sections wake once as they enter, carrier first, then marker, then numbers settling on damped springs.

**Key Characteristics:**
- Analyzer-black ground, colour reserved for the heat ramp.
- Wide (125%) heavy uppercase Archivo for names and headings; JetBrains Mono for values, markers, and instrument text.
- A ten-division vertical graticule repeats behind all content.
- Square corners everywhere; sections are unboxed bands on the ground, divided by hairlines, never panels.
- Primary actions are solid yellow keys, like hardware softkeys.
- Instrument vocabulary for state: MKR n, on air, closed, always, SPAN, PORT/CARR, REF, RATE, N, CH.

## Colors

A near-black instrument screen with cool phosphor neutrals and a three-stop heat ramp as the only chroma.

### Primary
- **Marker Yellow** (`marker-yellow`): the active marker. Solid fill of every primary action key, the hovered or nearest carrier label, the active carrier on each frozen sweep, the focus ring, text selection, highlighted figures (F1 scores, values in the dataset instrument line), the contact email, and margin notes.
- **Lit Marker Yellow** (`marker-yellow-lit`): hover state of yellow keys only.

### Secondary
- **Carrier Teal** (`carrier-teal`): the low and middle of the heat ramp. Carrier labels at rest, nav hover, row keys in definition lists, links inside readouts, instrument-line parameter names, the dataset traces, and the "always" state.

### Tertiary
- **Peak Red** (`peak-red`): the top of the ramp and the rarest colour. Marker triangles on sweeps, the dashed marker drop line from peak to heading, the triangle that opens each margin note, MKR numbers in meta lines, the on-air dot and on-air state word.

### Neutral
- **Analyzer Black** (`analyzer-black`): page ground, key text, and the translucent backplate (at 0.8 to 0.92 alpha) behind any text set over the waterfall.
- **Graticule** (`graticule`): every hairline: list-band top rules, row dividers, the background frequency grid, sweep grid lines, axis rule.
- **Phosphor White** (`phosphor-white`): headings and body text.
- **Readout Dim** (`readout-dim`): secondary text, meta lines, intro line, captions, nav at rest.
- **Noise Floor** (`noise-floor`): tertiary text, axis ticks, table column heads, closed state, the idle sweep trace.

### Named Rules
**The Power Is Colour Rule.** Teal, yellow and red-orange are reserved for signal level and state. Low or available is teal, active or actionable is yellow, live or peak is red-orange. No hue outside the ramp, and no ramp colour used as pure decoration.

**The Red Is Rare Rule.** Peak red marks only markers (sweep triangles, drop lines, note triangles, MKR numbers) and the live state; it is never a fill for a surface or a button.

## Typography

**Display Font:** Archivo Variable at 125% width (with Archivo, system-ui)
**Body Font:** Archivo Variable at 100% width
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, SF Mono)

**Character:** A wide, heavy grotesque shouts names and section titles in uppercase like a front-panel legend, while the monospace prints measured values the way an instrument does. The two never swap jobs.

### Hierarchy
- **Display** (800, clamp 2.6 to 6rem, 0.9): the hero name and the contact heading; uppercase, wide.
- **Headline** (800, clamp 1.9 to 3.4rem, 0.98): readout titles for each carrier; uppercase, balanced wrap.
- **Title** (800, clamp 1.6 to 2.4rem): titles of the smaller list readouts (other projects, stack, out of band).
- **Body** (400, 1.0625rem, 1.6): readout prose, held to a 66ch measure.
- **Readout** (mono 0.85rem): row keys, primary keys and sub-headings at 700; margin notes and the instrument header line (teal parameter names, yellow tabular values) at regular weight.
- **Label** (mono 400 to 700, 0.68 to 0.8rem): meta lines, carrier labels, axis dates, trace lane labels and hour axis, figure captions, footer.

### Named Rules
**The Instrument Prints In Mono Rule.** Dates, numbers, markers, state words, links-as-addresses and any instrument readout are monospace. Names, titles and prose are Archivo. Mono is never used for a paragraph of prose.

**The Wide Caps Rule.** Display, headline and title are always uppercase at 125% width and weight 800 with slightly negative tracking. Body text stays at 100% width.

## Layout

A full-bleed hero (100svh, clamped between 40rem and 68rem) holds the waterfall canvas edge to edge, with content pinned to its corners: identity top-left, an instrument readout block top-right, carrier labels at mid-height positioned by their frequency (`--f` as a fraction of width, alternating two heights), keys bottom-left, and a 1.75rem date axis along the bottom edge.

Below it, carrier bands stack in a single left-aligned column separated by the section gap, over a ten-column graticule drawn as 1px vertical lines at 10% intervals, offset by the gutter. Each band's spectrum strip runs the full content width so its carrier sits at the same frequency as in the hero; the heading, body and extras below are capped at band-max, prose at the 66ch measure. List bands (other signals, stack, out of band) cap at list-max and open on a 1px graticule top rule with band-top padding. Side padding is the fluid gutter throughout. Rows inside list readouts are a 9rem key column plus a flexible value column.

Responsive: under 900px the hero readout block hides and the AMPR results/illustration pair stacks. Under 760px the bar keeps only the language key, the hero becomes a flowing column (identity, carrier labels as a full-width list, keys as a 2x2 grid of full-width centred keys) with the canvas still behind it, the date axis hides, and rows collapse to one column. The dataset trace never scrolls horizontally: each lane is its own stretchable SVG with HTML labels, so it reflows to any width.

## Elevation & Depth

Flat. There is one surface, the analyzer-black ground; structure comes from hairline graticule rules and the background grid, not from raised fills. Text over the live waterfall sits on a translucent analyzer-black backplate instead of a shadow. The waterfall itself carries the only atmospheric depth: older rows fade toward the bottom of the screen.

### Shadow Vocabulary
- **Legibility halo** (`text-shadow: 0 0 28px #06080a, 0 0 8px #06080a`): the hero name over the waterfall only, a ground-coloured halo that knocks back glyphs behind letters.

### Named Rules
**The Backplate Not Shadow Rule.** Anything laid over live signal gets a translucent analyzer-black plate (0.8 to 0.92 alpha) and, if it is a carrier label, a 1px left rule in its state colour. No drop shadows, glows or raised fills anywhere else.

## Shapes

Square. Every key, label and image has 0px radius; the single round form is the on-air dot. Lines are 1px graticule hairlines, and sections are never boxed: carrier bands have no border, list bands have only a top rule, and the out-of-band band's top rule is the only dashed graticule line, marking content outside the band of work. Red-orange markers are drawn geometry: downward triangles on sweeps, a dashed vertical drop line from peak to heading, and a small right-pointing clip-path triangle opening each margin note. Carrier labels carry a 1px left rule rather than a box.

## Components

### Buttons (Keys)
Hardware softkeys: blunt, bright, unmistakable.
- **Shape:** square (0px).
- **Primary:** solid marker yellow fill, analyzer-black mono bold text, 0.75rem by 1.2rem padding; no glow, ring or shadow.
- **Hover / Focus:** fill lifts to lit marker yellow and the key rises 2px over 180ms on an expo-out curve; active returns to rest. Focus is the global 2px marker-yellow outline at 3px offset.
- **Language key:** the same yellow treatment shrunk into the top bar.
- **Phone:** keys form a 2x2 grid, each full cell width with centred text.

### Chips (State words)
- **Style:** mono bold word preceded by a 0.5rem square outlined in currentColor.
- **State:** on air is peak red with a filled round dot; closed is noise floor; always is carrier teal.

### Carrier Band (section container)
- **Container:** none. No fill, no border, no padding box; the band sits directly on the ground over the graticule.
- **Anatomy:** a full-width frozen sweep of the whole spectrum (idle trace in noise floor, this section's carrier drawn in marker yellow with a red marker triangle at its peak), a 1.5rem dashed peak-red drop line falling from that peak toward the heading, the uppercase headline, a mono meta line (MKR n in red, role, dates and place, state) closed by a hairline, body prose at the measure, and a yellow margin note opened by a small red triangle.

### List Band
- **Container:** max list-max, 1px graticule top rule (dashed for out of band), band-top padding; title underlined by a hairline.
- **Rows:** a 9rem mono-bold teal key column and a value column, hairline between rows; education rows put the Archivo name left and mono dates right.

### Navigation
- **Style:** fixed top bar on a near-opaque analyzer-black gradient with a graticule bottom rule; name in mono 600 at left, section links in mono readout-dim at right, teal on hover over 150ms, ending in the yellow language key. On phones only the name and language key remain.

### Carrier Label (signature)
Mono link set over the waterfall at its carrier's frequency: dim "MKR n" above the bold carrier name, teal with a 1px teal left rule on a black backplate. The label nearest the cursor, or hovered or focused, turns marker yellow and lifts 0.5rem. Live carriers append a red dot. Clicking jumps to the matching readout.

### Waterfall (signature)
Canvas of monospace density glyphs (` .·:-=+*#%@`) on a ~11 by 16px cell grid (9 by 14 under 700px), new rows entering at the top at ~26fps. Glyph colour follows the heat ramp in four buckets (faint teal, teal, yellow, red-orange). Carriers are Gaussian peaks with shoulders over a drifting noise floor; the pointer adds a local rise under the cursor. Fully populated on first paint; stops off-screen, on hidden tabs and under reduced motion.

### ASCII Illustrations

No photographs. Hardware is drawn as monospace box-drawing art (`AmprArt.astro`, generated by a script so every line has the same column count): a breaker panel with its main meter, and a Raspberry Pi board. Frames in noise floor, components in carrier teal, the meter display and GPIO header in marker yellow, power LEDs in peak red. The art scales with its figure through a container query (`min(0.8rem, 5.2cqw)` for ~31 columns). Motion is minimal and real: LEDs blink on a stepped cycle, and the meter cycles real aggregate readings from the dataset trace once per second. Under reduced motion both stay still.

The three closing list bands carry the same kind of drawing beside their rows (`SectionArt.astro`, 29 columns, a 46rem/19rem two-column grid that stacks under 900px): a film strip with a DAY 12 title card over a moving stereo L/R wave (other signals), a server rack with one unit per technology whose LEDs blink and load bars shift (stack), and a loaded barbell, a gamepad and a microphone with pulsing sound waves (out of band). Motion here is ambient and slow; reduced motion freezes it.

### Data readouts
- **Bar table:** mono rows on graticule hairlines; values in marker yellow, tabular, with a thin teal-to-yellow gradient bar that grows from the right as the panel wakes.
- **Instrument line:** a single mono header line between hairlines, set like analyzer parameters (SPAN 49 d · RATE 10 Hz · N 42.252.450 · CH 5): parameter names in teal, values in yellow, tabular figures.
- **Trace:** one stretchable SVG per lane (3.75rem tall, hairline baseline, dashed hour rules), teal ink with the microwave lane in yellow; lane labels and the hour axis are HTML mono text, so nothing scales or scrolls.

## Do's and Don'ts

### Do:
- **Do** treat every new piece of work as a carrier: give it a frequency position, a marker number, a start date and a state from the instrument vocabulary.
- **Do** keep the ten-division graticule running behind content sections, and let sections sit unboxed on the ground.
- **Do** use marker yellow for the one actionable or active thing in a region, teal for available, red-orange only for markers and live state.
- **Do** set values, dates and markers in JetBrains Mono and names and titles in wide 800 uppercase Archivo.
- **Do** put text that sits over the waterfall on a translucent analyzer-black backplate.
- **Do** make motion wake once along the axis (carrier, then marker, then numbers) and freeze cleanly under reduced motion.
- **Do** show real measured numbers as instrument readings (parameter name, value); the instrument only displays what was measured.

### Don't:
- **Don't** introduce a hue outside the heat ramp, including for links, success or error states.
- **Don't** box sections into cards or panels, or add fills, glows or drop shadows; the only round form is the on-air dot.
- **Don't** set prose paragraphs in monospace or values and dates in Archivo.
- **Don't** fall back to a name over a grid of project cards with decorative particles; projects are carriers on the axis.
- **Don't** animate the waterfall or wake sequences when the visitor prefers reduced motion or the hero is off-screen.
