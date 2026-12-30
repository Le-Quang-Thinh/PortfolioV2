# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Commands

```bash
npm run dev        # Dev server at http://localhost:3000
npm run build      # Production build
npm start          # Serve the production build (port 3000)
npm run lint       # ESLint
npx tsc --noEmit   # Type check
node scripts/paint-sky.mjs [dusk|night|dawn]   # Repaint the skies in public/scene
```

No test framework is configured.

Firebase Analytics reads the `NEXT_PUBLIC_FIREBASE_*` variables listed in `src/lib/firebase.ts`. Without them the browser console shows a "Missing App configuration value" error; the pages still work.

## Architecture

Portfolio of Lê Quang Thịnh, a full-stack and DevOps developer. Next.js 16 App Router, React 19. `@/*` maps to `./src/*`.

Two routes with separate looks, each in its own route group with its own **root layout**, fonts and stylesheet. There is no shared `src/app/layout.tsx`, and moving between the two is a full page load.

- `/` in `src/app/(site)`: the portfolio, one anime scene that runs from night (hero) to sunrise (footer). Components are in `src/components/home`; all styling is plain CSS in `site.css`, no Tailwind.
- `/memory-archive` in `src/app/(archive)`: fullscreen neon carousel, styled with Tailwind v4 (`globals.css`). Nothing on `/` links to it. Its spec is `plan/memory-timeline-carousel.md`. The `/images/memory/01-05.jpg` files it asks for are not in the repo.

### Content: `src/data/portfolio.ts`

All copy for both routes. Edit it here, not in components. `experience` is newest first, and episode numbers are counted from the end of the list. `README.md` (written as a CV) and the CV PDF in `public/` repeat the same career facts.

### Homepage design rules

The owner rejected several earlier designs. Keep to these:

- No cards, tiles or rounded panels. Sections are separated by type size and space.
- Job duties are written as plain bullet lines, never illustrated. List them in full: do not shorten the owner's experience entries.
- Palette: night blue, peach, ivory (variables at the top of `site.css`). The only Japanese text is the owner's name.

### Homepage motion

All per-frame work shares one `requestAnimationFrame` in `src/lib/ticker.ts`: Lenis (smooth wheel scroll) runs first, then whatever follows the scroll position. Use `onFrame` instead of a new loop.

- `HeroScene.tsx`: painted layers (`sky`, `clouds-far`, `clouds-near`) plus an inline SVG town and figure, moved by pointer and scroll (`DEPTH`), and the scarf. Runs only while the hero is visible. The images are served `unoptimized` on purpose: they are under 100 KB each, and the optimizer's first run leaves the sky blank for seconds.
- `PageMotion.tsx`: Lenis, scroll reveals and the sunrise parallax. New blocks that should ease in go in its `REVEAL` selector list. The hidden state is added by script, so content stays visible without JavaScript.
- Everything is off under `prefers-reduced-motion`.

### Fonts

Both routes load subset `.woff2` files from their own `fonts` folder with `next/font/local`. The homepage files hold ASCII, Vietnamese and the katakana in the owner's name; any other character falls back to a system font until they are subset again. Do not use `next/font/google`: Google sometimes answers with a `/l/font?kit=` URL that this Turbopack version cannot parse, and the build fails at random with "queries have exactly one entry".

### /memory-archive animation

anime.js is **v4**: use `ease: "outExpo"`, `alternate: true`. The v3 forms (`easing:`, `direction:`, `"easeOutExpo"`) do not error; unknown ease names silently fall back to linear.
