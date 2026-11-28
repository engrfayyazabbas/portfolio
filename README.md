# Fayyaz Abbas — Portfolio

Personal portfolio for Fayyaz Abbas, built with Next.js and published on Vercel.

**Live site:** https://fayyazabbas.vercel.app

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
- `/about` — background, focus areas, education
- `/contact` — contact form and direct channels

A styled 404 page is included, and `robots.txt` and `sitemap.xml` are generated at build time.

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

Set `NEXT_PUBLIC_SITE_URL` in the Vercel project before building so canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` use the production domain. `NEXT_PUBLIC_FORMSPREE_ENDPOINT` configures the contact form; when it is absent, the form is disabled and the page shows the email fallback.

## Contact

- Email: fayyazabbas75@gmail.com
- GitHub: https://github.com/engrfayyazabbas
- LinkedIn: https://www.linkedin.com/in/engrfayyazabbas
