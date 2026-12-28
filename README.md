# LTO Exam Master PH

A bilingual (**English / Tagalog**) single-page web application for reviewing and simulating the **Philippine Land Transportation Office (LTO)** Driver's License theoretical examinations, modeled on the official **Filipino Driver's Manual**, **LTMS Portal**, and Philippine traffic laws (**RA 4136**, **RA 10930**, **RA 10913**, **RA 10054**, **RA 10586**, **RA 10666**, **RA 8750**, **RA 11229**).

---

## Exam Passing & Timing Reference

| Exam Case / Module | Official LTO Items | Time Limit | Passing Score | Core Question Set |
| --- | --- | --- | --- | --- |
| **Module 1: TDC (Student Permit)** | 60 items (Driving School) | 60 mins | 80% (48/60) | `TDC-01` to `TDC-08` (8 Core) |
| **Module 2: Non-Professional DL** | 60 items (LTO Automated) | 60 mins | 80% (48/60) | `NPRO-01` to `NPRO-08` (8 Core) |
| **Module 3: Add DL Code (2W → 4W / B → A / B → C)** | 60 items (All DL Codes) | 60 mins | 80% (48/60) | `ADD-01` to `ADD-06` (6 Core) |
| **Module 4: Professional DL (PUV / Heavy)** | 60 items (LTO Automated) | 60 mins | 80% (48/60) | `PRO-01` to `PRO-06` (6 Core) |
| **Module 5: CDE License Renewal** | 25 items (LTMS Portal) | Untimed | 50% (13/25) | `CDE-01` to `CDE-05` (5 Core) |

---

## Key Features

- **Examinee Onboarding Landing Page**: First-time users enter their name (or continue as guest) and optionally pick a target LTO exam track. The examinee's name personalizes the dashboard and appears on exported PDF exam reports.
- **Complete LTMS Exam Modes & Bridging Tracks**:
  - **Study Mode**: Untimed practice with instant right/wrong feedback, legal citations, and bilingual instructor rationales.
  - **LTO Simulation Mode**: Official countdown timer (or untimed for CDE Renewal), full Question Navigator Grid with **Flagged** status, keyboard shortcuts (`A–C` / `1–3`, `←` / `→`), and answers withheld until submission.
  - **Add DL Code Configurator**: Tailored tracks for `2-Wheels → 4-Wheels (A/A1 → B/B1/B2)`, `4-Wheels → 2-Wheels (B → A/A1, 400cc rule)`, and `Light → Heavy Vehicles (B → C/D/E)`.
- **Seamless Bilingual Support (`EN` / `TL` / `EN+TL`)**: Toggle between English, Tagalog, or Dual Bilingual mode mid-exam without losing answers or timer progress, plus built-in Web Speech API Read Aloud support.
- **151 Verified Bilingual Questions**: Includes all 33 curated Official PDF Core Questions (`TDC-01` through `CDE-05`) plus 118 supplementary LTMS questions covering traffic signs, hill/curb parking, hospitals, churches, school zones, processions, floods, sobriety tests, licensing rules, and road courtesy.
- **36 Inline SVG Philippine Road Signs & Scenarios**: Zero external image dependencies — covers DPWH/LTO regulatory, warning, informative signs, pavement markings, 4-way intersections, rotondas, uphill/downhill curb parking diagrams, and heavy truck "No-Zone" blind spots.
- **Achievements & Competency Badges**: Tracks 8 badges automatically from local exam history (*First Mile Completed*, *Perfect Score*, *Consistent Reviewer*, *Road Sign Expert*, *LTMS Kiosk Ready*, *Traffic Law Scholar*, *Multi-Code Master*, and *Sharp Navigator*).
- **Printable PDF Exam Result Summary**: Export any completed session as a formatted, multi-page-safe printable PDF document using the browser's native print dialog (`window.print()`), or download a plain-text `.txt` summary.
- **100% Local Storage Persistence**: Exam history, bookmarks, language preference, and examinee profile persist directly in browser `localStorage` with zero external backend required.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (custom institutional LTO design tokens & `@media print` stylesheet)
- **Icons & Visuals**: `lucide-react` + custom inline SVG Philippine road sign & intersection components
- **Storage**: Browser `localStorage`

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Type-check the codebase
npm run lint

# Build for production
npm run build
```

---

## Expanding the Question Bank

Questions are stored as clean, typed bilingual arrays under `src/data/`:

- `src/data/pdfQuestionBank.ts` — 33 Official Core Module questions (`TDC`, `NPRO`, `ADD`, `PRO`, `CDE`)
- `src/data/questionsPart1.ts`, `questionsPart2.ts`, `questionsPart3.ts`, `questionsPart4.ts` — Supplementary LTMS, visual road signs, hill parking & road courtesy questions
- `src/data/questions.ts` — Unified `LTO_QUESTIONS` registry and duplicate-free `buildExamDeck` generator

To add new questions, append a `Question` object containing `id`, `categories`, `domain`, `lawCitation`, `ruleOfThumb`, `prompt` (`en`/`tl`), `options` (`A`–`C` in `en`/`tl`), `correctOptionId`, and `explanation` (`en`/`tl`).

---

## Disclaimer

*LTO Exam Master PH is an independent educational reviewer created to help Filipino motorists prepare for theoretical licensing examinations. It is not affiliated with, endorsed by, or officially connected to the Philippine Land Transportation Office (LTO).*
