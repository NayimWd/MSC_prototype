# IMSC Bogura — Website Prototype

Next.js 16 (App Router) + TypeScript + Tailwind 4. All data is **sample data**.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production check
```

Node 20+ recommended.

## What is built (Phase 1–2)

| Route | What it shows |
| --- | --- |
| `/` | Hero, quick result lookup, stats, quick links, notice board, principal's message, urgent-notice ticker |
| `/notices`, `/notices/[id]` | Search + category filter, detail page, print/PDF |
| `/results` | Marksheet (exam + class + roll/ID), merit list, fail list, print |
| `/routines` | Class + section + day filter, today highlight, full-week view, print |
| `/teachers`, `/teachers/[id]` | Search + department filter, profile page |
| `/leadership` | Chairman and Principal messages (Bangla, from the school) |
| `/students`, `/students/[class]`, `/students/[class]/[id]` | Class → section/shift filter → student detail, guardian contact masked |

Every route has its own `loading.tsx` (skeleton), `error.tsx` (error boundary) and not-found page.
Light/dark mode and EN | বাংলা switch are in the navbar.

## Things to customise

- **Brand colors:** `src/app/globals.css` → `--primary` and `--accent` (light and `.dark` blocks). Current values are the school's colors (primary #0D47A1, accent #E67E22).
- **School details:** `src/data/school.ts` (EIIN, phone, email, address). Verify EIIN and email against the school before pitching.
- **Developer credit card (above footer):** `src/data/developer.ts` — set `show: false` to hide it, fill in `phone` to show a phone button.
- **Leader photos:** `public/leaders/`, linked from `src/data/leadership.ts`.
- **Privacy switch:** `privacy.maskStudentContact` in `src/data/school.ts`.
- **Sample data:** `src/data/*.ts`. Names, IDs and marks are generated, not real.
- **Real backend later:** replace the function bodies in `src/lib/api.ts` with `fetch()` calls; pages do not need to change.

## Not built yet (from the feature plan)

Academics hub, gallery (photo/video), admission portal, academic calendar, achievements, transport/facilities,
attendance dashboard, fee/payslip lookup, committee/donor/staff lists, role-based portal gateway, admin dashboard,
global search (⌘K), contact page with map.
