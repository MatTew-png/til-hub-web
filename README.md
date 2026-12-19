# 🟦 `til-hub-web`

Personal **Today I Learned (TIL)** Reader & Search Dashboard built with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**.  
Part of the 8-Week 4-Track Mini-Project Roadmap for [`MatTew-png/til-knowledge-base`](https://github.com/MatTew-png/til-knowledge-base).

## Features
- **Astro 5 Content Collections** with Zod schema validation (`title`, `date`, `track`, `tags`, `summary`)
- **4-Track Filtering + Instant Client-Side Search** (press `/` to focus search)
- **Dark Mode** persisted in `localStorage` with zero-flash initialization
- **Dual-Theme Shiki Syntax Highlighting** + **Copy Code** button on every code block

## Local Development
```bash
npm install
npm run dev
```

## Build & Deploy (Cloudflare Workers)
```bash
npm run build
npm run deploy
```

## Adding a New TIL Note
Create a `.md` file inside `src/content/til/` with frontmatter:
```markdown
---
title: "Your TIL Title"
date: 2026-12-19
track: fullstack # fullstack | ai-automation | enterprise-ba | gamedev-tools
tags: [typescript, astro]
summary: "Optional one-line summary"
---
```
