---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/school/page.tsx","src/app/teaching-log/page.tsx"]
---

# Surface Brief — Teaching Practice Portfolio (`src/app/page.tsx`)

- **Scope & Visitor Mode:** Full 8-route portfolio. `/` is Experience; `/teaching-log`, `/lesson-plans`, `/schedule`, `/evaluation` are Operate/Read and keep their working patterns; ambition there shows as precision.
- **Audience & Job:** University supervisors (มจพ.) and mentor teacher (CDTI) verifying lesson plans, evaluations, schedule, and the live daily log with 48 weekly photo folders, on phone or laptop.
- **Constraints:** Visual layer only. Data loaders, parsers, API route, `portfolio.ts`, copy, links, and behaviour stay unchanged. No eyebrow kickers above headings, no gradient text, no one-sided accent bars, no emoji icons. Light and dark themes both ship.
- **Unresolved:** none.

## Direction contract

- **THESIS:** The portfolio as a sunlit CDTI glass-block facade. Real evidence (photos, PDFs, logs) sits behind and between stepped frosted tiles backlit in the school's colours. It refuses both the uniform student-portfolio card grid and the dark neon glass cliché.
- **OWN-WORLD:** Ice-alabaster ground `#F7F9FC` ruled by 12-column hairlines (`rgba(14,42,92,.05)`) that fade downward. Tiles have 3px corners, blur 18px / saturate 145%, a specular inset top-left and a refraction shade bottom-right. They float over radial fields of Cobalt `#1652B8`, Sky `#3498F0`, Ice `#DCEBFF`, and Chitralada Gold `#F0B429`, always behind the glass. Royal Navy `#0E2A5C` carries ink and solid actions. Type: Prompt display (Thai lines at leading 1.2, tracking -0.015em, because stacked tone marks and vowels in ฝึก and ครู collide at the brief's 1.08 / -0.03em; that pair is reserved for Latin-only lines), Sarabun body, and Archivo semi-condensed uppercase tabular coordinates on bottom baselines. Outline pills, lucide icons at 1.75 stroke.
- **STORY:** Within one viewport a supervisor knows whose practicum this is, where, and which year. One click reaches the teaching log or the lesson plans.
- **FIRST VIEWPORT:**
  - 64px frosted nav, then a full-width `rounded-3xl` facade hero.
  - Tiles step up from the lower-left and lower-right; the upper-right stays open.
  - Left 7 columns: an outline placement pill, the stacked Thai headline with luminance stepping from navy to cobalt, the intro at 65ch, the primary navy CTA "ดูบันทึกการฝึกสอนและสถิติ", and a glass CTA.
  - Right 5 columns: the portrait in a glass bevel frame, seated on the lower-right steps.
  - Bottom baseline coordinate row: `SEM 1–2 / 2569 · W01–W48 · CDTI`.
  - Signature interaction: tiles under the pointer backlight while the light follows the cursor, with slight parallax.
  - Motion grammar: expo-out settle, staggered reveal on scroll, count-up numerals. All of it is off under reduced motion.
- **FORM:** Brief-pinned Architectural Frosted-Tile Glassmorphism. seed: none (pinned) "Architectural Frosted-Tile Glassmorphism visual system inspired by sunlit architectural glass blocks and Swiss editorial typography" plus the first surface it pins: "Hero Section: Full-width architectural glass-tile container (rounded-3xl, subtle border) featuring the bold stacked headline, thin outline pill badge, concise value proposition (max-width: 65ch), primary solid CTA + translucent glass secondary CTA, and bottom-anchored editorial metadata row", palette translated to CDTI blue, sky, and yellow at the user's direction.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
