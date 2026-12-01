# Teaching Practice Portfolio Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a responsive, 8-page Architectural Tiled Glassmorphism Teaching Practice Portfolio for นายอนุพงศ์ พลายรักษา (CDTI / KMUTNB) using Next.js App Router, Tailwind CSS, live Google Sheet + 48-week Google Drive photo integration, and Vercel deployment from GitHub (`iammxlk/TeachingPracticeWebsite`).

**Architecture:** Next.js App Router (TypeScript + Tailwind CSS v4) with a static typed manifest (`src/data/portfolio.ts`) for the 7 core evidence pages and a resilient dual-mode server data layer (`src/lib/teaching-log.ts` + `/api/weekly-photos/[week]`) that fetches both live Google Sheet tabs (`ภาคเรียนที่ 1/69`, `ภาคเรียนที่ 2/69`) and weekly Google Drive folders (`w1`–`w48`) with ISR caching (`revalidate = 300`), plus an optional `APPS_SCRIPT_URL` primary path backed by a tailored `google-apps-script/Code.gs`.

**Tech Stack:** Next.js 16+ (App Router), React 19, TypeScript, Tailwind CSS v4, `lucide-react`, Vitest (unit tests for parsers/date normalization/categorization/folder merging), Google Apps Script (`Code.gs`), GitHub (`iammxlk/TeachingPracticeWebsite`), Vercel.

**Spec:** `docs/superpowers/specs/2026-12-01-teaching-practice-portfolio-design.md`

## Global Constraints

- **Palette:** Light architectural canvas (`#F6F8FC`) + CDTI Royal Navy (`#0E2A5C`), Cobalt (`#1652B8`), Sky (`#38A3F1`), and Chitralada Gold (`#F2B705`). Zero purple, zero Minecraft/Voxel borders or pixel fonts.
- **Impeccable Craft Floor:** Zero kickers/eyebrows above headings (strict ban); zero gradient text; zero one-sided accent bars on rounded boxes; zero hard offset shadows (`4px 4px 0`); zero emoji used as UI icons (use `lucide-react` consistently); themed selection/scrollbar/focus rings; `tabular-nums` for dates/stats; ≥4.5:1 body text contrast.
- **Privacy:** `robots: { index: false, follow: false }` in root metadata (`noindex, nofollow`).
- **Real Assets:** Preserve 100% of legacy Semester 1/2569 Google Drive file IDs verbatim from Spec Section 7.
- **Live Data Sources:** Sheet ID `1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0` (tabs `gid=724143025` & `gid=2030352110`), Root Drive Folder ID `1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_`.
- **Node Runtime:** Default Node.js runtime on Vercel (never `export const runtime = 'edge'`).

## Review Focus

1. **Mixed Buddhist Era & Gregorian Dates in Google Sheet:** Dates like `5/5/2569` and `11/5/2026` appear in the same sheet; both must normalize to ISO `2026-05-05` and `2026-05-11` without off-by-one timezone shifts, and malformed/header rows must be ignored gracefully.
2. **Duplicate `w21` Drive Folders & Natural Week Sorting:** Drive lists `w1, w10, w11... w2` alphabetically and includes two `w21-วันที่ 21/09/69-25/09/69` folders; parser must sort numerically (`1..48`) and merge both `w21` folder IDs while deduplicating photos by file ID.
3. **Multi-Filename & `.HEIC` Photo Matching:** Sheet column `รูปภาพ` contains values like `-`, `IMG_7953.HEIC`, or `IMG_8801.JPG IMG_8918.JPG`; parser must split multiple filenames, match case-insensitively against fetched week folder files, and render `.HEIC` via Drive `thumbnail?id=...&sz=w1000`.
4. **Multiline Quoted CSV Cells:** Real sheet rows contain quoted strings with embedded newlines and commas (e.g., `"เจอกับนักเรียน ปวช.1 ...\nสีนํ้าเงิน"`, `"เปิดภาคเรียนที่ 2/69 ,จำหน่ายหนังสือเรียน"`); CSV parser must handle RFC 4180 multiline quotes cleanly without splitting rows mid-cell.
5. **Upstream Google Fetch Failure or Slowness:** If Google Sheet or Drive folder endpoints time out or return non-200, `/teaching-log` and `/api/weekly-photos/[week]` must fail gracefully with an informative Thai retry state rather than throwing a 500 white screen.

---

### Task 1: Project Scaffold, Dependencies, Git Init & Design Tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.gitignore`, `.env.example`
- Create: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/robots.ts`

**Interfaces:**
- Produces: Next.js App Router scaffold with `Prompt` + `Sarabun` Google Fonts via `next/font/google`, Architectural Tiled Glassmorphism CSS variables & utility classes (`.glass-pane`, `.glass-tile-grid`, `.glass-pill`, `.glass-nav`), `robots: { index: false, follow: false }`, and Vitest test runner (`npm test`).

- [ ] **Step 1:** Initialize Git repository (`git init -b main`) and scaffold Next.js + TypeScript + Tailwind CSS v4 + `lucide-react` + `vitest`.
- [ ] **Step 2:** Configure `next.config.ts` with `images.remotePatterns` for `drive.google.com` and `lh3.googleusercontent.com` (keeping `unoptimized: false` or safe Drive handling), and `.env.example` documenting `APPS_SCRIPT_URL=`.
- [ ] **Step 3:** Author `src/app/globals.css` with CDTI palette tokens (`--cdti-navy`, `--cdti-royal`, `--cdti-sky`, `--cdti-gold`, `--canvas`), architectural grid backdrop, beveled frosted glass tiles, smooth backlit hover illumination, themed `::selection`, custom scrollbar, focus rings, and `prefers-reduced-motion` support.
- [ ] **Step 4:** Author `src/app/layout.tsx` loading `Prompt` and `Sarabun` via `next/font/google`, Thai locale `lang="th"`, `noindex, nofollow` metadata, and mounting shared `<Navbar />` + `<Footer />` shell.
- [ ] **Step 5:** Verify `npx tsc --noEmit` and `npm run build` succeed cleanly, then commit.

---

### Task 2: Portfolio Manifest & Google Drive Utilities (TDD)

**Files:**
- Create: `src/lib/google-drive.ts`
- Create: `src/data/portfolio.ts`
- Test: `tests/google-drive.test.ts`

**Interfaces:**
- Produces:
  - `getDriveThumbnailUrl(fileId: string, width?: number): string`
  - `getDrivePdfPreviewUrl(fileId: string): string`
  - `getDriveViewUrl(fileId: string): string`
  - `calculateThaiAge(birthDateIso: string, referenceDate?: Date): number`
  - `PORTFOLIO_DATA` containing all verbatim legacy student/mentor/CDTI/schedule/lesson-plan/evaluation assets and navigation routes.

- [ ] **Step 1:** Write failing tests in `tests/google-drive.test.ts` covering thumbnail/preview URL builders, `calculateThaiAge('2004-09-12', new Date('2026-12-01')) === 22`, and verifying every legacy Drive ID count (4 teaching, 6 activity, 9 lesson plan PDFs, 2 evaluation PDFs).
- [ ] **Step 2:** Run `npm test` to confirm RED.
- [ ] **Step 3:** Implement `src/lib/google-drive.ts` and `src/data/portfolio.ts`.
- [ ] **Step 4:** Run `npm test` to confirm GREEN, then commit.

---

### Task 3: Live Google Sheet Parser & Weekly Drive Folder Engine (TDD)

**Files:**
- Create: `src/lib/teaching-log-parser.ts`
- Create: `src/lib/teaching-log.ts`
- Create: `src/app/api/weekly-photos/[week]/route.ts`
- Create: `google-apps-script/Code.gs`
- Test: `tests/teaching-log-parser.test.ts`

**Interfaces:**
- Consumes: `getDriveThumbnailUrl` from `src/lib/google-drive.ts`.
- Produces:
  - `parseCsv(text: string): string[][]` (RFC 4180 multiline quoted cell support)
  - `normalizeThaiDate(raw: string): { iso: string; displayThai: string; yearCe: number; month: number; day: number } | null`
  - `classifyActivity(activity: string, details: string, note: string): ActivityCategory`
  - `parsePhotoFilenames(raw: string): string[]`
  - `parseTeachingLogCsv(csv: string, semester: SemesterKey): TeachingLogEntry[]`
  - `parseDriveFoldersHtml(html: string): WeeklyFolderGroup[]` (numeric week sort + merging duplicate `w21` folder IDs)
  - `parseDriveFilesHtml(html: string): DrivePhotoFile[]` (image/HEIC filter + deduplication)
  - `getTeachingLogData(): Promise<TeachingLogPayload>` (dual-mode: `APPS_SCRIPT_URL` primary or live public Sheet CSV + Drive folder list with `revalidate = 300`, graceful error object on upstream failure)
  - `GET /api/weekly-photos/[week]` returning `{ week, photos, folderUrls }` with Cache-Control `s-maxage=300, stale-while-revalidate=600`.

- [ ] **Step 1:** Write failing tests in `tests/teaching-log-parser.test.ts` pinning all 5 Review Focus cases:
  - Mixed BE/CE dates (`5/5/2569` & `11/5/2026` → `2026-05-05` & `2026-05-11`)
  - Multiline quoted CSV cells with commas and newlines
  - Auto-categorization (`teaching`, `prep`, `activity`, `meeting`, `holiday`, `other`)
  - Multi-filename parsing (`IMG_8801.JPG IMG_8918.JPG`, `.HEIC`, `-`)
  - Numeric week folder sorting (`w1, w2, ..., w10`) + merging duplicate `w21` folders + file deduplication
- [ ] **Step 2:** Run `npm test` to confirm RED.
- [ ] **Step 3:** Implement `src/lib/teaching-log-parser.ts`, `src/lib/teaching-log.ts`, `src/app/api/weekly-photos/[week]/route.ts`, and `google-apps-script/Code.gs`.
- [ ] **Step 4:** Run `npm test` to confirm GREEN, then commit.

---

### Task 4: Shared Glassmorphism UI Primitives, Navbar, Footer, PDF Modal & Lightbox

**Files:**
- Create: `src/components/Navbar.tsx`
- Create: `src/components/Footer.tsx`
- Create: `src/components/GlassTileBackdrop.tsx`
- Create: `src/components/DriveImage.tsx`
- Create: `src/components/PdfViewerModal.tsx`
- Create: `src/components/ImageLightbox.tsx`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `PORTFOLIO_DATA` from `src/data/portfolio.ts`; Drive helpers from `src/lib/google-drive.ts`.
- Produces: Reusable accessible UI components with `Escape`/`Arrow` keyboard support, mobile touch-friendly sheet/modals, graceful Drive image error recovery, and backlit architectural glass tile backdrops.

- [ ] **Step 1:** Build `GlassTileBackdrop.tsx` (CSS-grid frosted glass tile mosaic inspired by the reference image, refracting CDTI navy/cobalt/sky/gold light fields, zero layout shift, `aria-hidden`).
- [ ] **Step 2:** Build `Navbar.tsx` (sticky frosted glass bar with 8 routes, active blue/gold pill highlight, responsive slide-down mobile drawer) and `Footer.tsx` (deep architectural navy glass footer with KMUTNB/CDTI credits & contacts).
- [ ] **Step 3:** Build `DriveImage.tsx` (lazy loading + smooth shimmer skeleton + fallback UI if a Drive image fails), `PdfViewerModal.tsx` (Drive `/preview` iframe + loading indicator + "เปิดในแท็บใหม่" button + `Escape` close), and `ImageLightbox.tsx` (full-screen glass backdrop, prev/next, keyboard navigation, photo filename & caption).
- [ ] **Step 4:** Wire `Navbar` and `Footer` into `src/app/layout.tsx`, verify `npx tsc --noEmit`, then commit.

---

### Task 5: Core Portfolio Pages (`/`, `/school`, `/schedule`, `/lesson-plans`, `/profile`, `/evaluation`, `/research`)

**Files:**
- Create: `src/components/HomeGalleries.tsx`
- Create: `src/components/DocumentGridClient.tsx`
- Create: `src/components/ScheduleViewerClient.tsx`
- Create: `src/components/CopyButton.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/school/page.tsx`
- Create: `src/app/schedule/page.tsx`
- Create: `src/app/lesson-plans/page.tsx`
- Create: `src/app/profile/page.tsx`
- Create: `src/app/evaluation/page.tsx`
- Create: `src/app/research/page.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA`, `calculateThaiAge`, and shared components from Task 4.
- Produces: 7 complete, responsive Thai routes preserving 100% of legacy Semester 1/2569 evidence + clean frosted Semester 2/2569 & Classroom Research ("กำลังพัฒนาและปรับปรุง") states.

- [ ] **Step 1:** Build Home page (`src/app/page.tsx` + `HomeGalleries.tsx`): Architectural glass-tile Hero with student portrait & dual CTAs, asymmetric 8-route Bento directory, Mentor Teacher spotlight (ครูบิว), and interactive Semester 1/2569 Teaching & Activity galleries + Semester 2/2569 upcoming frosted pane.
- [ ] **Step 2:** Build `/school` (CDTI logo, full-bleed building frame, `"เรียนคู่งาน งานคู่เรียน"` philosophy, institutional symbols, numbered chronological timeline `2498 / 2547 / 2561`, Dusit Palace location + Maps link) and `/profile` (portrait, active badge, birthdate + auto-calculated age, KMUTNB education, copyable phone & email).
- [ ] **Step 3:** Build `/schedule` (`ScheduleViewerClient.tsx` with click-to-zoom Lightbox + open full-res link), `/lesson-plans` (featured Full Version PDF + 8 unit/Mini-Project PDFs in `DocumentGridClient.tsx`), `/evaluation` (Book 1 Mentor + Book 2 Supervisor PDFs), and `/research` (dignified frosted placeholder stating "กำลังพัฒนาและปรับปรุง").
- [ ] **Step 4:** Verify `npx tsc --noEmit` and `npm run build` pass, then commit.

---

### Task 6: Interactive Teaching Log Page (`/teaching-log`) — Live Calendar, Stats & 48-Week Drive Gallery

**Files:**
- Create: `src/app/teaching-log/page.tsx`
- Create: `src/components/TeachingLogDashboard.tsx`
- Create: `src/components/ActivityCalendar.tsx`
- Create: `src/components/WeeklyGalleryPanel.tsx`

**Interfaces:**
- Consumes: `getTeachingLogData()` from `src/lib/teaching-log.ts` and `GET /api/weekly-photos/[week]`.
- Produces: Server-rendered `/teaching-log` passing live parsed Semester 1/69 & 2/69 entries and 48 weekly Drive folder descriptors into an interactive client dashboard featuring:
  - Semester selector (`ภาคเรียนที่ 1/69`, `ภาคเรียนที่ 2/69`, `รวมทั้งหมด`)
  - Tabular KPI summary & horizontal category distribution bars
  - Interactive color-coded Monthly Calendar (click any date to see daily activity details, notes, AND auto-fetched matched photo(s) from that week's Drive folder!)
  - Searchable/category-filterable daily activity list (responsive cards on mobile, structured list on desktop)
  - 48-week Drive Photo Gallery (`W01`–`W48`) with lazy per-week loading, direct "เปิดโฟลเดอร์ใน Google Drive" link, and Lightbox zoom.

- [ ] **Step 1:** Build `ActivityCalendar.tsx` (Thai month names + BE year display, Monday–Sunday or Sunday–Saturday grid, category dots, selected day highlight, month navigation).
- [ ] **Step 2:** Build `WeeklyGalleryPanel.tsx` (numeric week pills `W01`–`W48` with Thai date ranges, fetches `/api/weekly-photos/[week]` on demand with client-side Map cache, skeleton grid, Lightbox integration, graceful retry on network error).
- [ ] **Step 3:** Build `TeachingLogDashboard.tsx` combining KPI stats, category breakdown, `ActivityCalendar`, daily detail inspector (with automatic filename-matched Drive photo preview!), searchable log timeline, and `WeeklyGalleryPanel`.
- [ ] **Step 4:** Wire `src/app/teaching-log/page.tsx` as an async Server Component (`export const revalidate = 300`) calling `getTeachingLogData()` with graceful fallback notice if upstream Google fetch is temporarily unreachable.
- [ ] **Step 5:** Run `npm test`, `npx tsc --noEmit`, and `npm run build` to confirm everything compiles and passes, then commit.

---

### Task 7: Verification, Visual Audit (`impeccable`), `DESIGN.md`, Documentation & GitHub/Vercel Setup

**Files:**
- Create: `DESIGN.md`, `README.md`, `docs/google-setup.md`

**Interfaces:**
- Produces: Mechanically & visually verified production build, documented design system (`DESIGN.md`), Apps Script deployment guide, GitHub repository push / Vercel deployment workflow.

- [ ] **Step 1:** Run `npm test` and `npm run build` cleanly.
- [ ] **Step 2:** Start local production server (`npm run start`) and visually inspect rendered pages across desktop (`1440px`) and mobile (`390px`) viewports (using `impeccable` browser/shot & `impeccable detect --json`), checking live Google Sheet & Drive photo rendering on `/teaching-log`, PDF modals, contrast, overflow, and zero banned patterns.
- [ ] **Step 3:** Fix any visual, contrast, responsive, or detector findings in a single batched pass and re-verify.
- [ ] **Step 4:** Write `DESIGN.md` (documenting the built CDTI Architectural Tiled Glassmorphism system), `docs/google-setup.md` (optional Apps Script setup instructions for `Code.gs`), and `README.md` (local dev, updating Semester 2 data, GitHub & Vercel deploy).
- [ ] **Step 5:** Commit final verified work on `main`, check GitHub/Vercel CLI availability/auth, push to `https://github.com/iammxlk/TeachingPracticeWebsite.git` (or provide exact 1-minute push & Vercel connect steps if browser auth is needed).
