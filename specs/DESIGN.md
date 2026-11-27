# Design

Design specification for **Fayyaz Abbas** — Metallurgy & Materials Engineering undergrad at PIEAS, Islamabad, building at the intersection of semiconductor manufacturing, code, and electronics.

## 1. Visual Direction — "Cleanroom Workbench"

A crisp, modern technical portfolio inspired by **Swiss minimalism, semiconductor wafer geometry, and lab instrumentation**. Cleanroom light, high-contrast typography, sharp hairline borders, and zero visual fluff.

- **Audience & Job:** Recruiters and engineers in semiconductor fabs (process, materials, fabrication), plus peers in materials/ML/hardware. The site should make Fayyaz's interdisciplinary curiosity and hands-on learning mindset immediately obvious within 5 seconds.
- **Personality:** Honest, curious, grounded builder. Not a flashy SaaS agency landing page, and not a stiff academic CV.
- **Signature Visual Detail:** A subtle, CSS-only **silicon wafer / die grid** motif in the Hero background (`1px` hairline grid fading radially into `#FAFAFA`) — restrained and flat, with zero gradients, 3D effects, or parallax.
- **Avoid:**
  - Generic "AI aesthetic" (purple gradients, glowing cards, `rounded-2xl` everything, heavy drop shadows).
  - Unnecessary ALL-CAPS tracked-out eyebrows above every heading or `→` arrows appended to every link.
  - Emojis used as UI icons (use clean 1.5px stroke SVG icons such as Lucide).
  - Stock sci-fi circuit artwork or fabricated lab/micrograph visuals.

## 2. Colour Tokens (Light Theme)

All foreground/background pairs verified for WCAG AA (≥ 4.5:1 for normal text).

| Token | Value | Role |
|---|---|---|
| `--background` | `#FAFAFA` | Page canvas (cleanroom off-white) |
| `--surface` | `#FFFFFF` | Cards, header, form inputs |
| `--surface-subtle` | `#F4F4F5` | Tag pills, code blocks, subtle hover fill |
| `--foreground` | `#09090B` | Primary headings and body text |
| `--muted` | `#475569` | Secondary copy, dates, metadata (`≥ 6.7:1` contrast) |
| `--accent` | `#2563EB` | Primary buttons, links, active nav, focus rings (`≥ 4.9:1`) |
| `--accent-hover` | `#1D4ED8` | Primary button/link hover |
| `--accent-contrast` | `#FFFFFF` | Text on accent-filled buttons |
| `--border` | `#E4E4E7` | 1px structural borders and dividers |
| `--border-strong` | `#D4D4D8` | Hover state borders on cards and inputs |
| `--error` | `#DC2626` | Form validation errors |
| `--success` | `#15803D` | Form submission confirmation |

*Note: Dark mode is deferred until after launch; keep tokens semantic in CSS variables (`globals.css`) so a dark theme can be layered cleanly later.*

## 3. Typography

Self-hosted via `next/font/google` (zero external CDN requests at runtime).

- **Headings (`--font-heading`):** **Space Grotesk** (weights `500`, `600`, `700`) — geometric and engineered without feeling cold; tight tracking (`-0.025em`) on `h1` and `h2`.
- **Body (`--font-sans`):** **IBM Plex Sans** (weights `400`, `500`, `600`) — crisp, neutral, built for technical clarity. Base `16px`–`17px`, line-height `1.65`.
- **Metadata & Tags (`--font-mono`):** **JetBrains Mono** (weights `400`, `500`) — used strictly for technical tags, dates, institution/location markers, and code snippets (`12px`–`13px`).
- **Measure & Scale:**
  - Keep prose width `≤ 68ch` (`max-w-prose` / `720px`) for comfortable reading.
  - One `h1` per page; never skip heading levels (`h1 → h2 → h3`).
  - Sentence case for headings and buttons (e.g., `"View projects"`, not `"VIEW PROJECTS"`).

## 4. Layout & Geometry

- **Container:** `max-w-[1120px]` centered, horizontal padding `16px` (mobile), `24px` (tablet), `32px` (desktop). Prose pages (`About`, project detail body): `max-w-[720px]`.
- **Breakpoints:** Mobile-first (`640px`, `768px`, `1024px`). Test at `360px`, `768px`, and `1280px`.
- **Spacing:** Consistent `4px` base scale (`4, 8, 12, 16, 24, 32, 48, 64, 96px`). Generous vertical breathing room between sections (`64px`–`96px`).
- **Elevation & Radius:** Flat surface hierarchy using `1px solid var(--border)` instead of heavy shadows. Precision radii: `6px` for cards, `4px` for buttons, inputs, and tags.

## 5. Components

Plain React + Tailwind CSS. No UI-kit libraries (no shadcn, MUI, Chakra). Server Components by default; Client Components only for the mobile menu and contact form.

1. **Header** — Sticky or clean top bar with subtle bottom `1px` border. Left: `Fayyaz Abbas` wordmark + optional subtle `PIEAS` mono badge. Right: `Home`, `Work`, `About`, `Contact` (clear active state) + mobile hamburger drawer with keyboard focus management and `Escape` to close.
2. **Footer** — Clean top hairline border. Copyright, short line on current focus/availability, direct links to GitHub (`github.com/engrfayyazabbas`), LinkedIn, and Email.
3. **Hero** — Left-aligned editorial block over the subtle CSS wafer-grid background:
   - Small mono context line: `Metallurgy & Materials Eng. · PIEAS, Islamabad`
   - Clear `h1` headline + concise 2-sentence intro reflecting the intersection of materials, code, and electronics, and the goal of working in semiconductor manufacturing/process engineering.
   - Two actions: Primary (`View projects`) and Secondary (`About me` or `GitHub`).
4. **ExploreGrid (5 Focus Tracks)** — Clean 1px-bordered grid/list highlighting the 5 active learning tracks (Semiconductor Materials & Devices, Fab Processes & Characterization, Computational Materials & ML, Arduino & ESP Hardware, CLI & Web Building), each with a minimal SVG icon, short title, and 1-line honest description.
5. **ProjectCard** — Whole card is a single clickable link. Clean `1px` border (`#E4E4E7`, shifts to `#D4D4D8` + subtle surface tint on hover). Contains:
   - Optional `16:9` cover image (or a crisp geometric grid/pattern fallback when no photo is provided — no fake lab renders).
   - Title (`Space Grotesk`), 1–2 sentence summary, and up to 4 mono tech/topic tags.
6. **Button / Link** — `primary` (`#2563EB` fill, white text), `secondary` (`#FFFFFF` fill, `1px` `#E4E4E7` border), `ghost` (text + underline on hover). Min touch target `44px` height on mobile.
7. **ContactForm** — Visible labels above inputs, inline validation messages, spam honeypot, clear loading/success/error states.

## 6. Page Blueprints

### Home (`/`)
1. **Hero:** Name, PIEAS context, materials × code × electronics positioning, semiconductor fab career goal, primary/secondary CTAs.
2. **What I'm Learning & Building:** Compact structured grid of the 5 focus areas (materials/devices, fab/thin films/photolithography, computational materials/ML, Arduino/ESP electronics, CLI/web tooling).
3. **Selected Work:** 2–3 featured `ProjectCard`s + link to `/work`.
4. **Learning Ethos / About Snapshot:** Honest 2–3 sentence note ("Not an expert yet — I learn by building, breaking things, and figuring out why") + link to `/about`.
5. **Contact CTA:** Simple closing band inviting conversations on semiconductors, hardware, or entry-level fab/process roles + link to `/contact`.

### Work (`/work` & `/work/[slug]`)
- **List (`/work`):** Page title, brief 1-line intro, responsive grid (`1 col` mobile, `2 col` tablet/desktop) of `ProjectCard`s loaded from `src/content/projects/`.
- **Detail (`/work/[slug]`):** Back link, title, summary, tag list, optional `Live Demo` / `GitHub Repo` links, optional cover image, and Markdown body (`max-w-[720px]`).

### About (`/about`)
- Single-column reading layout (`max-w-[720px]`).
- **Story & Goal:** Metallurgy & Materials Engineering at PIEAS → getting hooked on semiconductor manufacturing → aiming for process, materials, or fabrication engineering in a fab.
- **What I Work With (Skills & Focus):** Grouped cleanly into 4 categories (`Semiconductors & Fab`, `Computational & ML`, `Electronics & Embedded`, `Web & Tooling`) without fake percentage bars.
- **Education & Hands-On Background:** B.S. Metallurgy & Materials Engineering (PIEAS, Islamabad) + key learning milestones.

### Contact (`/contact`)
- Short welcoming intro + two-column layout on desktop: `ContactForm` on the left, direct channels on the right (Email `fayyazabbas75@gmail.com`, GitHub, LinkedIn).

## 7. Interaction, Motion & Accessibility

- **Focus:** `2px solid var(--accent)` outline with `2px` offset (`focus-visible`) on every interactive control.
- **Transitions:** `150ms–200ms ease` for colour, border, and link underline shifts only. No layout-shifting animations. Respect `prefers-reduced-motion: reduce`.
- **Accessibility Floor:**
  - Skip-to-content link as the first focusable element.
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`).
  - Alt text on all content images; `aria-hidden="true"` on decorative SVGs/grid backgrounds.
  - Minimum `44×44px` tap targets on mobile controls.
  - Keyboard-operable navigation, mobile drawer, and form controls.
