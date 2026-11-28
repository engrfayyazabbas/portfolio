# Fayyaz Abbas — Portfolio

Personal portfolio for Fayyaz Abbas, built with Next.js and published on Vercel.

## Overview

A statically generated site covering my work and interests at the intersection of metallurgy & materials engineering, semiconductor manufacturing, code, and electronics. All content is versioned in Git as Markdown; there is no database, CMS, or backend service.

## Stack

- **Next.js 16** — App Router, static export
- **TypeScript**
- **Tailwind CSS v4**
- **Markdown** — YAML frontmatter parsed with `yaml`, rendered with `marked`
- **Vercel** — hosting and deployments

## Pages

- `/` — introduction, focus tracks, featured work
- `/work` — project index
- `/work/[slug]` — build-time generated project detail pages

About and Contact sections are in progress.

## Project structure

```text
src/app/                Routes, root layout, global styles
src/components/         Shared UI and layout components
src/content/projects/   Project write-ups in Markdown
src/data/               Site metadata and navigation
src/lib/                Content loading and Markdown rendering
```

## Content model

Each file in `src/content/projects/` is a standalone project entry. Frontmatter defines the title, summary, tags, optional media and links, and visibility flags (`featured`, `draft`); the body is Markdown. Routes are generated from these files at build time.

## Deployment

Production deployments are handled by Vercel. The site ships as a static export (`out/`).

The contact form posts to Formspree. Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in the Vercel project before building; when it is absent, the form is disabled and the page shows the email fallback.

## Contact

- Email: fayyazabbas75@gmail.com
- GitHub: https://github.com/engrfayyazabbas
- LinkedIn: https://www.linkedin.com/in/engrfayyazabbas
