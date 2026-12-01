# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel from GitHub (`iammxlk/TeachingPracticeWebsite`). Live Teaching Log integrates with Google Sheets (public CSV exports + ready-to-deploy Google Apps Script Web App) and weekly Google Drive photo folders.

## Users

- **Primary evaluators:** University practicum supervisors (อาจารย์นิเทศก์ มจพ.) and mentor teacher (ครูกิจจารักษ์ หิรัญน้อย / ครูบิว, โรงเรียนจิตรลดาวิชาชีพ) inspecting teaching evidence, lesson plans, competency evaluations, and daily teaching logs on desktop or mobile.
- **Secondary audience:** School administrators, fellow education students, and future employers reviewing Mr. Anupong Plairaksa's IT teaching portfolio.
- **Owner:** นายอนุพงศ์ พลายรักษา (อาร์ท) maintaining ongoing Semester 1–2/2569 logs and weekly photo folders via Google Sheets and Google Drive.

## Product Purpose

Present a credible, structured, responsive Teaching Practice Portfolio documenting a full academic year (Semesters 1 & 2 / 2569) of IT teaching practicum at Chitralada Vocational School (CDTI). Success means an evaluator can inspect any lesson plan PDF, competency evaluation, timetable, school context, or specific date in the teaching log (complete with that day's matched classroom photo) within seconds on either phone or laptop.

## Positioning

Unlike static Google Sites embeds or generic student portfolios, this site combines live calendar analytics and automatic filename-to-Google-Drive photo matching across 48 real practicum weeks with an institutional, high-craft web presentation tailored specifically to Chitralada Technology Institute's identity.

## Operating Context

- Core evidence (profile, mentor, CDTI history/assets, Semester 1/2569 schedule, 8 Website Creation lesson plan PDFs + full bundle, 2 evaluation PDFs) lives in Google Drive and is indexed via `src/data/portfolio.ts`.
- Ongoing daily logs live in Google Sheet (`1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0`, tabs `ภาคเรียนที่ 1/69` and `ภาคเรียนที่ 2/69`), with weekly photos stored across 48 Google Drive subfolders under `1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_`.
- Accessed via direct link by supervisors/mentors; site is configured as `noindex, nofollow` to protect student/school photos, personal contact details, and evaluation records from public search indexing.

## Capabilities and Constraints

- 8 dedicated routes: `/` (Home), `/school` (About CDTI), `/schedule` (Teaching Schedule), `/lesson-plans` (Lesson Plans), `/teaching-log` (Teaching Log Calendar, Stats & 48-Week Drive Gallery), `/profile` (Student Profile), `/evaluation` (Competency Evaluation), `/research` (Classroom Research placeholder: "กำลังพัฒนาและปรับปรุง").
- Must normalize mixed Buddhist Era (`2569`) and Gregorian (`2026`) dates from the Google Sheet without requiring the owner to modify existing spreadsheet rows.
- Must render `.HEIC` iPhone photos cleanly via Google Drive `thumbnail?id=...&sz=w1000` (served as `image/jpeg`).
- Must merge duplicate `w21` folders cleanly and load weekly Drive folder photos lazily per selected week so 48 weeks remain fast on Vercel.
- Dual-mode data loader: supports optional `APPS_SCRIPT_URL` primary endpoint plus live public Sheet CSV & Drive folder fetching fallback out of the box.

## Brand Commitments

- **Pinned Visual Direction:** Architectural Fluted/Tiled Glassmorphism inspired by the user's uploaded reference image — light architectural canvas with subtle vertical grid lines and frosted beveled glass tiles refracting luminous color fields — shifted strictly from purple to **CDTI institutional colors: deep royal/navy blue, sky blue, and Chitralada yellow/gold**.
- **Replacement World:** Completely replaces the legacy Minecraft/Voxel neo-brutalist theme (no pixel fonts, no chunky dark block borders, no dirt/grass footer).
- **Language:** Formal, clear, respectful Thai academic/professional voice throughout.

## Evidence on Hand

- All Semester 1/2569 Google Drive asset IDs preserved verbatim in `docs/superpowers/specs/2026-12-01-teaching-practice-portfolio-design.md` (profile portrait, mentor portrait, 4 teaching photos, 6 activity photos, CDTI logo, campus building photo, timetable image, 1 full bundle + 8 lesson plan PDFs, 2 evaluation PDFs).
- Live verified Google Sheet with 2 semesters of real practicum records (`1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0`).
- Live verified Google Drive root folder with 48 weekly photo subfolders (`1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_`).
- Explicit absences (must not fabricate): Semester 2/2569 timetable image, Semester 2/2569 lesson plan PDFs, Semester 2/2569 evaluation PDFs, Semester 2/2569 Home showcase photos, and Classroom Research paper (all shown as dignified upcoming/in-development states).

## Product Principles

1. **Evidence first, ornament second:** Every visual surface clarifies and frames real practicum documents, dates, and photos rather than competing with them.
2. **Zero-friction maintenance:** The owner never has to reformat existing Google Sheet rows or manually paste individual photo links.
3. **Evaluator-ready on every device:** Timetables, PDFs, calendars, and photo galleries remain crisp and effortless on phones as well as widescreen monitors.
4. **Institutional dignity with IT craft:** Balances royal-school formality (CDTI) with refined modern web engineering fitting a Computer Education senior.

## Accessibility & Inclusion

- High-contrast text (≥4.5:1 body, ≥3:1 large headings) on every frosted glass and colored surface.
- Full keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`, visible focus rings) across Lightbox, PDF Modal, and Calendar controls.
- Mobile-friendly PDF open-in-new-tab fallback alongside embedded Drive `/preview`.
