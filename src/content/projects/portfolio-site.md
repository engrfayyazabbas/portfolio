---
title: "This portfolio site"
summary: "A statically generated Next.js site built from the command line with AI coding agents, with content kept as Markdown in Git."
tags: [Next.js, TypeScript, Tailwind CSS]
featured: true
draft: false
---

## What it is

A personal portfolio built as a static Next.js site. Everything lives in Git: the pages in TypeScript, the project write-ups as Markdown, and the site content as plain data.

## How it's built

The site uses the Next.js App Router with `output: "export"`, so every page is generated as static HTML at build time. Tailwind CSS handles styling, and the fonts are self-hosted through `next/font` so there are no external font requests at runtime.

## What I learned

Building it from the command line with AI coding agents taught me how the pieces of a modern web app fit together: Server Components, routing, typed data, and keeping a design system consistent across pages. Keeping content in Markdown also makes adding a project as simple as writing a file.
