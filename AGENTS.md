# Agent Instructions

## Read first

1. This file.
2. `specs/STATUS.md` — find the current task.
3. The matching task in `specs/ROADMAP.md`.
4. `specs/DESIGN.md` for UI work, `specs/CONTENT_GUIDE.md` for content work.

## Rules

- **One task per session.** Do the assigned task ID only.
- **Stay inside the architecture.** Next.js App Router, statically generated, Markdown content in Git. No database, no auth, no CMS, no paid services.
- **Keep it simple.** Server Components by default. Client Components only for interactivity (mobile menu, contact form). No UI-kit libraries.
- **No invented content.** Use placeholder text marked `draft: true` if real content isn't available.
- **Make it look good.** Follow `specs/DESIGN.md`. The site should feel polished and intentional, not like a template.

## Verification

- Run `npm run dev`, `npm run check`, `npm run build`.
- Check at 360, 768, and 1280 px widths.
- Never say a check passed unless you ran it.

## Git

- Stage only files this task changed.
- One Conventional Commit per task.
- Include `STATUS.md` update in the commit.
- Don't push unless asked.

## Completion report

1. **Task and result:** ID, COMPLETE / IN_PROGRESS / BLOCKED.
2. **Changed:** summary and file paths.
3. **Verified:** commands run and results.
4. **Git:** commit hash and message.
5. **Open items:** anything unresolved, next task ID.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
