# Content Guide

## File structure

```
src/
  content/
    projects/        one .md per project (e.g. my-project.md)
  data/
    profile.yaml     name, tagline, bio, links
public/
  images/projects/   project images
```

## Project file template

```markdown
---
title: "Project Title"
summary: "One or two sentence description."
tags: [React, TypeScript, Tailwind]
image: /images/projects/slug/cover.jpg     # optional
imageAlt: "Description of the image"       # required if image set
liveUrl: https://...                       # optional
repoUrl: https://github.com/...            # optional
featured: false                            # true = show on home page
draft: false                               # true = excluded from build
---

Write about the project here. What it does, why you built it, what you learned.
```

## profile.yaml

```yaml
name: Fayyaz Abbas
tagline: "Materials Engineering Undergrad | Learning Semiconductor Materials, Microfabrication & ML for Materials | Aiming for a career in semiconductor fabs|Exploring Electronics, Arduino & ESP Projects"
bio: >
  I'm a metallurgy and materials engineering undergrad at PIEAS, Islamabad, and somewhere along the way I got hooked on semiconductor manufacturing.

 

Most of what I'm learning sits where materials, code, and electronics meet. Right now that looks like:

 

→ Studying semiconductor materials and how they behave inside real devices.

 → Learning how fabs actually make things: thin films, photolithography, microfabrication, and characterization.

 → Experimenting with computational materials science and machine learning to make sense of materials and process data.

 → Building small Arduino and ESP projects, mostly to understand electronics by breaking and fixing things myself.

 → Building websites with AI coding agents from the command line, which has taught me a lot about how software comes together.

 

I'm not an expert in any of this yet, and I'm fine with that. I learn best by building something, getting it wrong, and figuring out why.

 

After my degree, I want to start my career in a semiconductor fab, ideally in process, materials, or fabrication engineering.

 

GitHub: github.com/engrfayyazabbas
email: fayyazabbas75@gmail.com
links:
  github: https://github.com/engrfayyazabbas
  linkedin: https://www.linkedin.com/in/engrfayyazabbas
skills:
  - category: Frontend
    items: [React, Next.js, TypeScript, Tailwind CSS]
  - category: Backend
    items: [Node.js, Python]
  - category: Tools
    items: [Git, VS Code, Figma]
```

## How to add a project

1. Create `src/content/projects/my-project.md` using the template.
2. Add images to `public/images/projects/my-project/`.
3. Run `npm run dev` and check it looks right.
4. Commit and push. Vercel rebuilds automatically.
