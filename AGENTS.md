# AGENTS.md — Gold Citizens

Read HANDOFF.md fully before doing anything else.

Gold Citizens is a website for gold bars and coins, built one section at a time from the owner's Figma designs. Stack: Next.js 16.4 (App Router, Turbopack), React 19, TypeScript, Tailwind v4 plus hand-written CSS in `app/globals.css`. No animation libraries, no backend. Done so far: the header and a 3-slide video hero. The owner, Olayinka, is a product designer who does not code.

## Commands (Windows, project root)
- `npm run dev`: dev server at http://localhost:3000. If 3000 is busy it moves to 3001; the terminal prints the URL.
- `npm run build` then `npm start`: production build. Must finish with 0 errors and 0 warnings.
- `npm run lint`: must be clean.

## Design rules (non-negotiable)
1. The Figma design is final; match it 100%. If notes disagree with the image, the image wins. Hero reference: `docs/hero-design.png`.
2. Never redesign, restyle, re-space, recolour, change fonts or rewrite copy.
3. Hovers, animations and effects may only add to the resting design, never change it.
4. Build a section only when the owner sends its design. No extra sections or features.
5. Before reporting done:
   - Compare your screenshots side by side with the design at 1440, 1920 and 390 wide.
   - Check zero console errors, a clean dev overlay, and that the fonts really loaded.
   - Check hover and animation states.
6. No commits unless the owner asks. No AI or co-author attribution lines in commits or PRs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
