# Decisions

### ADR-001 — Static site, content in Git
- **Decision:** Static Next.js site. Content is Markdown and YAML in the repo. No database, no CMS, no auth.
- **Why:** Zero maintenance, free hosting, simple workflow.

### ADR-002 — Next.js + TypeScript + Tailwind
- **Decision:** Next.js App Router, TypeScript, Tailwind CSS. Every page statically generated.
- **Why:** Modern DX, great performance, easy to deploy on Vercel.

### ADR-003 — Vercel hosting
- **Decision:** Deploy to Vercel. Free tier, `vercel.app` domain.

### ADR-004 — Contact form via hosted service
- **Decision:** Use Formspree or Web3Forms for the contact form. Always show email as fallback.
- **Why:** No backend needed. Free tier is plenty for a portfolio.

### ADR-005 — No UI libraries
- **Decision:** No shadcn, Chakra, MUI, etc. Plain React components with Tailwind.
- **Why:** Keeps the bundle small, avoids lock-in, and forces intentional design.
