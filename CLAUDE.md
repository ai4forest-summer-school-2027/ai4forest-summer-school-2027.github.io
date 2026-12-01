# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Website for the AI4Forest Summer School 2027. Astro 7 + Tailwind CSS 4 (via `@tailwindcss/vite`), npm, Node >= 22.23.4.

- Five pages in `src/pages/` (index, program, speakers, apply, practical), all wrapped in `src/layouts/Base.astro` (banner, sticky nav, footer).
- Event facts, nav, topics: `src/data/site.ts`. Schedule: `src/data/schedule.ts` (blocks are placed on the timetable by start/end time). Speakers: `src/data/speakers.ts`.
- Theme colours and fonts are in `src/styles/global.css` (`@theme`). Fonts: Archivo Expanded (headings, `font-stretch: 125%`, local file in `src/assets/fonts/`) and Manrope (body, Fontsource), self-hosted via the `fonts` config in `astro.config.mjs`.
- Design: flat dark-green tint over a forest photo, square corners, thick rules between sections. Avoid gradients, dot patterns, rounded floating cards: the user does not want a generic AI-made look.

## Planning notes

`notes/` holds planning notes and brainstorming (event facts, program, speakers, website ideas, open questions). Record decisions in `notes/decisions.md` with the date. Keep `notes/` up to date as things are discussed. Mark unagreed ideas as "(proposal)".

## Commands

- `npm run build`: production build to `dist/` (no tests or linter configured yet)
- `npm run astro check`: type-check (strict tsconfig)
- Dev server: see AGENTS.md (`astro dev --background`)

## Deployment (decided 2026-11-25)

- Live at https://ai4forest-summer-school-2027.github.io/
- Every push to `main` deploys through `.github/workflows/deploy.yml`, Astro's official GitHub Pages workflow (`withastro/action@v6` + `actions/deploy-pages@v5`). The repo's Pages source is set to "GitHub Actions".
- `site` in `astro.config.mjs` is the URL above. There is no `base`, because the repo is named `<org>.github.io`, so internal links need no prefix.
- Keep `package-lock.json` committed: the action uses it to detect npm.
