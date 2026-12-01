# Teaching Practice Portfolio Website — Design Specification

**Date:** 2026-12-01  
**Owner:** นายอนุพงศ์ พลายรักษา (อาร์ท) — ภาควิชาคอมพิวเตอร์ศึกษา มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.)  
**Practicum School:** โรงเรียนจิตรลดาวิชาชีพ แผนกเทคโนโลยีสารสนเทศ สถาบันเทคโนโลยีจิตรลดา (CDTI), ปีการศึกษา 2569  
**Mentor Teacher:** ครูกิจจารักษ์ หิรัญน้อย (ครูบิว)  
**GitHub Repository:** `iammxlk/TeachingPracticeWebsite`  
**Status:** Ready for User Approval

---

## 1. Intent & Why

The existing Teaching Practice Portfolio consists of separate HTML files originally built for embedding inside Google Sites using a Minecraft/Voxel neo-brutalist theme. That setup had key limitations:
- No unified top navigation bar or shared layout across pages (relied on Google Sites framing and hardcoded external Google Sites links).
- Visual style felt informal compared to the institutional prestige of Chitralada Technology Institute (CDTI) and formal evaluation needs of university supervisors (อาจารย์นิเทศก์) and mentor teachers (ครูพี่เลี้ยง).
- Missing and duplicated pages (Teaching Log was duplicated from Lesson Plans, Classroom Research was absent, and the Home menu linked to "เกี่ยวกับมหาวิทยาลัย" instead of "เกี่ยวกับโรงเรียน").
- Weekly teaching logs (already maintained across both semesters in Google Sheets) and 48 weekly Google Drive photo folders (`w1`–`w48`) were not surfaced interactively on the website.

This redesign creates a standalone, responsive, production-grade **Teaching Practice Portfolio** deployed on **Vercel** from GitHub (`iammxlk/TeachingPracticeWebsite`). It elevates the visual craft into a luminous **Architectural Tiled Glassmorphism** identity expressed in **CDTI's institutional colors (deep royal/navy blue, sky blue, and Chitralada yellow/gold)** while integrating live data directly from the owner's real Google Sheet and weekly Google Drive folders.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Complete 8-Page Information Architecture:** Dedicated routes for Home, About School (CDTI), Teaching Schedule, Lesson Plans, Teaching Log, Student Profile, Competency Evaluation, and Classroom Research (placeholder).
2. **Unified Responsive Navigation & Layout:** Custom-designed Glassmorphism Navbar (with active states and mobile drawer) and shared Footer across all pages, responsive across mobile, tablet, and desktop.
3. **Architectural Glassmorphism Redesign in CDTI Palette:** Replace the legacy Minecraft/Voxel look entirely with a crisp light canvas, subtle architectural gridlines, frosted beveled glass tile surfaces refracting blue/sky/gold gradients (inspired by the user's uploaded reference image), sharp pill tags, and high-contrast Thai/Latin typography.
4. **Live Teaching Log Powered by Real Google Sheet (Semesters 1 & 2/2569) + 48 Weekly Google Drive Folders:**
   - Parse both real tabs (`ภาคเรียนที่ 1/69` and `ภาคเรียนที่ 2/69`) automatically, normalizing mixed Buddhist Era (`2569`) and Gregorian (`2026`) dates and auto-classifying Thai activity entries into visual categories.
   - Display interactive monthly calendar statistics, KPI summary cards, category breakdown chart/bars, filterable daily activity records, and weekly photo galleries (`w1`–`w48`) with filename-to-Drive photo matching (including automatic `.HEIC` → JPEG thumbnail rendering).
5. **100% Preservation of Existing Semester 1/2569 Evidence:** Migrate every existing Google Drive image and PDF (profile, mentor, galleries, CDTI assets, schedule, 8 lesson plan booklets + full bundle, 2 evaluation booklets) cleanly, with responsive in-page PDF Viewer modals and full-screen image lightboxes.
6. **Clean Placeholders for Upcoming Items:** Purposeful empty/upcoming states for Semester 2/2569 Schedule/Lesson Plans/Evaluations and Classroom Research ("กำลังพัฒนาและปรับปรุง").
7. **GitHub + Vercel Production Delivery:** Local Git repo initialized for `iammxlk/TeachingPracticeWebsite`, ready for push and Vercel deployment with automatic Git deploys.

### Non-Goals
- Building an authentication system or web-based admin editor (all ongoing teaching log updates continue in Google Sheets and Google Drive).
- Adding a relational database or paid backend storage.
- Writing academic content for Classroom Research (user explicitly requested a placeholder page stating "กำลังพัฒนาและปรับปรุง").
- Creating a separate "About University (KMUTNB)" page (confirmed replaced with "เกี่ยวกับโรงเรียน"; KMUTNB details live on Student Profile and Footer).

### Anti-Goals
- Keeping leftover Minecraft/Voxel chunky borders, pixel fonts, or dirt/grass footers mixed into Glassmorphism.
- Shipping purple tones from the reference image instead of CDTI blue, sky, and yellow/gold.
- Low-contrast frosted glass panels where Thai body text becomes hard to read.
- Embedding raw white Google Drive folder iframes that break visual cohesion.
- Cramped desktop-only tables or broken PDF modals on mobile phones.

---

## 3. Approaches Considered & Selected

### A. Web Application Stack
1. **Next.js (App Router) + TypeScript + Tailwind CSS on Vercel *(Selected)***
   - *Trade-offs:* More structured codebase than plain HTML, but integrates natively with Vercel, provides server-side data fetching with ISR caching (fast loads, no browser CORS issues), shared layout/navigation, and clean TypeScript data contracts.
2. **Astro + Tailwind CSS**
   - *Trade-offs:* Fast static output, but interactive Teaching Log calendar/filters, Lightbox, and PDF Modal require React islands anyway; Next.js provides a unified React stack.
3. **Plain Static HTML / CSS / JS**
   - *Trade-offs:* Simplest files, but requires duplicating Navbar/Footer across 8 pages and cannot safely/cleanly cache Google Sheet + Drive folder fetches server-side.

### B. Google Sheets + Weekly Google Drive Folder Integration
1. **Google Apps Script Web App (`Code.gs`) + Built-in Live Public Google Sheet/Drive Server Fallback *(Selected & Verified)***
   - *Verified via Recon:* Both the user's Google Sheet (`1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0`, tabs `ภาคเรียนที่ 1/69` and `ภาคเรียนที่ 2/69`) and root weekly Drive folder (`1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_`, folders `w1`–`w48`) are publicly readable (`HTTP 200`), and Google Drive serves `.HEIC` thumbnails as standard `image/jpeg`.
   - *How it works:*
     - Ships a complete, tailored `google-apps-script/Code.gs` (with `CacheService` caching) ready to bind to the user's Sheet and configure via `APPS_SCRIPT_URL` in Vercel Env.
     - **Zero-wait Live Fallback:** When `APPS_SCRIPT_URL` is not yet configured, Next.js Server Components and cached Route Handlers (`/api/weekly-photos/[week]`) fetch directly from the verified public Google Sheet CSV exports and public Drive folder listings with ISR caching (`revalidate = 300`). This ensures the site displays **100% live real data immediately on Day 1** without blocking on manual Apps Script deployment, and seamlessly uses Apps Script whenever `APPS_SCRIPT_URL` is provided.
2. **Google Drive API v3 (GCP API Key)** — Rejected by user to avoid Google Cloud Console setup overhead.
3. **Manual per-image URLs / Embedded Drive iframe** — Rejected due to poor UX and visual mismatch with Glassmorphism.

### C. Design Execution Path
- **Code-first *(Selected)*** — Establish product truth (`PRODUCT.md`), visual direction contract (via Impeccable workflow), build directly in code, and verify visually + with Impeccable mechanical audit at finish.

---

## 4. Confirmed Builder Calls (Review During Approval)

The following engineering calls were settled cleanly based on verified data and best practices (user may override any of them):
1. **Content management split:** Keep the 7 relatively static/evidence pages (`/`, `/school`, `/schedule`, `/lesson-plans`, `/profile`, `/evaluation`, `/research`) driven by one clean typed file (`src/data/portfolio.ts`) for maximum speed and reliability, while `/teaching-log` pulls live from Google Sheets + weekly Google Drive folders.
2. **Privacy defaults:** Recommend setting `iammxlk/TeachingPracticeWebsite` as a **Private** GitHub repository (supported free on Vercel) and configuring `robots: { index: false, follow: false }` (`noindex, nofollow`) so anyone with the link (supervisors/mentors) has full access while personal phone number, birthdate, CDTI school photos, and graded evaluation PDFs stay off public search engines.
3. **Profile age calculation:** Auto-calculate Thai age dynamically from birthdate (`2004-09-12`) so `/profile` never goes stale.
4. **Live dual-mode Google data engine:** Support `APPS_SCRIPT_URL` as primary AND live public Sheet/Drive fetching with per-week lazy photo loading (`/api/weekly-photos/[week]`) as zero-setup fallback so all 2 semesters and 48 weeks load fast without Vercel timeouts.
5. **Duplicate `w21` folder handling:** Recon discovered two Drive folders labeled `w21-วันที่ 21/09/69-25/09/69` (`1d1QiqC7ycvhdHnWuvi7LC-r12auB01Ea` and `142mroddG7ViEaWzZ5ASaSkap4lvBytuX`); our loader automatically merges photos across duplicate week labels and deduplicates by file ID.
6. **GitHub & Vercel delivery flow:** Initialize local Git on branch `main`, verify local production build and responsive UI, then connect remote `https://github.com/iammxlk/TeachingPracticeWebsite.git`, push, and deploy to Vercel (using CLI if authenticated or concise guided step-by-step handoff where browser sign-in is required).

---

## 5. Verified Live Google Data Sources (`/teaching-log`)

### Google Sheet (Live Verified)
- **Spreadsheet ID:** `1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0`
- **URL:** `https://docs.google.com/spreadsheets/d/1lxNSxkAzEsFTUDt61fO7swBlIMyYe78Vrc8ltEIpap0/edit?usp=sharing`
- **Tabs Verified:**
  - `ภาคเรียนที่ 1/69` (`gid=724143025`) — ~126 lines covering May–September 2026 (`พฤษภาคม 2569` – `กันยายน 2569`)
  - `ภาคเรียนที่ 2/69` (`gid=2030352110`) — ~139 lines covering October 2026 onward (`ตุลาคม 2569` – `มีนาคม/เมษายน 2570`)
- **Actual Sheet Structure:**
  - Title banner row (`บันทึกการปฏิบัติงานฝึกประสบการณ์วิชาชีพครู...`)
  - Monthly section headers (`📅 เดือนพฤษภาคม 2569 (...)`, etc.)
  - Repeated 5-column table header: `วันที่ | กิจกรรม | รายละเอียดกิจกรรม | รูปภาพ | หมายเหตุ`
- **Parser Rules Required:**
  - Ignore empty rows, title banners, repeated header rows; extract monthly section labels for display grouping.
  - **Date Normalization:** Parse `D/M/YYYY`; if `YYYY > 2400`, convert Buddhist Era to Gregorian (`YYYY - 543`), e.g., `5/5/2569` and `11/5/2026` both normalize cleanly to ISO `2026-05-05` / `2026-05-11`.
  - **Auto-Categorization (No Sheet Edits Needed):** Classify each entry from Thai keywords in `กิจกรรม` + `หมายเหตุ`:
    - `teaching` (**การสอน / TA / คุมสอบ**): `สอน`, `TA`, `ช่วยสอน`, `คุมสอบ`, `สอบกลางภาค`, `สอบปลายภาค`
    - `prep` (**เตรียมการสอน & สื่อ**): `เตรียมการสอน`, `เตรียมแผน`, `สื่อการสอน`, `ตรวจงาน`
    - `activity` (**กิจกรรมโรงเรียน & ชมรม**): `ปฐมนิเทศ`, `กิจกรรม`, `ชมรม`, `ยืนเวร`, `จำหน่ายหนังสือ`, `จัดหนังสือ`, `ทัศนศึกษา`
    - `meeting` (**ประชุม / อบรม / นิเทศ**): `ประชุม`, `อบรม`, `นิเทศ`, `อธิการบดี`, `นำเสนอผลงาน`
    - `holiday` (**วันหยุด / ลา**): when `กิจกรรม` is `-`/empty and `หมายเหตุ` mentions `วันหยุด`, `หยุด`, `ลากิจ`, `ลาป่วย`
    - `other` (**อื่นๆ**): fallback for any unmatched active record
  - **Photo Filenames:** Column D (`รูปภาพ`) lists zero, one, or multiple space/comma-separated filenames (e.g., `IMG_7943.JPG`, `IMG_7953.HEIC`, `IMG_8801.JPG IMG_8918.JPG`) or `-`. Match filenames case-insensitively against photos inside the corresponding week's Drive folder so clicking a day displays its matched photo(s).

### Google Drive Weekly Photo Folders (Live Verified)
- **Root Folder ID:** `1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_`
- **URL:** `https://drive.google.com/drive/folders/1Mc7DgoGcVnYV7ab2NSvhY_xBNy7nNdt_?usp=sharing`
- **Structure Verified:** 49 subfolders covering **48 weeks** (`w1-วันที่ 5/05/69-8/05/69` through `w48-วันที่ 29/03/70-02/04/70`, with `w21` appearing twice and merged automatically).
- **Sorting & Date Mapping:** Parse week number `w(\d+)` for natural numeric sorting (`w1, w2, ..., w48` instead of alphabetical `w1, w10, w11`) and parse date range (`DD/MM/YY-DD/MM/YY` in BE `69`→`2026`, `70`→`2027`) to map each date entry to its exact week folder and semester (`w1–w21` ≈ Semester 1/2569, `w22+` / Oct 2026+ ≈ Semester 2/2569).
- **Image Rendering:** Use `https://drive.google.com/thumbnail?id={FILE_ID}&sz=w1000` (grid) and `sz=w1600` (lightbox), which Google Drive serves as `image/jpeg` even for iPhone `.HEIC` files.

---

## 6. Site Architecture & Page Specifications

### Global Navigation & Chrome
- **Sticky Architectural Glass Navbar:**
  - Brand mark / Home link: CDTI emblem/monogram + `อนุพงศ์ พลายรักษา`
  - 8 routes cleanly arranged on desktop + smooth responsive mobile menu drawer:
    1. `หน้าแรก` (`/`)
    2. `เกี่ยวกับโรงเรียน` (`/school`)
    3. `ตารางสอน` (`/schedule`)
    4. `แผนการสอน` (`/lesson-plans`)
    5. `บันทึกการฝึกสอน` (`/teaching-log`)
    6. `นักศึกษาฝึกสอน` (`/profile`)
    7. `แบบประเมิน` (`/evaluation`)
    8. `วิจัยในชั้นเรียน` (`/research`)
- **Global Footer:** Deep architectural navy-glass footer with author credit (`นายอนุพงศ์ พลายรักษา — ภาควิชาคอมพิวเตอร์ศึกษา มจพ.`), phone & email links, and route shortcuts.

### Pages Summary
1. **`/` (หน้าแรก):** Architectural frosted glass tile hero in CDTI navy/sky/gold, student portrait + placement highlight, quick-access 8-page bento directory, Mentor Teacher spotlight (ครูกิจจารักษ์ หิรัญน้อย / ครูบิว), and Semester 1/2569 teaching & activity photo showcase (with Lightbox) + Semester 2/2569 upcoming state.
2. **`/school` (เกี่ยวกับโรงเรียน — CDTI):** Logo, campus building showcase, vision `"เรียนคู่งาน งานคู่เรียน"`, institutional symbols (สีเหลือง-ฟ้า, ต้นราชพฤกษ์, พระมหามงกุฎ ร.๙), 3-milestone timeline (2498 / 2547 / 2561), and Dusit Palace address card.
3. **`/schedule` (ตารางสอน):** Semester 1/2569 timetable image with click-to-zoom Lightbox + open-full-size link, plus Semester 2/2569 placeholder.
4. **`/lesson-plans` (แผนการจัดการเรียนรู้):** Semester 1/2569 course `21901-2002` การสร้างเว็บไซต์ — featured full bundle PDF + 8 individual unit/mini-project PDFs opening in a responsive PDF Viewer Modal (+ open-in-new-tab fallback for mobile), plus Semester 2/2569 placeholder.
5. **`/teaching-log` (บันทึกผลการฝึกสอน):** Semester switcher (`ภาคเรียนที่ 1/69` / `ภาคเรียนที่ 2/69` / `รวมทั้งหมด`), KPI stat cards (วันปฏิบัติงาน, วันเข้าสอน/TA, วันเตรียมการสอน, กิจกรรมโรงเรียน, วันประชุม/อบรม, จำนวนสัปดาห์ที่มีโฟลเดอร์ภาพ), interactive color-coded **Monthly Calendar** (click any date to inspect that day's activity, notes, and matched Drive photo), searchable/filterable daily activity timeline, and **Weekly Google Drive Photo Gallery** (`w1`–`w48`) with lazy per-week photo fetching & full-screen Lightbox.
6. **`/profile` (ข้อมูลนักศึกษาฝึกสอน):** Portrait, active practicum badge, personal info (birthdate `12 กันยายน 2547`, auto-calculated age), education (มจพ. คอมพิวเตอร์ศึกษา 4 ปี), practicum placement, and one-click copy/call/email contact cards.
7. **`/evaluation` (แบบประเมินสมรรถนะวิชาชีพครู):** Semester 1/2569 Book 1 (ครูพี่เลี้ยง) & Book 2 (อาจารย์นิเทศก์) opening in the PDF Viewer Modal, plus Semester 2/2569 upcoming cards.
8. **`/research` (วิจัยในชั้นเรียน):** Dignified Glassmorphism status page clearly stating **"กำลังพัฒนาและปรับปรุง"** with navigation links back to core portfolio sections.

---

## 7. Complete Legacy Asset & Copy Manifest (Preserved From Old HTML)

All existing Google Drive file IDs and factual copy from the legacy HTML are preserved verbatim in `src/data/portfolio.ts`:

### Student & Mentor Profile
- **Student Name:** `นายอนุพงศ์ พลายรักษา` (ชื่อเล่น: `อาร์ท`)
- **Birthdate:** `12 กันยายน 2547` (`2004-09-12`)
- **Education:** `นักศึกษาชั้นปีที่ 4 ภาควิชาคอมพิวเตอร์ศึกษา (หลักสูตร 4 ปี)` — `มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ`
- **Practicum Placement:** `โรงเรียนจิตรลดาวิชาชีพ แผนกเทคโนโลยีสารสนเทศ` (`ปีการศึกษา 2569`)
- **Phone:** `065-920-6718`
- **Email:** `s6602041620149@email.kmutnb.ac.th`
- **Student Intro Copy:** *"เว็บไซต์นี้จัดทำขึ้นเพื่อรวบรวมข้อมูล หลักฐาน และนำเสนอผลการปฏิบัติการสอนในสถานศึกษา โดยบูรณาการความรู้ทางวิชาการและทักษะวิชาชีพครู ข้อมูลทั้งหมดถูกจัดเรียงอย่างเป็นระบบเพื่อการประเมินและการศึกษา"*
- **Student Portrait Drive ID (Home Hero & `/profile`):** `1hsfGrH5bwU2EK3KwKPWcr6MXV1XyISz2`
- **Mentor Teacher:** `ครูกิจจารักษ์ หิรัญน้อย` (`ครูบิว`) — *"ครูพี่เลี้ยงผู้ดูแลและให้คำปรึกษาตลอดการปฏิบัติการสอน"*
- **Mentor Portrait Drive ID:** `1tndWW_7CmYWKj61C9vyTrU99qdRNaL8n`

### Home Page Showcase — Semester 1/2569 Galleries
- **บรรยากาศการสอน (4 photos):**
  1. `1dn98s7-f6D9gjCTzcfVcSatgdpLbK-BE` (บรรยากาศการสอน 1)
  2. `1MSOrW1yXHD1noKp1kNOipEdY77zBhOcy` (บรรยากาศการสอน 2)
  3. `1pRoSYLjohhuS43MjP42dhKsuS8m8jBuw` (บรรยากาศการสอน 3)
  4. `1Gb0ow626Y9Yoh8QEFz-fXVQAZFHCCmDg` (บรรยากาศการสอน 4)
- **รูปภาพกิจกรรมต่างๆ (6 photos):**
  1. `1t3T0wYkSQCtbHt9TSmzlXNKDfgiSRiX_` (รูปภาพกิจกรรม 1)
  2. `1c_VCHgHHb3cfWz7Z-OkYjqILUbJtNdhM` (รูปภาพกิจกรรม 2)
  3. `1dpUts8KAJqjJwuMULUPETLE7iHKQ7vDu` (รูปภาพกิจกรรม 3)
  4. `11KbX_2rvmoypsj_U7iv65hbqNbM_nr9c` (รูปภาพกิจกรรม 4)
  5. `1LCRRxhx77ibawN1UZ3dqsx2bXLifEYQs` (รูปภาพกิจกรรม 5)
  6. `1qu8N6OfnVQ_Ijj0hagP7khVszKDNUZJH` (รูปภาพกิจกรรม 6)

### About School — CDTI (`/school`)
- **CDTI Logo Drive ID:** `1qh1a7VN2rJysJQYzxdS5wpEsb-myED46`
- **Building Photo Drive ID:** `1k310Mcjkop9wLmrCZG0SNBhRHl7glQkk`
- **School Summary Copy:** *"สถาบันการศึกษานำร่องการจัดการศึกษาตามแนวพระราชดำริ เน้นเทคโนโลยีและนวัตกรรม เพื่อสร้างคนดี มีฝีมือ มีวินัย และจรรยาบรรณวิชาชีพ"*
- **Vision & Philosophy Copy:** `"เรียนคู่งาน งานคู่เรียน"` — *"จัดการศึกษาในสายวิชาชีพ มุ่งเน้นสร้างสมรรถนะการทำงานจริง (Work-Integrated Learning) ควบคู่ไปกับความรู้ทางวิชาการ"*
- **Address:** `สถาบันเทคโนโลยีจิตรลดา อาคาร ๖๐ พรรษา ราชสุดาสมภพ สำนักพระราชวัง สนามเสือป่า ถนนศรีอยุธยา แขวงดุสิต เขตดุสิต กรุงเทพมหานคร 10300`

### Schedule (`/schedule`)
- **Semester 1/2569 Timetable Drive ID:** `15qyyuz5kJpOrhHp5bKZS60YIPNyVJI83`

### Lesson Plans (`/lesson-plans`) — Semester 1/2569
- **Course:** รหัสวิชา `21901-2002` วิชาการสร้างเว็บไซต์ (`Website Creation`)
- **รวมเล่มฉบับสมบูรณ์ (Full Version):** `1MJr631Di8-AdAXyMQccDSqEXoDfMYSf6`
- **Individual Booklets:**
  1. แผนการสอน เล่มที่ 1 — `หน่วยที่ 1.1` (`1rKprIB4W5eyi_IRIjFW_vOwk9IT1bPBd`)
  2. แผนการสอน เล่มที่ 2 — `หน่วยที่ 1.2` (`1iM1Cy4nPcB6Gk4fkPfRtV4P5aDaMMKnr`)
  3. แผนการสอน เล่มที่ 3 — `หน่วยที่ 2.1` (`1y8Ry-5q7joyXhc_9JFpdAkPXr389jnrW`)
  4. แผนการสอน เล่มที่ 4 — `หน่วยที่ 2.2` (`1kbjDi8SuN5rzREKfB7Jenz-tqIsPYfD7`)
  5. แผนการสอน เล่มที่ 5 — `หน่วยที่ 2.3` (`1dezyOUFygxnuMAHrTtADFnQYJ79nV5fi`)
  6. แผนการสอน เล่มที่ 6 — `หน่วยที่ 3.1` (`1LivteY3GG5Q5rS0ot3EUn0DyQo7ALEW3`)
  7. แผนการสอน เล่มที่ 7 — `หน่วยที่ 3.2` (`1NAzlZBQaopuIQuS4uRxwfabGW1Ktizr3`)
  8. แผนการสอน (Mini-Project) — `มินิโปรเจกต์นักเรียน` (`1wP8g31ytbF4x-45zHg7dQrANF2R8ff-C`)

### Competency Evaluations (`/evaluation`) — Semester 1/2569
- **Book 1 (ครูพี่เลี้ยง — ครูกิจจารักษ์ หิรัญน้อย):** `1Q6PwxYjQ3ZX3-H2syR8QE2wjOOw1L4iT`
- **Book 2 (อาจารย์นิเทศก์ — อาจารย์จากมหาวิทยาลัยฯ):** `1jQUX6-QpSDSFUVCC3feWLKOtrRsUctYg`

---

## 8. Left to the Builder

- Complete visual design system formalization via Impeccable (`PRODUCT.md`, surface direction contract via `concept-seed`, Thai + Latin typography pairing, exact CDTI blue/sky/gold color ramp & frosted glass tile tokens, motion physics, and final `DESIGN.md` + `impeccable detect` verification).
- Component-level polish and resilience (loading skeletons, graceful image error fallbacks, Escape/Arrow keyboard navigation in Lightbox & PDF Modal, touch-friendly mobile drawers/modals).
- `google-apps-script/Code.gs` + `docs/google-setup.md` + `README.md` with GitHub & Vercel deployment instructions.
