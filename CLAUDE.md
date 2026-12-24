# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

Personal portfolio website for **Mohamed Aziz Guenni** ("Aziz") — a Tunisian
Computer Engineering graduate doing a Professional Master's in Network Expertise
(Network & Information Systems Security) at ISIMa. **Positioning (Dec 2026):
"Network & Infrastructure Security"** — infrastructure, networks and security
first, but he still builds web and mobile apps and the site must keep saying so. Do not
reintroduce "Full-Stack Web & Mobile Developer" wording, and do not add "looking
for a PFE/internship" lines: the copy is meant to stay valid for years. A single-page marketing site
(plus a hash-routed project archive) presenting his bio, tech stack, projects,
certificates, LinkedIn recommendations, contact options, and his Udemy course.

- `package.json` name: `aziz-portfolio` (v1.0.0)
- Live URL / GitHub Pages base: `https://azyzex.github.io/AzyzPortfolio/`
- Git remote: `https://github.com/azyzex/AzyzPortfolio.git`
- Deployed by `.github/workflows/deploy.yml` on every push to `main`.
- This folder is a **rewrite** of an older portfolio (vanilla HTML/Bootstrap).
  The old one is **not** a portfolio project and must not be listed as one.

## Stack

- **React 19** + **TypeScript** (`~5.7`), built with **Vite 6**
- **framer-motion** for all animation (entrance reveals, hover, marquees).
  Components import `m as motion` (never the full `motion`); `main.tsx` wraps
  the app in `<LazyMotion strict>` and loads `domMax` as its own chunk from
  `src/utils/motionFeatures.ts`. A plain `motion` import throws under `strict`.
- The project archive (`AllProjects`) is `React.lazy`-loaded in `App.tsx`.
- **lucide-react** for icons
- **Tailwind CSS 3** is installed but the UI is styled **entirely by hand-written
  CSS** in `src/styles.css` (BEM-ish class names like `.work-piece`,
  `.archive-card__media`, `.course-cover`). **No Tailwind utility classes are
  used**; it is kept solely for its base reset (preflight), which the layout
  depends on. Treat `src/styles.css` as the real stylesheet.
- **sharp** (dev) powers the two asset scripts below.
- ESLint 9 (flat config) with typescript-eslint + react-hooks + react-refresh

## Commands

```bash
npm run dev              # Vite dev server
npm run build            # tsc -b && vite build  -> dist/
npm run preview          # serve dist/ (at /AzyzPortfolio/)
npm run lint             # eslint .
npm run optimize:images  # convert new PNG/JPG/JFIF under public/assets to WebP
npm run generate:og      # re-render public/assets/og/og-card.png
```

No test runner is wired up. `@playwright/test` is installed and is handy for
ad-hoc browser checks against `npm run preview`; its bundled browser is not
downloaded, so launch with `chromium.launch({ channel: "chrome" })`.

## Architecture

Entry: `index.html` -> `src/main.tsx` -> `src/App.tsx`.

`App.tsx` switches between two views with a tiny hash router
(`src/utils/router.ts`): `#/projects` is a route (leading slash), anything else
(`#about`, `#contact`…) is a normal in-page anchor on the home view.
`#/projects/<slug>` (built with `projectHref(slug)`) is the archive with that
project's dialog already open.

```
<Header />
<main>
  home (#/ or any anchor):          archive (#/projects):
    <Hero />        #top              <AllProjects />
    <About />       #about
    <SkillsTimeline /> #skills
    <Projects />    #projects
    <Course />      #course
    <Proof />       #certificates
    <Contact />     #contact
</main>
<Footer />
```

### Single source of truth: `src/data/portfolio.ts`

**The most important file in the repo.** Almost all content lives here as typed
exports; components are presentational and map over it. To change site
content, edit this file, not the components. Key exports:

- `profile` — name, title, location, email, phone, bio, photo, availability.
  `profile.email` (`mohamedazizguenni@gmail.com`, his Google account email since 24 Dec 2026; the old `azizguenni0@gmail.com` still receives mail) is correct — don't "fix" it.
- `navItems` — header navigation (Header imports it).
- `techItems` — the flat tech list in the Skills marquee (per-item `accent`
  colour). Logos are self-hosted in `public/assets/tech/`, copied from a pinned
  devicon release by `npm run fetch:icons` — rerun it after adding a
  `devicon("name")` entry.
- `services`, `skillGroups`, `focusAreas`, `experience`, `education` are kept
  up to date but are **not rendered** anywhere yet.
- `projects: Project[]` — 19 projects, newest first. All have a 16:10 WebP
  `image`. `featured: true` ones surface on the home page (**only the first 4
  featured** are shown, in array order). Aziz chose them on 2026-12-24:
  GlusterFS Recovery Lab, The Roof, Printed Feeling, TunIA.
  Optional `diagram` (SVG, shown as a third page of the dialog's media gallery),
  `lessons` ("What broke, and how I fixed it" write-ups) and `codeNote` (why
  there is no public code). Optional `video` — see "Project videos" below.
- `footnotes: Footnote[]` — small, basic or unfinished work (Master's labs, course
  projects, a hackathon prototype, PitchUp and the GDG TechFest site) that Aziz
  wants shown but not as project cards. Optional `image` = thumbnail. Rendered only in the archive's footnotes dialog. Links go to the
  LinkedIn post where its URL was found, else to his LinkedIn activity page.
- `people` + `contributors?: Person[]` (on projects and footnotes) — who Aziz
  built something with, from his LinkedIn project contributors. Rendered by
  `Contributors.tsx`: an avatar stack + first names on archive cards, linked
  chips in the project dialog, the home work piece and footnotes. No `image`
  → initials. Recommenders' avatars are reused.
- `certificates` (29), `recommendations` (6), `socialLinks`. A certificate's
  `file` is what the card links to; when that's a PDF, `image` supplies the card
  preview (e.g. the 20 Anthropic Academy certificates are ONE entry: a 5×4
  collage image linking to the combined PDF — Aziz wants them kept as one).
- `cv` — a single `LinkItem`. The one PDF contains both the English and the
  French CV, so there is one download everywhere (Header, Hero, Contact).
- `course` — the Udemy course shown in the `Course` section.
- `experience` / `education` (`TimelineItem[]`), `skillGroups`, `services`,
  `focusAreas` — exported but **not currently rendered** (kept for a future
  timeline / services section). There is no experience timeline on the site.

Types (`LinkItem`, `Project`, `TimelineItem`, `Certificate`, `Recommendation`,
`TechItem`) are defined in the same file.

### Languages: English / French (`src/i18n/`)

The whole site switches between English and French with the EN | FR pill in
the header (`LanguageSwitch.tsx`). **Every new string or content field needs
both languages.**

- `language.ts` — the `languages` list and `useLanguage()` → `{ lang, setLang, t }`.
- `LanguageProvider.tsx` (wraps App in main.tsx) — remembers the choice in
  localStorage (`portfolio-lang`), otherwise follows the browser (any `fr-*`
  locale → French), and sets `<html lang>` and the tab title.
- `ui.ts` — all interface text. `fr` is typed as `UiStrings` (the shape of
  `en`), so a string added to `en` but not `fr` fails the build. Strings that
  embed a value are small functions (`seeAll(count)`).
- `content.fr.ts` — French content, layered over portfolio.ts (which stays
  English and the source of truth): `projectsFr` keyed by project `slug`,
  `footnotesFr` by footnote `id`, plus profile, course, link labels
  (`linkLabelsFr`) and plain-word tags (`tagsFr`). Product names and measured
  numbers are kept as is. Recommendation quotes and roles, and certificate
  titles, are NOT translated (they are other people's / issuers' own words).
- `useContent.ts` — components read content through `useContent()`, which
  returns profile, navItems, projects, footnotes, recommendations and course in
  the current language. It also translates the free-form dates
  (`Aug 2026 - Sep 2026` → `août 2026 – sept. 2026`, `Present` →
  `aujourd'hui`, `Jun 26, 2026` → `26 juin 2026`). Anything without a French
  entry falls back to English, and `npm run dev` warns in the console which
  ones are missing.
- To add a project: add it to portfolio.ts as before, then its
  `{ category, summary, details, role }` under its slug in `projectsFr`. Same
  for a footnote (it needs an `id`). A new plain-word tag or link label goes in
  `tagsFr` / `linkLabelsFr`.
- To add a language: add its code to `languages`, a dictionary in ui.ts, a
  content file like content.fr.ts, and branch on it in useContent.ts.
- Not translated: `public/privacy.html` and the static OG/meta tags in
  index.html (link-preview crawlers read those once, in English).

### Components (`src/components/`)

- `Header.tsx` — sticky pill nav, EN | FR switch, Resume link; mobile
  hamburger toggles `.nav--open` (the Resume pill is hidden at ≤560px; the hero
  and contact sections carry it there).
- `Hero.tsx` — "Hi, I'm Aziz." headline, role, intro, View work / Resume.
- `About.tsx` — bio copy beside a tilted polaroid photo with a
  "currently doing master's" sticky note.
- `SkillsTimeline.tsx` — despite the name, renders only the 5-row tech marquee
  (`techItems`). The timeline it once had was removed.
- `Projects.tsx` — first 4 featured projects as alternating large "work
  pieces", then a "See all N projects" button to `#/projects`. Each piece's
  image (and title) links to `#/projects/<slug>` and plays the hover video.
- `AllProjects.tsx` — the archive: a grid of every project as cards, each
  opening a two-note detail dialog (Escape/backdrop closes, body scroll locked,
  focus restored). The grid is flex-wrap + `justify-content: center`, so an
  incomplete last row is always centred; `--archive-cols` (3/2/1 at >1060 /
  ≤1060 / ≤700px) sets the card width. A `#/projects/<slug>` hash opens that
  dialog on arrival and scrolls its card into view behind it; closing it
  `replaceState`s back to `#/projects` and focuses the card. Below the grid, a
  tilted yellow sticky note (`.footnotes-card`, the whole note is the button,
  previewing the first 4 titles) opens `FootnotesDialog`: one tilted, taped note
  listing `footnotes`. Both dialogs share `useDialogBehaviour` (scroll lock,
  Escape, focus in and back). Cards with a `video` play it on hover, and their dialog
  pages between image and video (see below).
- `Proof.tsx` — two infinite marquees: certificates and recommendations.
  Durations are computed from item count × per-card travel constants
  (`certificateTravelPx` / `recommendationTravelPx`) to hold a constant px/s —
  **if card widths change in CSS, update the matching constant**. Certificate
  cards load the small copy from `certificates/thumbs/`; the link opens the
  full-size file.
- `Contact.tsx` — contact details + "Email me" modal. The modal opens on a
  chooser (Write a message / Gmail / Outlook) and **morphs** into a form by
  tweening the measured content height (`ResizeObserver` → animated
  `.email-modal__viewport` height) while `AnimatePresence mode="popLayout"`
  crossfades — do NOT use framer's `layout` prop here, it scale-distorts the
  children. Escape closes it and page scroll is locked while open. The form
  POSTs to `VITE_FORMSPREE_ENDPOINT`; unset, it falls back to `mailto:`.
- `Course.tsx` — sits between Projects and Proof: tilted, taped course cover + copy +
  topic chips + "Check out the course" button, from `course` in portfolio.ts.
- `CardVideo.tsx` — the muted hover clip (`CardVideo`) and `VideoSources`
  (WebM then MP4), shared by the archive cards, the home work pieces and the
  dialog's gallery.
- `Footer.tsx`, `SectionHeader.tsx` — small presentational helpers.

### Project videos (hover-to-play)

`Project.video` is a path **without extension**; both `<path>.webm` (VP9) and
`<path>.mp4` (H.264) must exist. WebM is listed first because some systems —
notably Windows "N" editions, which Aziz's machine is — cannot decode H.264 at
all; the MP4 covers older Safari. On archive cards the `image` stays as the
poster and the clip fades in once it is actually playing; nothing is fetched
until the first hover (`preload="none"`, sources attached on demand). Hover
playback is deliberately **not** gated on `prefers-reduced-motion` — it only
starts because the visitor pointed at the card, and Aziz's own Windows has
animations turned off (which browsers report as reduce-motion). In the detail dialog, a project with a
video gets `MediaGallery`: two pages (Image, then Video) on a sliding track
with arrows + Image/Video tabs + ←/→ keys; the video plays (with sound) when
paged to and pauses when paged away.

Check frame 0 first: exported promo videos often carry a title-card "poster"
as their very first frame, which flashes on hover (and on every loop). The
Rehearsal source did; it's dropped with `trim=start_frame=1` in the `-vf` chain
(plus `-af "atrim=start=0.0334,asetpts=PTS-STARTPTS"` at 30fps).

The hover reveal (fade + blur-to-sharp + slight zoom) is exempted from the
global reduced-motion rule for opacity/filter only — see the end of styles.css.

Recipe (keep clips short; ~2–3 MB each at 1280px):

```bash
ffmpeg -i in.mp4 -vf scale=1280:-2 -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart <slug>-preview.mp4
ffmpeg -i in.mp4 -vf scale=1280:-2 -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 \
  -c:a libopus -b:a 80k <slug>-preview.webm
```

### Utilities (`src/utils/`)

- `assets.ts` — `assetPath(path)` prefixes Vite's `BASE_URL` (`/AzyzPortfolio/`).
  **Always route public-asset URLs through `assetPath()`**; external URLs and
  `mailto:`/`tel:` pass through. Leading slashes are stripped.
- `motion.ts` — shared framer-motion variants: `spring`, `fadeUp`, `softScale`,
  `staggerContainer`, `viewportOnce`. Reuse these instead of inlining.
- `router.ts` — the two-view hash router, `projectHref` / `readProjectSlug`
  for project deep links, and the post-navigation scroll fix.

Note: framer writes an inline `transform` on anything it animates, which
overrides a CSS `transform: rotate(...)`. For a tilted motion element, put the
tilt in framer (`style={{ rotate: -2.2 }}`), not in CSS (see `Course.tsx`).

## Assets (`public/assets/`)

Copied verbatim into `dist/`. **Everything raster is WebP** (except the OG
card, which stays PNG because some link-preview crawlers don't read WebP).

- `profile/aziz.webp` — profile photo (also used by the OG script)
- `cv/cv guenni mohamed aziz.pdf` — CV, English + French in one file
- `certificates/<slug>.webp` (full, ≤1800px) + `certificates/thumbs/<slug>.webp`
  (720px, used by the marquee)
- `recommendations/<person>/avatar.webp` (192px square).
- `projects/<slug>/<slug>-hero.webp` — 16:10 thumbnails, plus
  `<slug>-preview.{webm,mp4}` for every project (made with /brag; sources
  in each project repo's `brag-output/`)
- `course/sftp-course.webp`, `og/og-card.png`

To add an image: drop the PNG/JPG into the right folder, run
`npm run optimize:images` (converts to WebP with per-folder sizing, makes
certificate thumbs, deletes the original, prints the new path), then reference
the `.webp` in `portfolio.ts`.

Git-ignored local staging folders (never shipped): `_intake/`, `thumbnails/`.

## Conventions & gotchas

- Content changes go in `src/data/portfolio.ts`; styling in `src/styles.css`.
- `vite.config.ts` derives `base` from `package.json` `homepage`, and fills
  `%SITE_URL%` in `index.html` (OG/Twitter tags). To move the site, change
  **only** `homepage`.
- Responsive CSS breakpoints: 1060px, 820px (mobile nav, stacked layouts),
  560px. `prefers-reduced-motion` is respected.
- Several source files use CRLF line endings and some use LF — preserve each
  file's own.
- The background grid is a fixed `body::before` layer: it stays put while the
  content scrolls over it. `body` has `isolation: isolate` so that z-index -1
  layer paints above body's own background (`:root` is white, so body's
  background does not propagate to the canvas).
- Design language: light "paper" theme, teal (`--teal #0699a8`) + warm yellow
  accents, serif (Georgia) italic flourishes via `--serif`, monospace accents
  via `--mono`, dotted-grid background, tactile decoration (tilted cards,
  sticky notes, tape strips) — laid out with grid/flex, never free-floating
  absolute positioning.

## SEO

- `index.html`: title/description/Open Graph tags, `hreflang` alternates
  (French is `?lang=fr`, read by `LanguageProvider`), and a JSON-LD `Person`.
- `public/sitemap.xml` lists both language URLs. There is no `robots.txt`:
  on a GitHub Pages project site it would sit under `/AzyzPortfolio/`, where
  crawlers never look. Submit the sitemap in Google Search Console instead.
- The CV download (`public/assets/cv/cv guenni mohamed aziz.pdf`) is the EN + FR
  "portfolio" variant from the CV builder in the PFE folder, merged into one PDF.
