# CDTI Frosted-Tile Glassmorphism Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin all 8 routes into the "Architectural Frosted-Tile Glassmorphism" world in CDTI navy, cobalt, sky, and gold. Every data flow, copy string, link, and behaviour stays as it is.

**Architecture:** Build a semantic token layer first: CSS variables per theme, exposed as Tailwind v4 `@theme` colours. Then rebuild the shared materials (tile facade, panes, controls, coordinates) and the motion primitives as small focused components. After that, migrate the routes one phase at a time from hardcoded hex classes onto the tokens and primitives. Each phase ends with a commit and a stop for the user to review.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4, `next/font/google`, lucide-react, Vitest.

**Spec:** the user's pasted "Architectural Frosted-Tile Glassmorphism" brief (conversation, 2026-12-01) and the Direction contract in `.impeccable/surfaces/src-app-page-tsx.md`. The executor reads both.

## Global Constraints

- Do not edit `src/lib/google-drive.ts`, `src/lib/teaching-log*.ts`, `src/data/portfolio.ts`, `src/app/api/**`, `google-apps-script/**`, or existing `tests/**`.
- Thai copy, link targets, `aria-*` labels, and keyboard behaviour (Escape, Arrow keys) stay byte-identical.
- Palette: Navy `#0E2A5C`, Cobalt `#1652B8`, Sky `#3498F0`, Ice `#DCEBFF`, Gold `#F0B429`, Gold-ink `#8F6000`, Canvas `#F7F9FC`, Ink `#0B1F44`.
- Glass tile: `border-radius: 3px`, `backdrop-filter: blur(18px) saturate(145%)`, `inset 1.5px 1.5px 0 rgba(255,255,255,.68)`, `inset -1.5px -1.5px 4px rgba(14,42,92,.08)`, `1px solid rgba(255,255,255,.5)`.
- Content pane: `rgba(255,255,255,.78)`, 1px full-perimeter hairline, `0 18px 40px -22px rgba(14,42,92,.16)`, hover `translateY(-2px)`.
- Hairline grid: `1px solid rgba(14,42,92,.05)` on 12 columns, fading downward.
- Ease `cubic-bezier(0.16, 1, 0.3, 1)`. All motion is off under `prefers-reduced-motion: reduce`.
- Fonts: Prompt (display), Sarabun (body), Archivo with `wdth` axis (coordinates only, uppercase, `tabular-nums`). No other faces.
- Thai display text: line-height ≥ 1.2 and tracking ≥ -0.015em, so tone marks and above/below vowels never clip. The brief's 1.04–1.12 / -0.03em applies only to Latin-only lines.
- No eyebrows above headings, no gradient text, no one-sided accent borders, no emoji icons. Lucide stroke width is 1.75.
- Contrast ≥ 4.5:1 for body and ≥ 3:1 for large display, in both themes.
- Tap targets ≥ 44px. No horizontal overflow at 390px.
- The nav drawer breakpoint stays at `xl` (1280px), because 8 links do not fit at 1024px.

## Review Focus

1. **Thai diacritics under tight leading:** headings with ั ิ ี ึ ื ่ ้ ๊ ๋ ุ ู must not clip inside `overflow-hidden` panes. Task 4.1 captures the hero at 390px and checks it.
2. **Dark-mode contrast after tokenising:** every `text-ink-*` and `text-accent` on `--pane` must stay ≥ 4.5:1 in `.dark`. Task 1.1 adds `tests/design-tokens.test.ts`, which asserts contrast ratios computed from the token table.
3. **No-JS and reduced-motion visibility:** `Reveal` must never leave content at opacity 0 when JS fails or motion is reduced. Content is visible by default, and hiding only applies under `html.motion-ok`.
4. **Mobile blur cost:** at 390px the facade renders ≤ 18 tiles with blur, and the pointer light and parallax are disabled on `(hover: none)`.
5. **Overflow from transforms:** parallax and tilt translate inside `overflow-hidden` containers only. Phase 7 runs `first-viewport` at 390px and checks for a horizontal scrollbar.

---

## Phase 1: Design-system foundation

### Task 1.1: Semantic tokens, fonts, base materials

**Files:**
- Modify: `src/app/globals.css` (full rewrite of the token and material layer; keep the `@custom-variant dark` and reduced-motion blocks)
- Modify: `src/app/layout.tsx` (add Archivo font variable)
- Create: `src/lib/design-tokens.ts` (exported token table, used by the test and as the single source for hex values)
- Test: `tests/design-tokens.test.ts`

**Interfaces:**
- Produces: CSS variables `--canvas --ink --ink-2 --ink-3 --accent --gold-ink --pane --pane-strong --pane-quiet --hairline --hairline-strong --navy --cobalt --sky --ice --gold`, redefined under `.dark`.
- Produces: Tailwind colours `text-ink`, `text-ink-2`, `text-ink-3`, `text-accent`, `text-gold-ink`, `bg-canvas`, `bg-pane`, `bg-navy`, `bg-cobalt`, `bg-sky`, `bg-ice`, `bg-gold`, `border-hairline`, `border-hairline-strong`. Fonts `font-display`, `font-body`, `font-coord`.
- Produces: material classes `.glass-tile`, `.glass-pane`, `.glass-pane-interactive`, `.glass-pane-quiet` (renamed from `-upcoming`, which stays as an alias until Phase 6), `.btn-primary`, `.btn-glass`, `.chip-outline`, `.coord`, `.hairline-grid`, `.backlit-field`.
- Produces: `export const TOKENS: Record<'light'|'dark', Record<TokenName, string>>` and `export function contrastRatio(fg: string, bg: string): number` in `src/lib/design-tokens.ts`.

- [ ] **Step 1: Write the failing test.** `tests/design-tokens.test.ts`:
  - `contrastRatio('#000000','#ffffff')` ≈ 21.
  - For each theme, `ink`, `ink-2`, `ink-3`, `accent`, `gold-ink` against `pane-solid` are ≥ 4.5.
  - `TOKENS.light.navy === '#0E2A5C'`.
- [ ] **Step 2:** Run `npx vitest run tests/design-tokens.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement `src/lib/design-tokens.ts`, using WCAG relative luminance. `pane-solid` is the opaque equivalent of the pane over canvas: light `#FCFDFE`, dark `#0F2142`.
- [ ] **Step 4:** Run the test. Expected: PASS. Adjust any dark token that fails, and copy the passing values into `globals.css`.
- [ ] **Step 5:** Rewrite `globals.css`:
  - Tokens on `:root` and `.dark`, then the `@theme inline` mapping.
  - Materials per Global Constraints.
  - `.coord`: `font-family: var(--font-coord); font-stretch: 87.5%; text-transform: uppercase; letter-spacing: .06em; font-variant-numeric: tabular-nums; font-size: .6875rem`.
  - The body gets `.hairline-grid` fading via `mask-image`.
  - Themed `::selection`, scrollbar, and `:focus-visible`.
  - Keep the old class names (`btn-cdti-primary`, `btn-cdti-glass`, `cdti-light-field`) as aliases so un-migrated pages still render.
- [ ] **Step 6:** In `layout.tsx`, add `Archivo({ subsets:['latin'], axes:['wdth'], variable:'--font-archivo', display:'swap' })` to the `<html>` className.
- [ ] **Step 7:** Run `npm run lint && npm test && npm run build`. Expected: all pass.
- [ ] **Step 8:** Capture `/` and `/teaching-log` light and dark with `impeccable shot`. Confirm nothing is broken; the visuals should be near-identical, since aliases hold.
- [ ] **Step 9:** Commit `feat(design): semantic CDTI token layer and frosted-tile materials`. **STOP for user review.**

---

## Phase 2: Signature material — the facade

### Task 2.1: Staircase pattern generator

**Files:**
- Create: `src/lib/tile-pattern.ts`
- Test: `tests/tile-pattern.test.ts`

**Interfaces:**
- Produces: `buildStaircase(variant: 'hero' | 'banner', cols: 12 | 6): TileCell[][]`, where `type TileCell = { filled: boolean; tint: 'clear' | 'sky' | 'cobalt' | 'gold' }`.

- [ ] **Step 1: Write failing tests:**
  - hero/12 returns 5 rows and banner/12 returns 3.
  - Every row has `cols` cells.
  - The bottom row is fully filled.
  - The top-right quadrant (rows `0..1`, cols `8..11`) of hero is empty, so the upper right stays open.
  - The filled count is non-decreasing from top to bottom (a staircase).
  - Gold tints appear only in cols ≥ 8, and cobalt only in cols 2–5.
  - The 6-column variant has ≤ 18 filled cells (Review Focus 4).
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement with static step profiles per variant: per-column fill heights, e.g. hero/12 `[5,5,4,3,3,2,1,1,2,3,4,4]` with rows counted from the bottom. Tints derive from position.
- [ ] **Step 4:** Run the tests. Expected: PASS.

### Task 2.2: Rebuild `GlassTileBackdrop` with backlit field and pointer light

**Files:**
- Modify: `src/components/GlassTileBackdrop.tsx` (keep the export name and the `variant` prop values `'hero' | 'banner' | 'subtle'`)
- Create: `src/components/motion/usePointerLight.ts`

**Interfaces:**
- Consumes: `buildStaircase` (Task 2.1), and `.glass-tile` and `.backlit-field` (Task 1.1).
- Produces: `usePointerLight<T extends HTMLElement>(): React.RefObject<T>`. It writes `--mx`/`--my` (px) on the element during `pointermove`, throttled with `requestAnimationFrame`. It does nothing on `(hover: none)` or under reduced motion.
- Produces: `GlassTileBackdrop` is now a client component. Tiles brighten where `--mx/--my` falls via a radial-gradient overlay layer, not per-tile state. The tile grid shifts ≤ 6px opposite the pointer for parallax.

- [ ] **Step 1:** Implement the hook and rebuild the component. Layers, back to front:
  1. backlit field (radial cobalt, sky, and gold behind the tiles)
  2. hairline grid
  3. tiles
  4. pointer light overlay (`mix-blend-mode: soft-light`)
  5. readability veil over the text zone (upper-left, both themes)
- [ ] **Step 2:** Run `npm run lint && npm test && npm run build`. Expected: pass.
- [ ] **Step 3:** Capture `/` at 1440 and 390, light and dark. Check that the stair rises from the lower-left and lower-right, the upper-right is open, headline contrast holds over the veil, and there is no overflow.
- [ ] **Step 4:** Commit `feat(design): stepped frosted-tile facade with backlit field and pointer light`. **STOP for user review.**

---

## Phase 3: Shell — Navbar, Footer, shared page banner

### Task 3.1: Motion and coordinate primitives

**Files:**
- Create: `src/components/motion/Reveal.tsx`, `src/components/motion/MotionGate.tsx`, `src/components/ui/CoordRow.tsx`
- Modify: `src/app/layout.tsx` (mount `MotionGate`)

**Interfaces:**
- Produces: `<MotionGate />` client component. It adds `motion-ok` to `<html>` when reduced motion is not requested and JS runs.
- Produces: `<Reveal as?: React.ElementType = 'div'; delay?: number; className?: string; children>`. It uses IntersectionObserver with threshold 0.15, runs once, and sets `data-shown`. CSS hides it only under `html.motion-ok [data-reveal]:not([data-shown])`.
- Produces: `<CoordRow items: string[]; className?: string>`. It renders a `.coord` baseline row separated by `·`, as `<p>` text so screen readers read it once.

- [ ] **Step 1:** Implement the components and CSS (`[data-reveal]` translateY 12px plus opacity, 0.6s expo, `--reveal-delay`).
- [ ] **Step 2:** Run lint and build. Load `/` with JS disabled (`impeccable shot` with no-JS, if supported; otherwise check by reading the CSS) and confirm content is visible.

### Task 3.2: Navbar, Footer, PageBanner

**Files:**
- Modify: `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/ThemeToggle.tsx` (styling only)
- Create: `src/components/PageBanner.tsx`

**Interfaces:**
- Produces: `<PageBanner title: string; description?: ReactNode; icon?: LucideIcon; coords: string[]; children?: ReactNode>`. It renders `GlassTileBackdrop variant="banner"`, an `<h1>`, the description at 65ch, optional actions (`children`), and a `CoordRow` on the bottom baseline.
- Navbar: 64px tall. The active pill is one absolutely positioned element that slides between links (its position is measured from the active link's `offsetLeft/offsetWidth`, transition 0.45s expo). The header gains `--pane-strong` and a hairline shadow after `scrollY > 8`. The drawer and its Escape behaviour are unchanged.

- [ ] **Step 1:** Restyle Navbar, ThemeToggle, and Footer on tokens; remove every hardcoded hex.
- [ ] **Step 2:** Build PageBanner. Do not adopt it in pages yet.
- [ ] **Step 3:** Run lint, test, and build. Capture `/` at 1440, 1280, 1279, and 390 with the drawer open and closed.
- [ ] **Step 4:** Commit `feat(design): frosted shell, sliding nav pill, page banner primitive`. **STOP for user review.**

---

## Phase 4: Home (`/`, Experience mode)

### Task 4.1: Hero and directory

**Files:**
- Modify: `src/app/page.tsx`, `src/components/HomeGalleries.tsx`
- Create: `src/components/ui/SpotlightCard.tsx`

**Interfaces:**
- Consumes: `GlassTileBackdrop`, `Reveal`, `CoordRow`, `usePointerLight`.
- Produces: `<SpotlightCard href: string; className?: string; children>`. It is a `Link` with `.glass-pane-interactive` plus a pointer-following inner highlight using `usePointerLight`.

- [ ] **Step 1:** Rebuild the hero to the contract's FIRST VIEWPORT:
  - The outline placement pill sits above the headline as a chip with the real placement text. It is not an eyebrow, because it carries real content.
  - The headline keeps its copy. Line 1 is `text-ink` and line 2 is `text-accent`, a luminance step, not gradient text.
  - Use the existing CTAs.
  - Seat the portrait frame on the lower-right steps.
  - Add `CoordRow` with `["SEM 1–2 / 2569", "W01–W48", "CDTI · BANGKOK"]`. Every value is derivable from existing data; take semester and year from `student.academicYearLabel` where possible.
- [ ] **Step 2:** Bento: keep the 2 featured panes over 5 compact panes, now as `SpotlightCard`, with `Reveal` staggered by 60ms. Restyle the mentor spotlight and galleries on tokens.
- [ ] **Step 3:** Run lint, test, and build. Run `impeccable first-viewport / --thesis section:first-of-type --action "a[href='/teaching-log']" --capture .impeccable/review`. Check the 390px capture for Thai clipping (Review Focus 1).
- [ ] **Step 4:** Commit `feat(home): frosted-tile facade hero and spotlight bento`. **STOP for user review.**

---

## Phase 5: Teaching Log (Operate mode)

### Task 5.1: Count-up helper

**Files:**
- Create: `src/lib/motion.ts`, `src/components/motion/CountUp.tsx`
- Test: `tests/motion.test.ts`

**Interfaces:**
- Produces: `easeOutExpo(t: number): number` and `countAt(target: number, t: number): number`, where `countAt` returns integers, is clamped to `[0, target]`, and gives `countAt(n, 1) === n`.
- Produces: `<CountUp value: number; durationMs?: number = 900>`. It renders the final value immediately under reduced motion or with no JS (SSR output is the final value).

- [ ] **Step 1: Write failing tests:**
  - `easeOutExpo(0) === 0` and `easeOutExpo(1) === 1`.
  - The function is monotonic.
  - `countAt(48, 1) === 48` and `countAt(48, 0) === 0`.
  - `countAt(7, 0.5)` is an integer.
- [ ] **Step 2:** Run the tests and verify they fail. Then implement and verify they pass.

### Task 5.2: Restyle the teaching-log surfaces

**Files:**
- Modify: `src/app/teaching-log/page.tsx` (adopt `PageBanner`), `src/components/TeachingLogDashboard.tsx`, `src/components/ActivityCalendar.tsx`, `src/components/WeeklyGalleryPanel.tsx`, `src/components/ImageLightbox.tsx`

- [ ] **Step 1:** Restyle on tokens:
  - Calendar cells are quiet panes. The selected day floods navy. Category dots keep their existing semantic colours (teaching cobalt, prep sky, school gold, meeting teal `#0d9488`).
  - KPI numbers use `CountUp` with `.coord`-style tabular figures.
  - Week chips `W01–W48` become `.chip-outline`.
- [ ] **Step 2:** Do not touch props, state, effects, or fetch logic. Run `git diff --stat` and confirm only className/JSX-wrapper changes in these files.
- [ ] **Step 3:** Run lint, test, and build. Capture `/teaching-log` at 1440 and 390, light and dark, with a day selected and the lightbox open.
- [ ] **Step 4:** Commit `feat(teaching-log): frosted operate surfaces and count-up stats`. **STOP for user review.**

---

## Phase 6: Remaining routes and modals

### Task 6.1: Content pages

**Files:**
- Modify: `src/app/school/page.tsx`, `src/app/profile/page.tsx`, `src/app/schedule/page.tsx`, `src/app/lesson-plans/page.tsx`, `src/app/evaluation/page.tsx`, `src/app/research/page.tsx`, `src/components/DocumentGridClient.tsx`, `src/components/ScheduleViewerClient.tsx`, `src/components/PdfViewerModal.tsx`, `src/components/CopyButton.tsx`, `src/components/DriveImage.tsx` (styling only)

- [ ] **Step 1:** Replace each page's hand-built banner with `PageBanner`. Copy, the h1 text, and the actions pass through unchanged. Coords per page come from existing data, e.g. lesson-plans `["21901-2002", "8 + 1 BOOKLETS"]`, school `["2498 · 2547 · 2561"]`.
- [ ] **Step 2:** Migrate the remaining hex classes to tokens. Run `grep -rE '\[#[0-9a-fA-F]{6}\]' src` and expect only the documented semantic exceptions (category dot colours). Remove the legacy aliases from `globals.css`.
- [ ] **Step 3:** Wrap section blocks in `Reveal`. Upcoming and Research states use `.glass-pane-quiet`.
- [ ] **Step 4:** Run lint, test, and build. Capture every route at 1440 and 390 in light mode, plus dark at 1440.
- [ ] **Step 5:** Commit `feat(design): migrate content routes to frosted-tile system`. **STOP for user review.**

---

## Phase 7: Verification and documentation

### Task 7.1: Detect, review, document

- [ ] **Step 1:** Run `impeccable detect --json` on `src/`. Fix the mechanical findings.
- [ ] **Step 2:** Run `impeccable first-viewport` for `/` (desktop and mobile) into `.impeccable/review/`, and validate every capture by opening it.
- [ ] **Step 3:** Spawn `impeccable-finish-reviewer` with the request, the answers, the contract, the captures, the craft-floor path, and the note "code-led, no image generation". Act on its disposition.
- [ ] **Step 4:** Spawn `impeccable-motion-reviewer` on captured motion (reveal, nav pill, pointer light, count-up, reduced-motion). Apply its material fixes.
- [ ] **Step 5:** Ask the user refresh, overwrite, or merge for the existing `DESIGN.md`, then spawn `impeccable-documenter`. Verify that `DESIGN.md` and `.impeccable/design.json` both carry tokens.
- [ ] **Step 6:** Run `npm run lint && npm test && npm run build` one final time. Commit `docs(design): document CDTI frosted-tile system`.
