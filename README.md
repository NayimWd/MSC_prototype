# IMSC Bogura: Website Prototype

A redesigned website prototype for **Independent Model School & College, Bogura** (EIIN 139418), built to pitch to the school.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. English and Bangla, light and dark mode.

> **All people, numbers and dates are sample data.** Real data: school name, EIIN, address, founding year, logo, and the Chairman's and Principal's names, photos and messages.

## Run

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
npm run lint
```

Node 20 or newer is recommended. No environment variables are needed.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Rotating marketing banner, quick result lookup, stats, quick links, notice board, leadership messages, urgent-notice ticker |
| `/notices`, `/notices/[id]` | Search and category filter, detail page, print / PDF |
| `/results` | Marksheet (exam + class + roll or ID), merit list, fail list, print |
| `/routines` | Class, section and day filter, today highlight, full-week view, print |
| `/academics` | Tabs: book list, syllabus, seat info, fees, dress code. Use `?tab=books\|syllabus\|seats\|fees\|dress` and `&class=6`–`12` |
| `/teachers`, `/teachers/[id]` | Search and department filter, profile page |
| `/students`, `/students/[class]`, `/students/[class]/[id]` | Class, then section and shift, then student detail. Guardian contact is masked |
| `/about` | Tabs: committee, donors, staff. Use `?tab=committee\|donors\|staff` and `&filter=` |
| `/leadership` | Chairman's and Principal's messages (Bangla, from the school) |
| `/proposal` | Proposal page: what exists today, what we improve, what is new, user journeys, what the school provides |

Every route has its own `loading.tsx` (skeleton) and `error.tsx` (error boundary). Detail routes also have a not-found page.

## Project structure

```
src/
  app/                 Routes (one folder per page) and globals.css (color tokens)
  components/
    ui/                Card, Badge, Button, Skeleton, EmptyState, PageHeader
    shared/            FilterChips, SearchBox, PrintButton, NoticeCard, MarksheetView, ...
    layout/            Navbar, footer, notice ticker, language and theme toggles, developer card
    home/              Hero banner
    academics/         Tab views for the academics hub
    about/             Person card for the About page
    providers/         Language provider
  data/                Sample data, one file per topic
  lib/                 api.ts and people-api.ts (mock API), i18n.ts, lang-server.ts, utils.ts
public/                logo.jpg and leaders/ photos
```

## Things to customise

| What | Where |
| --- | --- |
| Brand colors | `src/app/globals.css`: `--primary`, `--secondary`, `--accent` (light and `.dark` blocks). Primary `#0D47A1`, secondary `#1E293B`, accent `#E67E22` |
| Hero gradient | `--hero-from` and `--hero-to` in `src/app/globals.css` |
| Hero slides (text and links) | `slideCopy` in `src/app/page.tsx` |
| Default language (Bangla) | `src/lib/lang-server.ts` |
| Default theme (light) | `themeScript` in `src/app/layout.tsx` |
| Navbar links | `links` in `src/components/layout/navbar.tsx` and `nav` in `src/lib/i18n.ts` |
| Texts in both languages | `src/lib/i18n.ts` for shared words. Page-specific text sits in each page or data file as `{ en, bn }` |
| School details (EIIN, phone, email, address) | `src/data/school.ts` |
| Privacy switch for student contact | `privacy.maskStudentContact` in `src/data/school.ts` |
| Developer card above the footer | `src/data/developer.ts` (`show: false` hides it) |
| Leader names, photos, messages | `src/data/leadership.ts`, photos in `public/leaders/` |
| Seats, fees, books, syllabus, dress code | `src/data/academics.ts` |
| Committee, donors, staff | `src/data/people.ts` |
| Proposal page text and feature status | `src/data/proposal.ts` (`built`, `partial` or `planned`) |
| Notices, routines, students, teachers, results | `src/data/*.ts` |

### Replacing sample data with real data

- Edit the files in `src/data/`. Pages need no change.
- For a real backend, replace the function bodies in `src/lib/api.ts` and `src/lib/people-api.ts` with `fetch()` calls. They are async and slightly delayed on purpose, so the loading skeletons are real.

## Code conventions

- Colors come from CSS variable tokens (`bg-primary`, `text-muted-foreground`, ...). No raw Tailwind colors.
- Class names are merged with the `cn` helper in `src/lib/utils.ts`.
- UI uses the custom components in `src/components/ui/`. No component library is installed.
- All visible text is bilingual: `{ en, bn }`. Language is stored in a `lang` cookie and read on the server. There is no i18n library.
- Light and dark mode are hand-written. There is no theme library.
- `next.config.ts` has Cache Components turned off on purpose, because pages render per request using the language cookie.
- Accent orange is for bars, badges and decoration, not small text on white (low contrast).

## Not built yet

Admission portal with seat counter and application form, photo and video gallery, academic calendar, achievements, facilities and transport, attendance dashboard, fee and payslip lookup, role-based portal gateway, office admin dashboard, global search, contact page with map, downloads page.

## Documents

- `requirement.md` (English) and `requirement.bn.md` (Bangla): plain-language proposal and feature list for the school authorities
- `HANDOFF.md`: working notes and decisions
- `AGENTS.md`: notes for AI coding assistants

## Before presenting

- [ ] Replace sample data with the school's real data, or keep the "Sample data" notes visible
- [ ] Confirm the school's phone, email and the Bangla spelling of the address
- [ ] Confirm the Principal's committee role (Member Secretary) with the school
- [ ] Get an approved English translation of the leadership messages
- [ ] Test on a real phone, in both languages and both themes