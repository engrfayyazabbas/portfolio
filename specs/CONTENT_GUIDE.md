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
tagline: "Your tagline here"
bio: >
  A short paragraph about yourself.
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
