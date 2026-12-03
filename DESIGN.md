---
name: Teaching Practice Portfolio — CDTI Frosted-Tile
description: A sunlit CDTI glass-block facade. Real practicum evidence sits behind and between stepped frosted tiles backlit in the school's blue, sky, and gold.
colors:
  navy: "#0e2a5c"
  cobalt: "#1652b8"
  accent: "#1652b8"
  sky: "#3498f0"
  ice: "#dcebff"
  gold: "#f0b429"
  gold-soft: "#fff4d1"
  gold-ink: "#8f6000"
  canvas: "#f7f9fc"
  canvas-tint: "#eef3fa"
  pane-solid: "#fcfdfe"
  ink: "#0b1f44"
  ink-2: "#334e73"
  ink-3: "#526c8f"
  pane: "rgba(255, 255, 255, 0.78)"
  pane-strong: "rgba(255, 255, 255, 0.92)"
  pane-quiet: "rgba(255, 255, 255, 0.56)"
  pane-clear: "rgba(255, 255, 255, 0.58)"
  pane-clear-hover: "rgba(255, 255, 255, 0.74)"
  hairline: "rgba(14, 42, 92, 0.1)"
  hairline-strong: "rgba(22, 82, 184, 0.34)"
  grid-line: "rgba(14, 42, 92, 0.05)"
  tile-border: "rgba(255, 255, 255, 0.5)"
  tile-specular: "rgba(255, 255, 255, 0.68)"
  tile-shade: "rgba(14, 42, 92, 0.08)"
  footer-ground: "#0b1f44"
  wipe-gold: "#c99520"
  dark-canvas: "#071226"
  dark-canvas-tint: "#0c1b36"
  dark-pane-solid: "#0f2142"
  dark-ink: "#f2f6fc"
  dark-ink-2: "#c2d4ee"
  dark-ink-3: "#93accd"
  dark-accent: "#7cc0f8"
  dark-cobalt: "#1e5fcc"
  dark-ice: "#1a3666"
  dark-gold-ink: "#f6cf68"
  dark-gold-soft: "rgba(240, 180, 41, 0.16)"
  dark-pane: "rgba(13, 29, 58, 0.72)"
  dark-pane-strong: "rgba(11, 25, 51, 0.9)"
  dark-pane-quiet: "rgba(13, 29, 58, 0.48)"
  dark-pane-clear: "rgba(13, 29, 58, 0.55)"
  dark-pane-clear-hover: "rgba(18, 39, 76, 0.72)"
  dark-hairline: "rgba(186, 224, 255, 0.14)"
  dark-hairline-strong: "rgba(124, 192, 248, 0.42)"
  dark-grid-line: "rgba(186, 224, 255, 0.05)"
  dark-footer-ground: "#050d1d"
  meeting-teal: "#0d9488"
typography:
  display:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.25
  subtitle:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Noto Sans Thai, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  coord:
    fontFamily: "VCR OSD Mono, Noto Sans Thai, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.06em"
    fontFeature: "tnum"
    fontVariation: "\"wdth\" 87.5"
rounded:
  tile: "3px"
  focus: "6px"
  control: "12px"
  card: "16px"
  portrait-inner: "1.1rem"
  portrait: "1.6rem"
  pane: "24px"
  facade: "2rem"
  pill: "9999px"
spacing:
  gutter-phone: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  card-gap: "20px"
  pane-pad: "28px"
  pane-pad-wide: "36px"
  facade-pad: "40px"
  facade-pad-hero: "56px"
  section: "80px"
  section-wide: "96px"
  course-tile: "72px"
  course-tile-phone: "44px"
  title-min: "12rem"
  hit-target: "44px"
  roadmap-block: "40px"
  roadmap-node: "18px"
  roadmap-orb: "26px"
  roadmap-track: "6px"
  roadmap-track-x-phone: "22px"
  seal: "52px"
  archive-course-tile: "30px"
  archive-course-tile-phone: "22px"
  archive-band: "11rem"
  archive-band-wide: "10rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "#ffffff"
  button-primary-dark:
    backgroundColor: "{colors.dark-cobalt}"
    textColor: "#ffffff"
  button-glass:
    backgroundColor: "{colors.pane}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    height: "44px"
  button-glass-hover:
    backgroundColor: "{colors.pane-strong}"
    textColor: "{colors.ink}"
  glass-pane:
    backgroundColor: "{colors.pane}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "{spacing.pane-pad}"
  glass-pane-interactive-hover:
    backgroundColor: "{colors.pane-strong}"
    textColor: "{colors.ink}"
  glass-pane-clear:
    backgroundColor: "{colors.pane-clear}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "{spacing.pane-pad}"
  glass-pane-clear-hover:
    backgroundColor: "{colors.pane-clear-hover}"
    textColor: "{colors.ink}"
  glass-pane-clear-dark:
    backgroundColor: "{colors.dark-pane-clear}"
    textColor: "{colors.dark-ink}"
  glass-pane-clear-dark-hover:
    backgroundColor: "{colors.dark-pane-clear-hover}"
    textColor: "{colors.dark-ink}"
  glass-pane-quiet:
    backgroundColor: "{colors.pane-quiet}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.pane}"
    padding: "{spacing.facade-pad}"
  chip-outline:
    backgroundColor: "{colors.pane-quiet}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 14px"
    height: "32px"
  chip-outline-gold:
    backgroundColor: "{colors.gold-soft}"
    textColor: "{colors.gold-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 14px"
  coord-label:
    textColor: "{colors.ink-3}"
    typography: "{typography.coord}"
  coord-plate:
    backgroundColor: "{colors.pane-strong}"
    textColor: "{colors.ink-2}"
    typography: "{typography.coord}"
    rounded: "{rounded.pill}"
    padding: "5.6px 13.6px"
  evidence-course-tile:
    rounded: "{rounded.tile}"
    size: "{spacing.course-tile}"
  evidence-course-tile-phone:
    rounded: "{rounded.tile}"
    size: "{spacing.course-tile-phone}"
  archive-field:
    height: "{spacing.archive-band}"
  archive-field-wide:
    height: "{spacing.archive-band-wide}"
  archive-course-tile:
    rounded: "{rounded.tile}"
    size: "{spacing.archive-course-tile}"
  archive-course-tile-phone:
    rounded: "{rounded.tile}"
    size: "{spacing.archive-course-tile-phone}"
  nav-link-active:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "40px"
  portrait-frame:
    backgroundColor: "{colors.pane}"
    rounded: "{rounded.portrait}"
    padding: "10px"
  glass-tile:
    rounded: "{rounded.tile}"
  footer-chip:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  route-wipe-panel:
    backgroundColor: "{colors.navy}"
    height: "100vh"
  eval-seal:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.gold}"
    rounded: "{rounded.pill}"
    size: "{spacing.seal}"
  roadmap-card:
    backgroundColor: "{colors.pane}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "24px 28px"
  roadmap-track:
    backgroundColor: "{colors.pane-strong}"
    rounded: "{rounded.pill}"
    width: "{spacing.roadmap-track}"
  roadmap-node:
    backgroundColor: "{colors.pane-strong}"
    rounded: "{rounded.pill}"
    size: "{spacing.roadmap-node}"
  roadmap-node-lit:
    backgroundColor: "{colors.gold}"
    rounded: "{rounded.pill}"
    size: "{spacing.roadmap-node}"
  roadmap-orb:
    backgroundColor: "{colors.gold}"
    rounded: "{rounded.pill}"
    size: "{spacing.roadmap-orb}"
  roadmap-year:
    textColor: "{colors.accent}"
    typography: "{typography.display}"
  roadmap-block:
    rounded: "{rounded.tile}"
    height: "{spacing.roadmap-block}"
  hit-44:
    height: "{spacing.hit-target}"
    width: "{spacing.hit-target}"
---

# Design System: Teaching Practice Portfolio — CDTI Frosted-Tile

## Overview

**Creative North Star: "The Sunlit Glass-Block Facade"**

The portfolio is built like a CDTI glass-block facade in daylight. A pale ice-alabaster ground is ruled by a fixed 1px hairline column grid that fades down the page. On the hero and on every page banner, square frosted tiles step up from the lower corners. Behind them sits a luminous field of cobalt, sky, ice, and Chitralada gold, so colour always reads as light coming *through* glass and never as paint on top of it. Real evidence (portraits, timetables, Drive PDFs, the live teaching log) rests in frosted panes in front of that facade.

The system is for university supervisors and a mentor teacher who check evidence on a phone or a laptop. So the glass stays calm and the reading surfaces stay crisp. Ambition shows in the facade, the portrait bevel, and the light that follows the pointer. On the Operate routes (teaching log, lesson plans, schedule, evaluation) it shows as precision: tabular coordinates, hairline-divided cells, and numbers that count to their value.

This world replaced the earlier "Daylight Glazier Archive" rendition, which had a single diffuse mosaic, Prompt-only labels, and generic rounded panes. It is not a seeded catalog world, so this file carries no `world:` provenance. It rejects both the uniform student-portfolio card grid and dark neon glass theatre. Light and dark themes both ship, driven by one set of semantic tokens.

**Key Characteristics:**
- Ice-alabaster `canvas` ruled by a fixed 1px `grid-line` column grid (4 columns on phones, 12 from 640px) that fades downward.
- Stepped 3px-cornered frosted tiles over a backlit CDTI colour field, on a 12-column hero facade and a 24-column banner facade. Below the hero, an evidence field puts light and a short glass course behind the evidence zones too.
- Readability veils that clear the reading zone while the rest of the facade keeps glowing.
- VCR OSD Mono uppercase coordinate labels and codes on bottom baselines: the only uppercase voice in the system, and the type-side echo of the 8-bit pixel field.
- Full-perimeter hairlines, frosted blur, specular top rims, and diffuse navy-tinted shadows, never hard offsets.
- One expo-out motion grammar: settle, reveal, count-up, and pointer backlight. It is extended by a depth layer: route wipe, theme sweep, facade assembly, 3D tilt, flip grids, scroll parallax, and a lit history roadmap. All of it switches off under reduced motion.

## Colors

The palette is Chitralada Technology Institute's royal blue, sky, and gold, set as light behind glass over a cool ice ground. Every colour is a CSS custom property in `src/app/globals.css`, mirrored in the contrast-tested table in `src/lib/design-tokens.ts`. The `.dark` class swaps the values in place.

### Primary
- **Royal Navy** (`navy`): Solid actions (primary button, active nav pill, icon plinths on banners), the hero headline's first line through `ink`, and the footer ground's family. It stays navy in both themes. In dark mode, solid actions move to `dark-cobalt`.
- **CDTI Cobalt** (`cobalt` / `accent`): Hover state for primary actions, the active link colour, the third line of the hero headline, selection, and focus rings. In dark mode, `accent` becomes **Ice Signal** (`dark-accent`) so it holds contrast on midnight panes.

### Secondary
- **Cerulean Sky** (`sky`): The main light in the backlit field, the pointer spotlight on sky-toned panes, status dots, and footer icons.
- **Ice** (`ice`): The pale end of the backlit field and the resting fill of directory icon wells. It becomes `dark-ice` in dark mode.

### Tertiary
- **Chitralada Gold** (`gold`): The warm light in the lower-right of the facade, gold-tinted tiles, the gold spotlight tone, footer headings, and the dark-mode focus ring. **Gold Soft** (`gold-soft`) fills gold chips and plinths. Any text on a gold surface uses **Gold Ink** (`gold-ink`, or `dark-gold-ink` in dark mode).

### Neutral
- **Ice-Alabaster Canvas** (`canvas`) and **Canvas Tint** (`canvas-tint`): The page ground, scrollbar track, and table wells. Two faint radial glows sit over the ground, sky top-left and gold top-right.
- **Navy Ink ramp** (`ink`, `ink-2`, `ink-3`): Headings, body, then metadata and coordinates. All three pass 4.5:1 on `pane-solid`, and the token tests guard that.
- **Frost** (`pane`, `pane-strong`, `pane-quiet`): Resting, hovered or scrolled, and quiet-state glass fills.
- **Clear Frost** (`pane-clear`, hover `pane-clear-hover`; in dark mode `dark-pane-clear` and `dark-pane-clear-hover`): A thinner frost used *only* for panes over an `EvidenceField`, so the light and glass behind them read through. Ink still clears AA on the pale field.
- **Hairlines** (`hairline`, `hairline-strong`, `grid-line`): Full-perimeter pane borders, hover borders and outline chips, and the architectural column grid.
- **Midnight set** (`dark-*`): The dark-mode values of the same semantic roles. The ground is `dark-canvas` and the frost is navy glass (`dark-pane`). Hairlines are ice-tinted (`dark-hairline`).

### Documented exceptions
- **Photo and modal scrims.** Literal navy scrims (`#0b1f44`, `#08152e`, and `#0e2a5c` at /85) appear only over photographs (gallery and school captions, the schedule zoom badge) and behind the image lightbox and the PDF modal. They must not invert in dark mode, so they stay literal and are not themed tokens.
- **Route-wipe gold foot.** `wipe-gold` is a literal colour used only at the gold foot of the route-wipe panels' gradient (navy, then cobalt, then wipe-gold). It is deeper than `gold`, so the panels end in warm glass rather than a flat yellow band.
- **Activity categories.** The teaching log's category colours (teaching, prep, activity, meeting `meeting-teal`, holiday, other) live in `CATEGORY_META` in `src/lib/teaching-log-parser.ts`, with paired dark variants. They are data colours for dots, pills, and bars only.

**The Light-Behind-Glass Rule.** Saturated cobalt, sky, and gold appear as backlit fields, tile tints, spotlights, and small status marks. They are never large flat panels behind reading text. Reading surfaces stay frosted `pane` with `ink` text. The rule holds below the hero as well: evidence zones (the home directory, galleries, the weekly photo archive, lesson plans) sit on an `EvidenceField` (the weekly archive holds one inside its own pane), so their frosted panes always have real light behind them to frost. Those panes use Clear Frost so the light shows through.

**The Semantic Token Rule.** Components use the semantic tokens (`ink`, `pane`, `hairline`, `accent`, and so on) so dark mode follows automatically. The only literal hex values allowed are the documented scrims and category colours.

## Typography

**Display and Body Font:** Noto Sans Thai (Thai + Latin, weights 300–800, `--font-noto-thai` via next/font)
**Coordinate Font:** VCR OSD Mono (Latin only, one weight, self-hosted at `public/fonts/VCR_OSD_MONO.ttf`; Thai inside a coordinate falls back to Noto Sans Thai)

**Character:** One family, Noto Sans Thai, carries every Thai and Latin word, so headings at 800 and prose at 400 read as one voice. VCR OSD Mono is the 8-bit annotation on the facade: course codes, week numbers, spine labels and coordinates. It has one weight, so coordinate rules set `font-weight: 400` and `font-synthesis: none`, because a synthesised bold smears pixel glyphs.

### Hierarchy
- **Display** (`display`; 800, 2rem on phones, 3rem at sm, 3.6rem at lg; leading 1.2; tracking -0.015em): Home hero headline only. It is set as three stacked lines whose luminance steps from `ink` to `ink`/80 to `accent`. Leading 1.2 and tracking -0.015em are the system values for Thai lines, because Thai stacked marks need the room. Leading 1.08 and tracking -0.03em are reserved for Latin-only display lines.
- **Headline** (`headline`; 800, 1.875rem rising to 2.25rem; leading 1.22): Page banner `h1` on every inner route.
- **Title** (`title`; 700, 1.5rem rising to 1.875rem; leading 1.25): Section `h2` headings.
- **Subtitle** (`subtitle`; 700, 1.25rem rising to 1.5rem; leading 1.3): Featured pane `h3`. Compact directory cells use 1rem at leading 1.35.
- **Body** (`body`; 400, 1rem rising to 1.125rem in the hero; leading 1.625; max 65ch): Intros, descriptions, and reflections. Supporting text drops to 0.875rem or 0.75rem in `ink-3`.
- **Label** (`label`; Noto Sans Thai 600, 0.8125rem–1rem): Buttons, chips, nav links, and inline link affordances.
- **Coordinate** (`coord`; VCR OSD Mono 400, 0.6875rem, tracking 0.06em, uppercase, tabular, `ink-3`): Bottom-baseline metadata such as `SEMESTER 1–2 / 2569 · W01–W48 · CDTI · BANGKOK`. Items are separated by a 6px outlined square at 50% opacity.

**The Heading Speaks Alone Rule.** Headings never carry an uppercase kicker or eyebrow label above them. Hierarchy comes from scale, weight, luminance, and spacing alone. Chips, status pills, and badges come *after* their heading, never above it. This holds on the home bento, the evaluation cards, and the teaching-log day pane alike.

**The Coordinate Baseline Rule.** Uppercase belongs only to `coord` labels, and coordinates sit on the *bottom* edge of a facade or pane. They hold real metadata (semester, week range, year, place, course). Never move them above a heading. When a coordinate row sits over facade glass (the hero and every banner), it goes on a `coord-plate`: a frosted `pane-strong` pill with a hairline border, 12px blur, and `ink-2` text, so 11px labels clear 4.5:1 and stay clear of tile seams. On plain panes the row stays bare in `ink-3`.

**The Tabular Rule.** Every date, week code (`W01`–`W48`), booklet index, phone number, and KPI uses `tabular-nums`.

## Layout

Pages sit in a centred 1280px container (`max-w-7xl`) with `gutter-phone`, `gutter-tablet` (from 640px), and `gutter-desktop` (from 1024px) side padding. A fixed `body::before` grid draws 1px `grid-line` columns aligned to that container: 4 columns on phones and 12 from 640px, capped at 1216px wide. It fades from full strength to transparent down the viewport.

- **Hero facade (home, research):** A full-width `facade` frame on a 12-column grid. Copy takes the left 7 columns. The portrait in its bevel frame sits in the right 5, seated on the lower-right steps, and the coordinate row spans all 12 at the bottom. Phones stack the portrait first, then the headline and copy. Tile profile: 12 columns × 5 rows stepping 4-4-3-3-2-2-1-1-1-2-3-3, so the upper right stays open. Phones use 6 columns (4-3-2-1-2-3). Research uses the same facade with a centred veil.
- **Phone hero course:** Below 640px, a 6-column × 2-row lit glass course rises from the lower right behind the portrait's lower edge. It has three tiles: gold on top, then clear and gold below. It has its own gold and sky light behind it. The tile count is capped by the phone blur budget: the staircase plus this course must stay at or under 18 blurred tiles, and `tests/facade-budget.test.ts` enforces that. It sits *above* the veil, because it only crosses the portrait band and never crosses text. This keeps the facade visible in the phone's first viewport.
- **Evidence zones:** The home directory, home galleries, and lesson plans each sit in a `relative isolate` section over an `EvidenceField`. The field sits at `inset-x-0` on the content column, never wider than the container, and ends at `bottom-6` inside the zone so no light reaches below the panes. A stepped glass course rises from one side (`course-tile` blocks, `course-tile-phone` on phones) and reads through the panes above it, which use Clear Frost. The teaching log's weekly photo archive is different: it holds an `archive-field` *inside* its own pane, in the header band.
- **Lesson-plan rows:** Each cell is a wrapping row. The title block has a `title-min` minimum width, and the actions push right with `ml-auto`, so on narrow phones the actions drop below the title instead of crushing it.
- **Banner facade (inner routes):** `PageBanner` is a short band with a 24-column × 3-row tile profile that dips through the middle, 12 columns on phones. It carries only the `headline` and the description (60ch). Each route passes its own evidence (`src/components/RouteEvidence.tsx`), so no two routes open alike:
  - `/schedule`: the teaching week as glass blocks (`WeekGrid`), five days by eight periods with the lunch break as a gap. Cells are tinted by time of day, sky in the morning to gold by period 8, and claim no lessons. A pointer lights a cell in steps. The real timetable stays in the section below, not in the header.
  - `/lesson-plans`: a course register (`CourseRegister`) listing every course taught by code (VCR OSD Mono), with its name, semester and status (sky = plans published, gold = กำลังพัฒนา). Each row jumps to that course.
    - Below the header, the page divides by semester with a `SemesterRule` (heading on a hairline).
    - Every course block opens with the same `CourseHead`: code, then name.
    - The published course carries its shelf of glass spines (`PlanShelf`) beside its head.
    - A course still being written is a dashed `plan-draft` slot with a gold status and an empty ghost shelf, hidden on phones. It is never an icon-tile placeholder.
  - `/evaluation`: the two evaluator seals (`EvaluatorSeals`).
  - `/teaching-log`: one glass cell per practicum week, lit by semester where a photo folder exists (`WeekStrip`).
  - `/profile`: no band. The student card is the header, the name is the h1, and details are a `dl` record, not cards.
  - Text evidence over facade tiles sits on a `banner-plate` frost.
- **Evidence directory (home):** A 7/5 split of two featured spotlight panes, then one glass panel cut into five hairline-divided cells (1 column, then 2 at sm, then 5 at lg).
- **Rhythm:** Sections are `section` apart, or `section-wide` from 640px. Cards are `card-gap` apart. Panes pad `pane-pad`, or `pane-pad-wide` from 640px. Facades pad 24px, then `facade-pad`, then `facade-pad-hero` at lg.
- **Operate routes:** `/teaching-log` keeps its calendar and day-inspector working pattern. It stacks to one column at 390px with no horizontal overflow.

**The Stepped Facade Rule.** Tiles always rise from the lower corners and leave the reading zone open. Banners use the denser 24-column grid so tiles stay square inside a short band.

## Elevation & Depth

Depth comes from frosted layers, not offsets. Panes blur what is behind them (`blur(20px) saturate(145%)`; strong panes use 24px / 150%; quiet panes use 14px / 120%; clear panes over evidence fields use 22px / 165%). They carry a full 1px `hairline` border and a specular inset top rim, and they cast a diffuse navy-tinted ambient shadow. The facade adds a layer order: backlit field, then facade grid, then drifting tiles, then pointer light, then readability veil, then content.

### Shadow Vocabulary
- **Pane rest** (`--shadow-pane`): The standard frosted container.
- **Pane hover** (`--shadow-pane-hover`): Interactive panes on hover, with a cobalt-tinted bloom and a -2px lift.
- **Quiet** (`--shadow-quiet`): Upcoming and in-development panes.
- **Tile bevel** (`inset 1.5px 1.5px 0 tile-specular, inset -1.5px -1.5px 4px tile-shade, tile-drop`): Glass tiles, the portrait frame, and (as a 1px specular) calendar day cells.
- **Facade frame** (`0 30px 64px -32px rgba(14,42,92,0.34)` for the hero, `0 24px 54px -30px rgba(14,42,92,0.3)` for banners): Lifts the whole facade off the canvas.
- **Header scrolled** (`0 14px 30px -26px rgba(14,42,92,0.45)`): Appears only once the page scrolls past 8px.
- Dark mode swaps every shadow for near-black depth (`rgba(2,6,16,…)`) with an ice-tinted inset rim. Values are in the sidecar.

**The Readability Veil Rule.** Text that crosses the facade always has a veil behind it. On phones a vertical wash covers the whole facade. From 1024px, the hero uses a radial ellipse over the left reading zone, research uses a centred ellipse, and banners use a left-to-right linear fade. Each veil is tinted with `canvas` (or `dark-canvas`) so it inverts with the theme.

**The No Offset Rule.** No hard offset shadows (`4px 4px 0`), ever. Depth is blur, hairline, specular rim, and diffuse ambient.

## Shapes

The geometry pairs crisp glass blocks with soft architectural frames. Glass tiles have tight 3px corners (`tile`). Panes round to `pane` (24px). Facade frames round to `facade` (2rem). Compact cards and icon plinths round to `card` (16px), and small icon wells round to `control` (12px). All actions, chips, and the nav pill are full pills (`pill`). The portrait sits in a bevelled glass block (`portrait`, with a `portrait-inner` image corner and a 10px glass margin). Every border runs the full perimeter at 1px. Focus outlines are 2px, offset 3px, at a 6px radius.

## Components

### Buttons
- **Shape:** Full pill (`pill`), minimum 44px tall, with a Noto Sans Thai semibold label and a lucide icon on the leading side.
- **Primary:** Royal Navy fill, white label, a 1px white/16 border, a specular inset rim, and a navy ambient shadow. On hover it shifts to cobalt, lifts -1px, and blooms cobalt. In dark mode the fill is `dark-cobalt` and the hover is `#2a6fe0`.
- **Glass:** `pane` frost with 12px blur, a `hairline` border, and `ink` text. On hover it moves to `pane-strong`, picks up the `hairline-strong` border, and lifts -1px.
- **Focus:** A 2px `accent` outline (gold in dark mode).

### Chips
- **Outline chip:** A 32px pill with a `hairline-strong` border and `pane-quiet` frost, in Noto Sans Thai 600 at 0.8125rem with a 16px lucide icon. It carries identity and placement facts.
- **Gold outline chip:** A gold/55 border on `gold-soft` with `gold-ink` text. It marks the placement, booklet counts, and in-development status.
- **Footer chip:** A 44px pill in white/8 glass with a white/18 border, brightening on hover.

### Cards / Containers
- **Frosted pane:** `pane` at `pane` radius with a hairline border and the pane-rest shadow.
- **Interactive pane / Spotlight card:** On hover it brightens to `pane-strong` with `hairline-strong`, the pane-hover shadow, and a -2px lift. A 640px radial spotlight (sky, or gold with `tone="gold"`) follows the pointer inside the pane.
- **Hairline-divided block panel:** One glass pane split into cells with `-1px 0 0` and `0 -1px 0` hairline box-shadows, so the outer edges crop clean. Cells brighten to `pane-strong` on hover. Their icon well floods navy (cobalt in dark mode). This one pattern carries the home route strip, the teaching-log KPI row, and the lesson-plan booklet list (1 column, 2 from 640px). Lesson plans no longer repeat per-booklet counters, and their cells wrap so the actions drop below the title on phones.
- **Clear pane:** `pane-clear` with `blur(22px) saturate(165%)`, keeping the same hairline border and shadows. Interactive clear panes brighten to `pane-clear-hover`. It is used only over an `EvidenceField`: the home featured panes, home route strip, home gallery pane, teaching-log weekly archive pane, and lesson-plans panel. Anywhere else, use the standard frosted pane.
- **Quiet pane:** `pane-quiet` with 14px blur and the quiet shadow. It holds upcoming Semester 2/2569 content and empty states.

### Navigation
- A sticky 64px header in `pane` frost with `backdrop-blur-xl`. On scroll it turns to `pane-strong` with a hairline bottom border and the scrolled shadow. The brand is the CDTI crest in a white squircle beside the owner's name.
- **Desktop (from 1280px):** Eight Noto Sans Thai medium links at 40px tall. One navy pill (cobalt in dark mode) slides to the current link with expo easing. It does not animate on first placement. A hairline separates the sound toggle and the Sun/Moon theme toggle.
- **Below 1280px:** A teaching-log shortcut pill, the theme toggle, and a 44px menu button that opens a frosted drawer. The drawer is one column on phones and two from 640px, and the active card floods navy. Escape closes it.

### Signature Component: Glass-Tile Facade (`GlassTileBackdrop`)
The facade layers, from back to front:
1. A backlit radial field: cobalt-to-sky lower-left, gold lower-right, ice above.
2. A facade hairline grid of 6 columns, 12 from 640px.
3. Stepped `glass-tile` squares that drift up to 4px against the pointer, tinted sky, cobalt, or gold by zone.
4. A 560px soft-light (screen in dark mode) pointer light that composites only.
5. The readability veil.
6. On phones in the hero only, the lit phone course sits above the veil, behind the portrait band.

A `subtle` variant for in-page panels keeps only the colour glow and an 11rem run of hairlines.

### Glass rim (every frame)
`glass-pane`, `glass-pane-quiet` and `banner-plate` carry a 1.5px gradient rim just inside the border (`--pane-rim`): cobalt at the top-left fading to gold at the bottom-right, like the edge of thick glass. It is opacity 0.8, 0.45 on quiet panes, and 1 on hover of `glass-pane-interactive`. Dashed `plan-draft` slots hide it. `--shadow-pane` adds a long cobalt-tinted drop under each pane.

### Click sound (`ClickSound`)
An 8-bit menu blip synthesised with Web Audio (`src/lib/click-sound.ts`), with no audio file. It matches the pixel field.
- **Sound:** a square wave that steps from B5 (988 Hz) to E6 (1319 Hz) after 35ms, with no slide. A 4.2kHz low-pass takes off the harsh top. Volume is flat at 0.03 for 85ms, with hard edges like a sound chip. The toggle plays the same blip pitched up 25%.
- **When it plays:** only when the visitor activates a link, button or control. It never plays on load or on a timer.
- **Off switch:** `SoundToggle` sits in the navbar, and in the drawer on phones. The choice is stored as `cdti-sound`. `data-no-click-sound` opts an element out.

### /school: vision band and emblem stage
- **Vision band:** a symmetric navy band (`vision-band`). The motto splits at its space into two gold halves either side of a three-block glass axis, with mirrored glass staircases at both lower corners.
- **Emblem stage:** the school logo sits on a white glass plate over a gold and sky backlit stage (`emblem-stage`) with a fading hairline grid and stepped glass tiles. The two school colours appear as swatches below it.

### Placeholders
Anything still to come is a dashed `plan-draft` slot with a gold square status and the empty shape of what will fill it: a ghost shelf for lesson plans, or a dashed seal ring for evaluations. It is never an icon in a rounded square.

### Signature Component: 8-bit Pixel Field (`PixelField`)
The glass blocks are the building's pixels, so the site ground is drawn the same way. A fixed canvas (`.pixel-field-canvas`, z -2, under the hairline grid) replaces the smooth body washes with a 12px pixel light field. The pixels are 10px squares with a 1px gap, quantised to four levels with a 4x4 Bayer dither.
- **Light sources:** cobalt rises from the lower-left, gold from the lower-right, and a small sky wash sits under the header. Maths lives in `src/lib/pixel-field.ts`.
- **Faint under the content column:** inside the centred 1232px column the alpha tops out at 0.05 light / 0.16 dark, so `ink-3` keeps 4.5:1. `tests/pixel-field.test.ts` guards this. The stronger levels live in the open gutters.
- **Lit pixels:** a mouse leaves a short gold trail with sky plus-arms. Any tap or click sends out a square ripple of four rings. A pixel in the glow twinkles about every 700ms. Every lit pixel steps down through the levels; none fades smoothly.
- **Off states:** reduced motion and hidden tabs keep only the still field. Print hides the canvas.

### Signature Component: Evidence Field (`EvidenceField`)
This component carries the facade's light and glass down into the evidence zones. It is decorative (`aria-hidden`), sits at `-z-10` inside a `relative isolate` section, and is placed at `inset-x-0` on the content column. It is never wider than the container, so phones get no horizontal scroll. Vertically it starts a little above the panes and ends at `bottom-6` inside the zone, so the light stops before the pane edges. It has two layers:
1. **Glow:** Three radial lights: sky (0.5) at the lower left, gold (0.42) at the upper right, and a cobalt base (0.22) at the bottom centre. With `side="right"` it flips to gold (0.48) at the lower right, sky (0.46) at the upper left, and cobalt (0.2). A tight elliptical mask (`radial-gradient(ellipse at center, #000 40%, transparent 78%)`) fades it out well before the field's edges. It drops to 0.8 opacity in dark mode.
2. **Course:** A stepped glass course of square `glass-tile` blocks at full opacity. It is 6 columns wide and rises to 4 rows: the left profile steps 4-4-3-2-2-1 and the right steps 1-2-2-3-4-4. Tiles are `course-tile` on desktop and `course-tile-phone` on phones. The course sits at bottom 6% inside the zone. Tints run cobalt and sky on the left, sky and gold on the right.

Always pair it with Clear Frost panes above. Use it wherever frosted evidence panes would otherwise frost a blank canvas.

**Archive-field variant (`archive-field`).** The weekly photo archive pane on the teaching log (a clear pane that is `relative isolate overflow-hidden`) holds the field *inside* itself. The field fills only the header band (`h-44`, `sm:h-40`) and sits behind the title, chips, and Drive action. The course is smaller: `archive-course-tile` blocks, `archive-course-tile-phone` on phones. It sits at bottom 18% and right 30% (on phones, bottom 8% and right 6%). The glow is its own and unmasked: gold (0.34) near the centre-right and sky (0.3) at the upper right. The pane's `overflow-hidden` contains it. The log page has no field outside this pane.

### Signature Component: Portrait Bevel Frame
A square photo inside a 10px bevelled glass block. The block layers the tile gradient over `pane`, uses the tile border, specular, and shade, and casts a deep navy drop. A Noto Sans Thai caption row holds the academic year and a cobalt department tag.

### Signature Component: Footer Glass Course
The footer is a navy ground (`footer-ground`, or `dark-footer-ground` in dark mode) with sky and gold glows. It is capped by a 12px course of glass blocks: a cobalt-to-sky-to-gold gradient cut into 24 blocks by white/45 joints, with an inset rim and an inset shade. Gold Noto Sans Thai headings, footer chips, and a coordinate row at sky-200/60 close the page.

### Signature Component: History Roadmap (`HistoryRoadmap`)
The school route's history, set as a lit glass road.
- **Track:** A `roadmap-track` rail in `pane-strong` with a hairline border, at the left on phones (`roadmap-track-x-phone`) and centred from 1024px. Stops alternate sides there, with a monument on the side opposite each card.
- **Fill and orb:** As the visitor scrolls, measured against a reading line at 60% of viewport height, a gradient fill (sky, then cobalt, then gold, with a gold glow) scales down the rail. A glass orb with a white core and gold halo (`roadmap-orb`) travels with it.
- **Nodes:** `roadmap-node` dots turn gold when lit (`roadmap-node-lit`, with a gold ring and glow) and ripple once, scaling 0.5 to 2.4 over 1.2s.
- **Year numerals:** Noto Sans Thai 800, `accent`, clamp 2.25–3.25rem, tabular, after a `ink-3` "พ.ศ." era label. They roll digit by digit on reels (1.3s, 90ms per digit).
- **Monuments (from 1024px):** Each stop raises a monument of `glass-tile` blocks, `roadmap-block` tall. Era one has 2 blocks and each later era adds one (up to 5). Widths step down from the base by 26px (52px plus 26px per block above). The top block is tinted sky, cobalt, or gold by era. A gold-to-sky glow sits behind each monument. Blocks rise in 110ms apart.
- **Cards:** `roadmap-card` frosted panes. Unlit cards dim to 0.28 opacity and turn 10deg rotateY away (mirrored on the right).
- **Complete without motion:** At the end of the page, without JS, under reduced motion, and in print, every stop shows lit and every card and block sits in place.

### Signature Component: Evaluation Seal
A `seal` circle in navy with a gold lucide icon, a white highlight, a `pane-strong` ring inside a gold ring, and a navy drop. It sits at rest rotated -12deg and enters with the `stamp` reveal.

### Signature Component: Holographic ID Card (`TiltHolo`)
The profile identity card. It tilts deeply toward the pointer, its shadow follows the pointer, and a white, gold, and sky holographic glare (overlay blend) slides across it. At rest, and under reduced motion, it is flat.

### Schedule viewer
The timetable image has no hover zoom (removed at the owner's request). Clicking opens it full screen in the lightbox, and a button opens the Drive original.

### Tap targets (`hit-44`)
Dense pills (nav links, calendar month pills, log filters) keep their visual size. An invisible centred layer extends their pointer and touch target to at least `hit-target` in both directions. `tests/tap-targets.test.ts` guards this.

### Coordinate Row (`CoordRow`)
A row of `coord` items separated by 6px outlined squares. Used on the hero, every banner, featured panes, and the footer. With `onGlass`, which the hero and banners use, the row sits on a `coord-plate`.

### Motion grammar
- **Easing:** `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) everywhere. Durations are `--dur-fast` 0.2s for controls, `--dur-base` 0.45s for panes and swaps, and `--dur-slow` 0.7s for reveals and lights.
- **Settle:** The hero copy rises 8px from 0.82 opacity over 0.55s.
- **Reveal:** Scroll reveals use opacity and transform only, never `filter`, because a filtered ancestor would remove the frost from the `backdrop-filter` panes inside it. `rise` lifts evidence 16px into place. `fade` only fades, for headings and quiet blocks. Desktop staggers by 60–80ms; phones get no stagger. Hiding is instant: only the reveal animates. The hidden state applies only under `html.motion-ok`. Blocks already on screen at mount show instantly. Print forces everything visible.
- **Count-up:** KPIs count from 0 when first scrolled into view, and from the old value to the new one when a filter changes. They render the final value on the server and before printing.
- **Swap-in:** Runs only after the visitor's own choice (month, day, week), never on load. The new content settles in from 6px. The selected calendar day scales to 1.04 and floods navy.
- **Pointer light:** Only on fine-pointer devices with motion allowed. The facade light (560px) and the pane spotlight (640px) are fixed-size circles moved by transform from `--mx`/`--my`, so pointer moves only composite. Tile drift reads `--px`/`--py`.
- **Reduced motion:** Every animation and transition drops to 0.01ms, and the pointer light and drift are disabled.

### Depth and choreography (overdrive layer)
The depth layer extends the same grammar. Everything below moves only by transform, opacity, or clip-path, and uses `--ease-expo` unless noted.
- **Route wipe:** On client navigation only, never on first load, six glass panels cover the screen (`route-wipe-panel`: navy to cobalt to `wipe-gold`, white/18 joints, a specular inset). They scale up and away from the top over 0.72s, 45ms apart. The new page then enters over 0.85s after a 0.12s delay, from opacity 0 with a 28px rise and a 5deg rotateX at 1400px perspective.
- **Theme sweep:** The theme toggle uses `startViewTransition`. The new theme spreads as a `clip-path` circle from the button over 0.8s. Without View Transitions, or under reduced motion, the theme switches instantly.
- **Facade assembly:** On load, hero and banner tiles rise from `translate3d(0, 54px, 0) rotateX(-72deg) scale(0.92)` over 1s at 1100px perspective. They are staggered by column and row through `--ti`. The hero headline lines tip up from rotateX(-60deg) (`line-rise`, 0.95s, 110ms apart).
- **Depth layer and float:** The hero portrait is a `DepthLayer`: it shifts up to ±14px horizontally and ±10px vertically against the pointer across its section, over 1.1s. It also floats 8px on a 7s ease-in-out loop (`float-soft`).
- **3D tilt:**
  - Featured home spotlight panes (`tilt-3d`) tilt toward the pointer: ±3.5deg rotateX and ±4.5deg rotateY, with a 3px lift.
  - The profile ID card (`TiltHolo`) tilts deeper (±9deg rotateX and ±11deg rotateY) at 900px perspective. Its shadow follows the pointer.
  - A holographic overlay glare (white, gold, sky) slides across the card at 0.9 opacity while the pointer is on it.
- **Reveal variants:** In addition to `rise` and `fade`:
  - `deal` drops lesson booklets onto the panel from `translate3d(0, -26px, 0) rotateX(42deg) rotate(-2.5deg)`.
  - `stamp` presses the evaluation seal in from `scale(2) rotate(-30deg)` over 0.62s using the overshoot curve `cubic-bezier(0.3, 1.7, 0.5, 1)`.
- **Flip grid:** After the visitor's own change only (month, week), calendar days and weekly photos turn over from rotateX(-85deg) at 900px perspective. Each takes 0.6s and they are staggered 11ms per index. The animation uses fill-mode `backwards` so the selected day's 1.04 scale survives once it finishes.
- **Scroll parallax:** Only when the browser supports `animation-timeline: view()` and reduced motion is not requested:
  - The evidence course rises from +60px to -60px across the zone's view.
  - The evidence glow sinks from -30px to +30px.
  - The hero backlit field sinks from 0 to 40px only while the hero exits, so its lower edge never opens a gap at rest.
- **Roadmap motion:** Covered under History Roadmap in Components.
- **Reduced motion and print:** The route wipe is hidden, `float-soft` stops, and the depth-layer, tilt, and holo transforms are removed. In print, the wipe is hidden and every roadmap card and block shows lit and in place.

**The One Overshoot Rule.** Everything eases out with `--ease-expo`. The single deliberate exception is the `stamp` reveal on the evaluation seal (`cubic-bezier(0.3, 1.7, 0.5, 1)`), because it is a physical stamp pressing down. No other element overshoots.

**The Depth Is Earned Rule.** 3D motion runs only on first assembly (facade, headline), on navigation (route wipe), on the visitor's own pointer or choice (tilt, holo, depth layer, flip grid, theme sweep), or tied to scroll (parallax, roadmap). Nothing loops except the portrait's 8px float and the pixel field's stepped twinkle.

## Do's and Don'ts

### Do:
- **Do** put CDTI colour *behind* frosted glass (backlit field, tile tints, spotlights) and keep reading surfaces on `pane` with `ink` text.
- **Do** use the semantic tokens (`canvas`, `ink`, `ink-2`, `ink-3`, `accent`, `pane`, `hairline`, `gold-ink`) so both themes stay correct. Literal hex is only for the documented photo and modal scrims and the `CATEGORY_META` category colours.
- **Do** open every inner route with that route's own evidence. Never use an icon plinth or a coordinate row that only translates the heading.
- **Do** put a readability veil behind any text that crosses the facade, and set coordinate rows over facade glass on a `coord-plate`.
- **Do** place an `EvidenceField` (at `inset-x-0` on the content column) behind evidence zones, and use `glass-pane--clear` for the panes over it so their frost reads real light.
- **Do** put chips and status pills after their heading.
- **Do** use `tabular-nums` on every date, week code (`W01`–`W48`), booklet index, and KPI counter.
- **Do** keep upcoming Semester 2/2569 and Research states quiet: `glass-pane-quiet` frost for panels, and a gold outline status chip on the research facade.
- **Do** pair every embedded Google Drive PDF modal with a direct "เปิดในแท็บใหม่" (open in new tab) button for mobile ergonomics.
- **Do** use lucide-react icons at stroke 1.75, marked `aria-hidden`.
- **Do** animate with `--ease-expo` and honour reduced motion. Depth motion uses transform, opacity, or clip-path only, and every animated surface (roadmap, reveals, count-ups) must read complete in print, without JS, and under reduced motion.
- **Do** give dense pills a `hit-44` target, and keep the phone hero at or under 18 blurred tiles.

### Don't:
- **Don't** place uppercase kickers, eyebrows, or chips above headings. Uppercase belongs only to bottom-baseline `coord` labels.
- **Don't** use gradient text, hard offset shadows (`4px 4px 0`), purple accents, or one-sided thick borders on rounded boxes.
- **Don't** use Unicode emoji anywhere in the design: not as icons, bullets, decoration, or in UI copy. Use `lucide-react` icons consistently.
- **Don't** raise pixel-field alpha under the content column, smooth its pixels with blur or easing, or add pixel sprites, characters, or pixel fonts. The 8-bit voice lives only in the ground light.
- **Don't** lay saturated cobalt, sky, or gold as flat fills under body text.
- **Don't** let an evidence glow show past a pane's bottom edge as a halo. End the field inside its zone (`bottom-6`), or contain it inside the pane as the archive field does.
- **Don't** use Clear Frost (`glass-pane--clear`) on panes that have no `EvidenceField` behind them, and don't widen an evidence field past the container.
- **Don't** use overshoot or spring easing anywhere except the evaluation `stamp`.
- **Don't** play the route wipe on first load, or run flip grids and swap-ins on anything but the visitor's own change.
- **Don't** put `filter` on reveal wrappers or other ancestors of `backdrop-filter` panes.
- **Don't** build uniform equal-size card grids for the evidence directory. Use the featured 7/5 split and the hairline-divided block panel.
