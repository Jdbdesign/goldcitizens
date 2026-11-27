# HANDOFF — Gold Citizens website

Handoff date: 2026-11-26. Written for the next coding agent. Read all of it before changing anything.

---

## 1. PROJECT

Gold Citizens is a website for buying gold bars and coins. It is built **one section at a time** from the owner's Figma designs. So far only the **header and hero** exist. The `<main>` below the hero is intentionally empty.

**Stack**
- Next.js **16.4.6**: App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`.
- React **19.3**, TypeScript, Tailwind CSS **v4**.
- Most styling is hand-written CSS in `app/globals.css`.
- Targets Vercel. It has **not been deployed yet**.

**Next.js 16 warning:** this version has breaking changes compared with older Next.js. Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code. For example, `next/image` uses `preload`, not `priority`.

**Rules for the code**
- No animation libraries. All motion uses the Web Animations API, CSS transitions, `requestAnimationFrame`, or a canvas.
- No backend, no environment variables, no secrets.

**How to run it** (Windows 11, from `C:\Users\HP\Downloads\goldcitizens`)
```
npm install          # only if node_modules is missing
npm run dev          # dev server
npm run build        # production build (must finish with 0 errors and 0 warnings)
npm start            # serve the production build (run after build)
npm run lint         # ESLint (must be clean)
```

**Ports**
- `next dev` uses **http://localhost:3000** by default.
- On this machine port 3000 is often taken by another program. Next then moves to **3001**, which is what the last session used. The terminal prints the real URL.
- To force a port: `npx next dev -p 3001`.

**Tools on the machine** (used for QA and encoding, not by the app)
- Node 24, npm 11.
- ffmpeg/ffprobe 8.1 (Gyan build, installed with winget).
- Python with Pillow, numpy and fontTools.
- Playwright and Lighthouse were only installed in a temporary scratch folder that may be gone. Reinstall them in a temp folder if you need them; do not add them to this project.

---

## 2. BRAND

| Token | Value | Use |
|---|---|---|
| Beige | `#F5EEDF` (`--beige`) | light text, button fills, focus rings |
| Deep Brown | `#513A2E` (`--brown`) | button hover fill, accents |
| Black | `#070707` (`--black`) | base dark |
| White | `#FFFFFF` | nav text, hero text |
| Gold accent | `#D9A441` (`--gold`) | **effects only**: title gold sweep, button glow, cursor light, gold dust |
| Header bar | `#130F0D` (`--bar`) | sampled from the design; also the `themeColor` |
| Overlay brown | `rgb(30 20 10)` (`--shade`) | hero gradient overlay |

All tokens are declared at the top of `app/globals.css`.

**Fonts**
- **Ariane Coachella Bold**: hero titles and the text-only "Gold Citizens" logo.
  - File: `public/fonts/ArianeCoachella-Bold.woff2`, subset to Latin, 15.9 KB.
  - Declared with `@font-face` in `globals.css` and preloaded in `app/layout.tsx`.
- **Poppins**: everything else, loaded with `next/font/google` in `app/layout.tsx`.
  - Only weights 400 (nav, descriptions) and 600 (buttons) are loaded.

**Logo:** text only ("Gold Citizens" in Ariane Coachella). There is no image logo.

**Licence warning:** the Ariane Coachella files came from a "demo" font package licensed for personal use. The owner must buy a commercial licence before public launch.

---

## 3. WHAT IS BUILT

### Header (`components/Header.tsx` plus the header section of `app/globals.css`)
- Text logo on the left, linking to `/`.
- Nav links: Why Gold Citizens, Why Precious Metals, Research.
- Language selector "EN" with a chevron. It is **visual only**: there is no dropdown or i18n yet.
- "Get Started" button.
- Below 1024px wide, the nav is replaced by a hamburger and a slide-in drawer:
  - Links appear one after another, 60ms apart.
  - Escape closes it; a body scroll lock applies while open; `inert` is set when closed.
- All header anchors (`#why-gold-citizens`, `#why-precious-metals`, `#research`, `#get-started`) point to sections that **do not exist yet**.

### Hero (`components/hero/`)

The hero has 3 full-screen slides, each with a background video and text in the bottom-left.

| # | Scene | Title | Description | Button → href |
|---|---|---|---|---|
| 1 | Gold coin in blowing sand | Own Your Worth | Discover a world where gold represents more than wealth. Explore a platform built around value, opportunity and a more meaningful relationship with gold. | Discover GoldCitizens → `#why-gold-citizens` |
| 2 | Vault door opening | Your Gold, Secured. | Every piece is guarded behind world-class security, so your wealth stays safe and ready whenever you need it. | See How We Protect It → `#security` |
| 3 | Gold cloth pulled off gold bars | Unveil Your Wealth. | Join Gold Citizens and own real gold bars and coins, one piece at a time. Your journey starts here. | Become a Citizen → `#get-started` |

**Behaviour**

- **Auto-rotation**
  - A new slide every **8 s**, with a **0.8 s** crossfade, looping 1 → 2 → 3 → 1.
  - Videos do **not** loop. They play once (about 6–7 s) and hold their last frame until the slide changes.
  - The slide clock pauses when the hero is scrolled out of view (IntersectionObserver) or the tab is hidden. It resumes where it stopped.
- **Progress dashes** under the text
  - One dash per slide. The active dash is long and the others are short.
  - Clicking a dash jumps to that slide.
  - Inactive dashes thicken on hover.
  - Hit areas are at least 24px for accessibility.
- **Text reveal** (Web Animations API), on each slide, starting `textDelay` seconds after the slide begins (3.5 s, 3.5 s, 3.0 s):
  1. Title words rise out of masks with a blur.
  2. A gold light sweeps across the title.
  3. The description lines rise one after another.
  4. The button outline draws itself in.
  5. At 7.6 s the text fades out before the next slide.
- **Button hovers** (only on devices with a mouse)
  - The button lifts 2px, a brown fill wipes in, the arrow moves 8px right, and a gold glow appears.
  - Pressing scales it to 0.98.
  - The large hero button also has a gentle **magnetic pull** toward the cursor.
- **Cursor light:** a soft gold radial glow (350px) that follows the mouse with easing (`CursorLight.tsx`). Mouse devices only.
- **Gold dust:** a canvas of floating gold particles that drift away from the cursor (`GoldDust.tsx`).
  - 50 particles on desktop, 25 on mobile.
  - Runs only while the hero is visible.
- **Overlay**
  - Desktop: a left-to-right dark brown gradient that covers **only the text area** (left side), fading to fully transparent at about 86% of the width. The video on the right is not darkened.
  - Mobile: the gradient rises from the bottom instead.
  - Defined in the hero section of `app/globals.css`.
- **Reduced motion:** with `prefers-reduced-motion`, there is no video, text shows instantly, and dust and cursor light are hidden. Posters are shown instead.
- **Data saver / 2G:** posters only, no video.
- **Responsive sizing**
  - Desktop sizes use a scale unit: `--u = min(100vw/1440, 100svh/810, 1.33333px)`.
  - The design was measured at 1440×810, and every measurement is written in `calc(N * var(--u))`.
  - On mobile, `objectPosition` keeps the subject in frame: 70%, 60% and 65% center.

### Where the constants live

| What | File |
|---|---|
| `SLIDES` array (title, description, cta, href, video/poster base name, `textDelay`, mobile `objectPosition`) | `components/hero/Hero.tsx`, top of file |
| `SLIDE_DURATION` (8000), `CROSSFADE_MS` (800), `ENABLE_CURSOR_LIGHT`, `ENABLE_DUST`, `ENABLE_MAGNETIC`, `FIRST_VIDEO_WAIT_MS` (2500) | `components/hero/Hero.tsx` |
| `ANIM` timings (easing, word stagger 90 ms, word duration 900 ms, sweep 1200 ms, description offset 250 ms, line 700/80 ms, button offset 200 ms, outline 600 ms, exit 400 ms) | `components/hero/Hero.tsx` |
| Text split and reveal logic | `components/hero/HeroText.tsx` |
| Header nav items (`NAV`) | `components/Header.tsx` |
| Colours, `--u`, every size and position, overlay gradient, hover styles, reduced-motion rules | `app/globals.css` |
| Fonts, preloads (LCP poster and title font), metadata | `app/layout.tsx` |
| Long cache headers for `/videos/*` and `/fonts/*` | `next.config.ts` |

---

## 4. VIDEO PIPELINE

**Sources**
- The owner's original files are in `C:\Users\HP\Downloads\`:
  - slide 1: `Gold video 2.mp4`
  - slide 2: `Gold video 4.mp4`
  - slide 3: `Gold video 6.mp4`
- They are **not** in the project.

**Output** in `public/videos/`:
- Every file is video-only: audio, subtitles, data streams, metadata and chapters were all removed.
- 30 fps, yuv420p.
- Durations: hero-1 5.97 s, hero-2 7.00 s, hero-3 5.97 s.

| File | Bytes | Format |
|---|---|---|
| hero-1.mp4 / hero-1.webm | 2,896,884 / 2,799,302 | 1920×1080 H.264 / VP9 |
| hero-1-m.mp4 / hero-1-m.webm | 1,318,038 / 1,489,495 | 1280×720 |
| hero-2.mp4 / hero-2.webm | 2,485,908 / 2,564,794 | 1920×1080 |
| hero-2-m.mp4 / hero-2-m.webm | 1,123,493 / 1,387,190 | 1280×720 |
| hero-3.mp4 / hero-3.webm | 2,775,022 / 2,621,542 | 1920×1080 |
| hero-3-m.mp4 / hero-3-m.webm | 1,279,681 / 1,428,281 | 1280×720 |
| hero-1.webp / hero-1-m.webp | 131,294 / 67,106 | posters 1920×1080 / 1280×720 |
| hero-2.webp / hero-2-m.webp | 95,134 / 46,468 | posters |
| hero-3.webp / hero-3-m.webp | 140,332 / 67,180 | posters |

Budgets: desktop files must stay **≤ 3 MB** and mobile files **≤ 1.5 MB**. Keep posters small, because slide 1's poster is the LCP element.

**Loading strategy** (in `components/hero/Hero.tsx`)
- Each `<video>` lists `<source>`s in this order: mobile WebM, then mobile MP4 (both with `media="(max-width: 767px)"`), then desktop WebM, then desktop MP4.
- The videos are `muted playsInline preload="auto"` with no `loop`.
- **Page load:** only slide 1's video element exists. The slide-1 poster (mobile or desktop) and the title font are preloaded from `<head>` with `fetchPriority: high`.
- **Slide 2:** its video element is created after slide 1's video fires `playing` **and** the browser is idle (`requestIdleCallback`).
- **Slide 3:** created after slide 2 starts playing.
- The next video is fully buffered before its slide appears.
- At most **2** `<video>` elements exist at any time (current plus next or outgoing).
- Slide 2/3 posters, dust and cursor light wait until after window `load` plus idle, to protect Lighthouse scores.
- If a video fails to load or decode (the `error` event), that slide falls back to its poster.

**Commands to redo the encodes** (Git Bash, run from `C:\Users\HP\Downloads`)

Shown for slide 1. For the others, swap the source file and base name (`Gold video 4.mp4` → `hero-2`, `Gold video 6.mp4` → `hero-3`).

Start at the CRF shown. If a file is over budget, raise the CRF by 1 for MP4 or by 2 for WebM and run it again.
- Final values known for certain: hero-1.mp4 CRF 26, hero-1.webm CRF 35, hero-3.webm CRF 38.
- The other files used the starting values shown below, or a step or two above them.

```bash
SRC="Gold video 2.mp4"; BASE=hero-1; OUT=goldcitizens/public/videos
COMMON=(-hide_banner -v error -y -i "$SRC" -map 0:v:0 -an -sn -dn -map_metadata -1 -map_chapters -1 -r 30)

# Desktop MP4 (≤ 3 MB)
ffmpeg "${COMMON[@]}" -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 26 -profile:v high -movflags +faststart "$OUT/$BASE.mp4"
# Desktop WebM (≤ 3 MB)
ffmpeg "${COMMON[@]}" -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -deadline good -cpu-used 1 "$OUT/$BASE.webm"
# Mobile MP4 (≤ 1.5 MB)
ffmpeg "${COMMON[@]}" -vf "scale=1280:720:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 28 -profile:v high -movflags +faststart "$OUT/$BASE-m.mp4"
# Mobile WebM (≤ 1.5 MB)
ffmpeg "${COMMON[@]}" -vf "scale=1280:720:flags=lanczos,format=yuv420p" -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 -deadline good -cpu-used 1 "$OUT/$BASE-m.webm"

# Posters (first frame)
ffmpeg -hide_banner -v error -y -i "$SRC" -frames:v 1 -map_metadata -1 -vf "scale=1920:-2:flags=lanczos" -c:v libwebp -quality 76 "$OUT/$BASE.webp"
ffmpeg -hide_banner -v error -y -i "$SRC" -frames:v 1 -map_metadata -1 -vf "scale=1280:-2:flags=lanczos" -c:v libwebp -quality 62 -compression_level 6 "$OUT/$BASE-m.webp"

# Verify: no audio stream, correct size and duration
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate:format=duration,size -of compact "$OUT/$BASE.mp4"
```

Poster quality was tuned between 62 and 80. Keep mobile posters at about 70 KB or less.

To rebuild the font subset:
```bash
python -m fontTools.subset "C:/Users/HP/Downloads/ariane-coachella/ArianeCoachella-Bold.ttf" --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+20AC,U+2122" --layout-features='kern,liga,clig,calt' --flavor=woff2 --output-file=goldcitizens/public/fonts/ArianeCoachella-Bold.woff2
```

---

## 5. CURRENT STATUS AND KNOWN ISSUES

**Hero background videos: FIXED, verified by automated tests on 2026-11-26. The owner has not yet confirmed it in his own browser.**

- **The problem:** the videos did not play, only the posters showed, and the Next.js dev overlay showed "1 Issue".
- **Root cause of the videos:**
  - The old `playActiveVideo()` treated *any* `video.play()` rejection as a broken file. It marked the slide as failed and removed the `<video>` for good.
  - In dev, React StrictMode runs effects twice. The cleanup's `pause()` interrupted the pending `play()`, which produced a harmless `AbortError`, and that removed slide 1's video.
  - The same thing could happen in production after a tab switch or scroll during loading.
- **The video fix** (in `components/hero/Hero.tsx`, `playActiveVideo`):
  - `play()` rejections (`AbortError`, `NotAllowedError`) are now ignored. The poster stays until the video actually plays.
  - Only a real `error` event on the video triggers the poster fallback.
- **"1 Issue" cause and fix:**
  - The cause was a hydration mismatch: a browser extension adds `location="localhost"` to `<body>` before React loads.
  - Fixed with `<body suppressHydrationWarning>` in `app/layout.tsx`. This only affects attributes on `<body>` itself.
- **Verification** (Playwright with real Chrome, on both `npm run dev` and `npm run build && npm start`):
  - Frame-to-frame pixel differences show real motion on all 3 slides, then exactly 0 after each clip ends, which is the held last frame as intended.
  - Network: only `hero-1.webm` loads at start; slides 2 and 3 load lazily and are ready in time.
  - No console errors; the dev overlay is clean; build and lint have 0 warnings.
- **Next step:**
  - Ask the owner to hard-reload (Ctrl+Shift+R) and confirm the videos move and the overlay badge is gone.
  - If they still do not play for him, test with extensions disabled (an Incognito window). Check DevTools → Console and Network for the `.webm` requests. Do not touch the design while debugging.

**Measured quality** (local, not on Vercel)
- Lighthouse desktop: 100 in all categories.
- Lighthouse mobile: 93–97.
- CLS 0.
- Design match at 1440 and 1920: within about 1.5px. The title's first line ends about 2.8px short of the design.

**Not verified / open items**
- Not tested in Safari / iOS or Firefox. Only Chrome (desktop, plus mobile emulation) was tested.
- Not deployed to Vercel, so production performance there is unmeasured.
- The language selector does nothing yet.
- All button and nav anchors point to sections that do not exist yet.
- Font licence: Ariane Coachella needs a commercial licence before launch (see §2).
- No git repository was detected in the folder at handoff. Run `git status`; if needed, ask the owner before running `git init`. Never commit unless he asks.

---

## 6. DESIGN RULES (non-negotiable)

1. The owner's Figma design is **final** and must be matched **100%**. When written numbers or hints disagree with the image, **the image wins**.
2. The hero reference is `docs/hero-design.png` in this project (a copy of `C:\Users\HP\Downloads\hero-design.png`). The image is 1672px wide; scale its measurements by 1440/1672 to get CSS values at 1440 wide.
3. Never redesign, restyle, re-space, recolour, swap fonts or rewrite copy. Do not "improve" anything visually.
4. Hover states, animations and effects may only **add** to the resting design, never change it. With every effect switched off (or reduced motion on), the page must look exactly like the design.
5. Header and hero are done and approved. Do not touch them while building new sections unless the owner asks.
6. Build only what the owner has sent a design for. No extra sections, placeholders or features.

---

## 7. HOW THE OWNER WORKS

- The owner, **Olayinka**, is a product designer and **does not write code**.
- He designs each section in Figma and sends a screenshot (or a Figma link). The agent builds it.
- The agent then compares its own screenshot **side by side** with the design and fixes **every** difference before reporting done.

**Self-check before saying "done":**
1. `npm run build` gives 0 errors and 0 warnings. `npm run lint` is clean.
2. Zero console errors or warnings, and a clean Next.js dev overlay (no "Issue" badge).
3. Fonts really loaded: check `document.fonts` or DevTools; Ariane Coachella and Poppins must not fall back.
4. Screenshots at **1440, 1920 and 390** wide, compared against the design.
5. Hover and animation states checked: take screenshots mid-animation and in the hover state, and check that reduced motion works.

**Communication**
- When he must do something himself, give **short, numbered, concrete steps** (exact clicks or exact commands to paste).
- Do **not** add Claude, AI, or "Co-Authored-By" attribution lines to commits or pull requests.
- Do **not** create commits unless he asks.

---

## 8. NEXT STEPS

Build the rest of the homepage **one section at a time, only when the owner sends the Figma design for that section**. Do not start a section from these descriptions alone.

Planned sections, inspired by the interaction style of a gold retailer's site the owner likes. Use **original artwork only**; copy nothing.
1. Shop by category: tiles with a hover colour reveal.
2. New collections tiles.
3. A featured scroll scene.
4. New arrivals carousel.
5. Why buy from us cards.
6. "Sell your gold" band with count-up stats.
7. Membership tiers.
8. Heritage scroll section.
9. Reviews.
10. Footer.

New sections go inside `<main id="content">` in `app/page.tsx`, as new components in `components/`. Reuse the existing tokens, `--u` scaling and `.btn` styles.

**Small cleanups noticed** (do them only if the owner agrees)
- `README.md` is still the default create-next-app text.
- `@types/node` is `^20` while the machine runs Node 24. This is harmless and can be bumped later.
- `app/globals.css` is about 17 KB and will grow. When new sections arrive, consider splitting per-section CSS files, without changing any computed styles.
- Hero anchors `#security` and `#get-started` will need real target sections, or the owner must decide where they point.

---

## 9. FILE MAP

```
goldcitizens/
├─ AGENTS.md                 short rules for agents (read first)
├─ HANDOFF.md                this file
├─ docs/hero-design.png      final hero design reference
├─ next.config.ts            Next config + 1-year immutable cache headers for /videos and /fonts
├─ package.json              scripts: dev, build, start, lint
├─ app/
│  ├─ layout.tsx             <html>/<body>, Poppins (400/600), preloads (LCP poster, title font), metadata
│  ├─ page.tsx               <Header/> <Hero/> <main id="content"/> (empty, for future sections)
│  └─ globals.css            all tokens, @font-face, header, buttons, hero, overlay, dashes, reduced motion
├─ components/
│  ├─ Header.tsx             logo, nav, EN selector, Get Started, mobile hamburger + drawer
│  └─ hero/
│     ├─ Hero.tsx            SLIDES config, timing constants, slide clock, lazy video loading, pause on hidden/out of view, dashes, magnetic button
│     ├─ HeroText.tsx        title word split, gold sweep, description line split, reveal and exit animations
│     ├─ CursorLight.tsx     gold glow following the mouse
│     └─ GoldDust.tsx        canvas gold particles
└─ public/
   ├─ videos/                hero-{1,2,3}{,-m}.{mp4,webm,webp}
   └─ fonts/ArianeCoachella-Bold.woff2
```
