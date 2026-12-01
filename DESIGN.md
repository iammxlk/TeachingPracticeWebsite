---
name: Teaching Practice Portfolio — CDTI Architectural Glass
description: Architectural Tiled Glassmorphism portfolio framed in Chitralada Technology Institute's Royal Blue, Sky Blue, and Gold palette
colors:
  royal-navy: "#0e2a5c"
  cdti-cobalt: "#1652b8"
  cerulean-sky: "#3498f0"
  chitralada-gold: "#f0b429"
  gold-ink: "#8f6000"
  pure-white: "#ffffff"
  daylight-canvas: "#f5f8fd"
  canvas-tint: "#eef4fc"
  ink-primary: "#0b1f44"
  ink-secondary: "#334e73"
  ink-muted: "#526c8f"
  midnight-canvas: "#071226"
  midnight-surface: "#0c1b36"
  midnight-pane: "#12274c"
  midnight-ink: "#f2f6fc"
  midnight-secondary: "#c2d4ee"
  midnight-muted: "#8ea7c9"
  calendar-meeting: "#0d9488"
typography:
  display:
    fontFamily: "Prompt, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.35rem"
    fontWeight: 800
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Prompt, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Prompt, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Sarabun, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Prompt, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  tile: "3px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.royal-navy}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.cdti-cobalt}"
    textColor: "#ffffff"
  button-glass:
    backgroundColor: "rgba(255, 255, 255, 0.78)"
    textColor: "{colors.royal-navy}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  glass-pane:
    backgroundColor: "rgba(255, 255, 255, 0.76)"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
  glass-pane-upcoming:
    backgroundColor: "rgba(255, 255, 255, 0.56)"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: Teaching Practice Portfolio — CDTI Architectural Glass

## Overview

**Creative North Star: "The Daylight Glazier Archive"**

This visual system frames a year of IT teaching practicum at Chitralada Vocational School (CDTI) inside a sunlit architectural glass pavilion. Rather than relying on dark neon slabs or the legacy Minecraft/Voxel brutalist look, every route rests on an airy daylight alabaster canvas pierced by frosted, beveled square glass tiles refracting Chitralada Technology Institute's royal navy, cerulean sky, and warm sun-gold light fields.

The interface balances formal academic credibility for university supervisors with modern front-end craft. Resting panels stay calm and translucent so real photographs, timetables, PDFs, and calendar metrics hold first focus; hover backlights a pane from within; active destinations commit to deep royal navy.

**Key Characteristics:**
- Daylight alabaster ground with subtle sky-and-gold atmospheric refraction, never dark-mode theater.
- Signature stepped mosaic of frosted beveled square glass tiles framing Hero and Banner surfaces.
- Full-perimeter translucent hairlines and layered refractive depth, never hard offset shadows or one-sided accent strips.
- Strict tabular coordinate rhythm across calendar cells, week codes (`W01`–`W48`), and CDTI historical years (`2498 / 2547 / 2561`).

## Colors

The palette translates Chitralada Technology Institute's yellow-and-blue identity into daylight-calibrated glass refraction while preserving high contrast for Thai reading.

### Primary
- **Royal Navy** (`royal-navy`): Anchors primary buttons, active navigation pills, the institutional vision plaque, and the global footer.
- **CDTI Cobalt** (`cdti-cobalt`): Interactive hover states, teaching-activity markers, and links.

### Secondary
- **Cerulean Sky** (`cerulean-sky`): Luminous light-field refraction behind frosted glass tiles and teaching-preparation calendar markers.

### Tertiary
- **Chitralada Gold** (`chitralada-gold`): School-activity calendar markers, warm glass refraction accents, badge highlights, and emblem accents; paired with **Gold Ink** (`gold-ink`) whenever gold surfaces carry text.

### Neutral
- **Daylight Canvas** (`daylight-canvas`) & **Canvas Tint** (`canvas-tint`): Page background and subtle modal/table wells.
- **Ink Primary** (`ink-primary`), **Ink Secondary** (`ink-secondary`), and **Ink Muted** (`ink-muted`): Navy-tinted reading hierarchy keeping body contrast well above 4.5:1 on frosted white panes.

**The Institutional Spectrum Rule.** Saturated CDTI blue, sky, and gold refract through architectural glass fields and functional status dots, while reading panels remain crisp frosted white so evidence stays legible.

## Typography

**Display Font:** Prompt (geometric Thai + Latin humanist sans-serif)  
**Body Font:** Sarabun (high-legibility Thai + Latin reading sans-serif)

**Character:** Prompt lends crisp architectural structure to Thai display headings and navigation labels, while Sarabun ensures effortless scanning across multi-line practicum reflections, lesson plan titles, and institutional history.

### Hierarchy
- **Display** (800, up to 3.35rem, line-height 1.18): Primary hero headline on `/`.
- **Headline** (700, 1.5rem–2.25rem, line-height 1.25): Page titles and section headings.
- **Title** (700, 1.125rem–1.25rem, line-height 1.35): Bento pane titles, booklet titles, and timeline headings.
- **Body** (400–500, 1rem, line-height 1.65, max measure 65–68ch): Introductions, activity reflections, and school narrative.
- **Label** (600, 0.75rem–0.875rem): Pill controls, calendar weekdays, and tabular metadata (`tabular-nums`).

**The Heading Speaks Alone Rule.** Headings never carry an uppercase kicker or eyebrow label above them; hierarchy comes from scale, weight, and spacing alone.

## Layout

Pages sit inside a centered 1280px (`max-w-7xl`) architectural container with `16px` mobile padding expanding to `24px` (`sm`) and `32px` (`lg`). The Home page leads with an asymmetric 7/5 hero split over frosted glass tiles, followed by a two-tier Bento directory (2 primary featured panes above 5 compact secondary panes) rather than repetitive equal-size cards. `/teaching-log` pairs a 7-column monthly calendar with a 5-column live Day Inspector on desktop, stacking cleanly into a single scrollable flow on mobile (`390px`) with zero horizontal overflow.

## Elevation & Depth

Depth combines soft frosted glass blur (`backdrop-filter: blur(20px) saturate(145%)`), crisp `1px` full-perimeter translucent strokes, specular top inner rims, and diffuse navy-tinted ambient shadows.

- **Resting Glass Pane** (`0 18px 40px -22px rgba(14, 42, 92, 0.22), 0 4px 12px -4px rgba(14, 42, 92, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.92)`): Standard content containers.
- **Backlit Interactive Hover** (`0 24px 48px -20px rgba(22, 82, 184, 0.28), 0 8px 18px -6px rgba(14, 42, 92, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.98)`): Interactive cards and directory tiles on hover, paired with a `-2px` settle lift.
- **Upcoming Frosted State** (`0 10px 24px -18px rgba(14, 42, 92, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.85)`): Quieter translucent frost for Semester 2/2569 and Research placeholders.

## Shapes

Architectural glass planes use generous rounded geometry (`32px` hero frames, `24px` section panes, `16px` nested tiles, `9999px` pill actions/filters), contrasted purposefully with crisp `3px` micro-beveled corners on the decorative square glass mosaic tiles (`GlassTileBackdrop`).

## Components

### Buttons
- **Shape:** Full pill (`9999px` radius).
- **Primary:** Royal Navy (`#0e2a5c`) fill, pure white label, subtle top specular inner rim, shifting to CDTI Cobalt (`#1652b8`) with `-1px` lift on hover.
- **Glass Secondary:** Translucent white (`rgba(255, 255, 255, 0.78)`) with `12px` blur and navy hairline border, brightening to near-opaque white on hover.

### Cards / Containers
- **Corner Style:** `24px` (`rounded-3xl`) for major panes, `16px` (`rounded-2xl`) for compact cards.
- **Border:** Full `1px solid rgba(14, 42, 92, 0.11)` shifting to `rgba(22, 82, 184, 0.34)` on interactive hover.

### Navigation
- Sticky `64px` translucent frosted header (`bg-white/75 backdrop-blur-xl` in Light Mode; `#09172f/80` smoked-sapphire glass in Dark Mode), anchored by the official CDTI school crest inside a white squircle emblem, 8 single-row desktop pill links, a Sun/Moon Light–Dark theme toggle (persisted in `localStorage` with an anti-flicker `<head>` script), collapsing cleanly into a full-width two-column frosted drawer below `1280px` with Escape-key dismissal.

### Signature Component: Architectural Glass Tile Backdrop
- A CSS Grid stepped mosaic of beveled frosted square glass panes floating above a radial Royal Blue, Cerulean Sky, and Chitralada Gold light field, softly veiled on the upper-left reading zone so dark navy typography remains effortless to read.

## Do's and Don'ts

### Do:
- **Do** use `tabular-nums` on every date, week code (`W01`–`W48`), booklet index, and KPI counter.
- **Do** keep upcoming Semester 2/2569 and Research states in calm frosted translucency (`glass-pane-upcoming`).
- **Do** pair every embedded Google Drive PDF modal with a direct "เปิดในแท็บใหม่" button for mobile ergonomics.

### Don't:
- **Don't** place uppercase kickers or eyebrows above headings.
- **Don't** use gradient text, hard offset shadows (`4px 4px 0`), purple accents, or one-sided thick borders on rounded boxes.
- **Don't** use Unicode emojis as UI icons; use `lucide-react` icons consistently.
