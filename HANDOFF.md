# Handoff: IMSC Bogura website pitch and prototype

Paste this file into a new Claude chat (together with `imsc-school.zip` if you want code help) to continue.

## 1. Goal
Nayim (self-taught MERN developer, Rajshahi, no formal work experience) will pitch a redesigned website to
**Independent Model School & College, Bogura** (current site: https://www.imscbogra.edu.bd/). The pitch is:
- a working **prototype** (Next.js + Tailwind, dummy data), and
- a **plain-language requirement/feature document** (`requirement.md` or `feature.md`) written for non-technical school authorities.

User preference: keep answers short and necessary.

## 2. What is known about the current site
Claude could **not** read the site itself (the page is JavaScript-rendered; fetch returned only the title and
placeholder meta tags). Everything below comes from Nayim's own audit, not from Claude's verification.
- Title: "INDEPENDENT MODEL SCHOOL AND COLLEGE". Meta description is literally "Description"; keywords "Keyword1, Keyword2" (unedited template placeholders, seen directly by Claude).
- Footer credit reportedly "© 2020, Designed & Developed by Netizen IT Ltd."; shows a "JavaScript disabled" fallback message. Contact email reportedly imscbogra@gmail.com (**still to verify**).
- **Confirmed from the school's own text (Nov 27):** EIIN 139418; address Staff Quarter Road, Malotinagar, Bogura; established 2016 (from the logo); Chairman Professor Dr. Sheikh Md. Rezaul Amin Ferdowsi; Principal Prof. Md. Saiful Islam Zoarder. Nayim says the chairman's and principal's messages are the only real content left on the school's site; everything else there is incomplete and out of date.
- Do not claim a specific CMS or template name ("Neti CMS / Eduman" was a guess).
- Existing sections (38 features in Nayim's `EXISTING_FEATURES.md`): news, notice board, important links, welcome/history,
  student / teacher / committee / donor / staff lists, photo / video / download corner, academics (book list, dress code,
  seat info, syllabus, fees, find payslip), attendance (institute / section / student), routines (class / exam / online),
  semester results (merit, section-wise, fail list, student-wise), student and parent portal login, contact form, visit counter.
- Nayim's `IMPROVEMENTS_AND_MISSING_FEATURES.md` lists 11 upgrades to existing features plus 7 additions: online admission
  portal with seat counter, EN | বাংলা switcher, principal/chairman messages, academic calendar, achievements,
  transport/facilities, simple admin dashboard.
- Not measured: performance. A Lighthouse mobile score would turn "slow / not responsive" into a fact.

## 3. Decisions made
- Stack: Next.js (App Router) + TypeScript + Tailwind 4, dummy data, modern SaaS-style UI.
- Light/dark mode, hand-written (no theme library); bilingual EN | বাংলা via a `lang` cookie and manual dictionary (no i18n library).
- Every route gets its own skeleton (`loading.tsx`), error boundary (`error.tsx`) and not-found page.
- People sections: list, then filter, then detail. Student guardian phone/address are masked via one flag
  (`privacy.maskStudentContact` in `src/data/school.ts`). Final privacy policy is to be agreed with the school.
- Nayim's code conventions: own `cn` helper (clsx + tailwind-merge), CSS-variable color tokens (no raw Tailwind colors),
  custom components (Card, Badge, Button, Skeleton, EmptyState), shadcn-style primitives allowed but not installed yet,
  prefers free/zero-cost options.
- Brand colors (picked from the school's site): primary `#0D47A1` (dark mode `#3B82F6`), accent `#E67E22` (dark `#F59E0B`),
  secondary `#1E293B`. Already applied in `src/app/globals.css`.

## 4. Current state (delivered as `imsc-school.zip`)
Built and verified (lint + production build pass; every route checked at runtime; no mobile horizontal overflow):
- `/` home: hero, quick result lookup, stats, quick links, notice board, chairman and principal message cards, urgent-notice ticker
- `/leadership`: full Bangla messages of the Chairman and Principal (shown in Bangla in both languages; no English translation exists yet)
- `/notices`, `/notices/[id]`: search, category filter, detail, print
- `/results`: exam + class + roll/ID marksheet (GPA, grade, class position), merit list, fail list, print
- `/routines`: class / section / day filter, today highlight, full-week view, print
- `/teachers`, `/teachers/[id]`: search, department filter, profile
- `/students`, `/students/[class]`, `/students/[class]/[id]`: class, section/shift filter, detail with masked contact

Key files: `src/data/*.ts` (sample data), `src/lib/api.ts` (mock async API with delay; swap for `fetch()` later),
`src/lib/i18n.ts` + `lang-server.ts` (language), `src/components/ui/*` and `shared/*`, `src/app/globals.css` (tokens).
Sample marksheet to try: class 8, roll 3, or ID `IMSC-08A-03`.
Sample data: student/teacher names, IDs, marks, notices, routines. Real data: school name, EIIN, address, founding year, chairman and principal names and messages, logo (`public/logo.jpg`, favicon `src/app/icon.png`). School phone 01713659380 was supplied by Nayim. Leader photos (`public/leaders/`) and a developer credit card above the footer (`src/data/developer.ts`, with a `show` flag; Nayim's own phone is left empty until he fills it in) were added on Nov 27.
The Bangla school name now uses the school's own spelling (ইনডিপেনডেন্ট মডেল স্কুল এ্যান্ড কলেজ).
Message text fixes made: "বগুডনিয়মিত" to "বগুড়া। নিয়মিত", "এলক্ষ্যে" to "এ লক্ষ্যে", "মঙ্গলালেোকে" to "মঙ্গলালোকে". The chairman's last paragraph (thanks for compiling "this prospectus") was left out because it was written for a printed prospectus. Photos: the brown-suit portrait is the Chairman and the blue-shirt portrait is the Principal (Nayim confirmed on Nov 27). Bangla place spelling "মালতিনগর" is our guess; confirm.

Run: `npm install` then `npm run dev`. Note: `next.config.ts` has Cache Components turned off on purpose (pages render per request using the language cookie).

**Colors:** Nayim rejected a logo-sampled palette and wants his own given palette (primary #0D47A1, secondary #1E293B, accent #E67E22; dark-mode variants in `globals.css`). His palette has no danger/red value, so `--danger` (#dc2626) and `--success` are placeholder defaults: **ask him for the danger color**. Accent use: heading bars, photo rings, Today/Pinned/Admission badges, ticker dots, footer top line. Danger use: Urgent tags only. Never use accent as small text on white (low contrast).

**Notice bar:** always-animated marquee on every screen size (constant speed, pause on hover/focus, pause button; deliberately NOT disabled for reduced-motion at Nayim's request). Urgent notices come first, with a red Urgent tag.

**Speeches:** each has a title band ("Message from the Chairman" / "চেয়ারম্যানের বাণী", "অধ্যক্ষের বাণী") on home and `/leadership`. Developer card shows a placeholder phone `017XXXXXXXX` until Nayim supplies his number.

## 5. Not built yet
Academics hub (book list, syllabus, fees, dress code, seat info), photo/video gallery with lightbox, admission portal with
seat counter and inquiry form, academic calendar, achievements, transport and facilities, attendance dashboard,
fee/payslip lookup, committee / donor / staff lists, role-based portal gateway (student, parent, teacher, admin),
admin dashboard, global search (Cmd/Ctrl+K), contact page with map, downloads page.

## 6. Suggested next steps
1. Ask Nayim: build the next phase (gallery, academics hub, admission, calendar) or write the plain-language `requirement.md` first.
2. Write `requirement.md` in common-person language, grouped as: what exists today, what we improve, what is new, what the school needs to provide (logo, photos, real data, privacy decisions).
3. Before pitching: replace sample data, confirm phone/email and the footer credit, decide on English translations of the two messages, run Lighthouse on the current site, and test the prototype on a real phone.

## 7. Tool limits seen in the previous chat
- Claude could not fetch the school's site content or robots.txt/sitemap; browser control is not available on the free plan.
- The workspace can run Node/npm and a headless Chrome for screenshots of the local build; a live preview cannot be hosted from the chat, so the project is delivered as a zip.
