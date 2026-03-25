# Portfolio Design Spec
**Date:** 2026-03-25
**Project:** Matt Robles — Personal Portfolio
**Stack:** Next.js, TypeScript, Tailwind CSS

---

## Overview

A single-page portfolio for Matt Robles, an AI programmer specializing in LLM pipelines, autonomous agents, and automation tooling. Primary audience is **hiring managers at tech companies**. Visual direction is **Editorial Bold** — light cream background, massive serif typography, monospace technical details, and a bold red/orange/yellow gradient accent stripe. Dark sections alternate with light sections for visual contrast.

---

## Visual Design System

### Color Palette
- **Background (light sections):** `#f8f5f0` (warm off-white)
- **Background (dark sections):** `#0a0a0f` (near-black)
- **Background (darkest):** `#050505` (footer)
- **Primary text:** `#0a0a0f`
- **Accent gradient:** `linear-gradient(90deg, #ff3d00, #ff9900, #ffe600)` — used for the top stripe, CTAs, and highlights
- **Accent red:** `#ff3d00`
- **Accent orange:** `#ff9900`
- **Accent yellow:** `#ffe600`
- **Muted text:** `#666` / `#999`
- **Card background (dark):** `#161616`
- **Card border (dark):** `#222`

### Typography
- **Display / headings:** Georgia serif, weight 900, tight letter-spacing (-2px to -5px)
- **Body / UI text:** System monospace (`font-family: monospace`)
- **Hero name size:** `88px` (desktop), scales down on mobile
- **Section titles:** `32px`

### Key Design Elements
- **Accent stripe:** 4px gradient bar at the very top of light sections
- **Logo mark:** `MR_` in monospace — minimal, techy signature
- **Section numbering:** `01 /`, `02 /` etc. in red monospace before each section title
- **Red left-border accent:** Used on the hero tagline (`border-left: 3px solid #ff3d00`)
- **Tech pills:** Monospace small caps with yellow text and faint border, on dark cards

---

## Page Architecture

Single-page layout with smooth-scroll navigation. Sticky top nav. All sections stack vertically in this order:

1. Nav
2. Hero
3. Projects
4. Skills
5. About
6. Blog
7. Contact
8. Footer

### Section alternation
- Nav: light (`#f8f5f0`)
- Hero: light (`#f8f5f0`)
- Projects: dark (`#0a0a0f`)
- Skills: light (`#f8f5f0`)
- About: dark (`#0a0a0f`)
- Blog: light (`#f8f5f0`)
- Contact: dark (`#0a0a0f`)
- Footer: darkest (`#050505`)

---

## Section Specs

### 1. Nav
- **Background:** `#f8f5f0`
- **Left:** `MR_` logo in monospace bold
- **Center:** Links — Projects, Skills, About, Blog, Contact (monospace, small caps, uppercase)
- **Right:** "Resume ↓" button (dark filled, monospace)
- **Border:** 1px bottom border `#eee`
- **Behavior:** Sticky on scroll

### 2. Hero
- **Accent stripe:** 4px gradient at top
- **Eyebrow:** `▸ AI Programmer & Automation Engineer` — red monospace, letter-spaced
- **Name:** `MATT ROBLES` in massive serif (88px), two lines, tight tracking
- **Tagline:** 1–2 sentence description, monospace, red left-border accent
- **CTAs:** "View Projects →" (dark filled) + "Get in Touch" (dark outlined)
- **Stats:** Floating right — two stats (e.g., "12+ AI Projects", "3yr Experience") in monospace

### 3. Projects
- **Background:** Dark (`#0a0a0f`)
- **Section label:** `01 / Selected Work`
- **Layout:** 2×2 grid + one "ghost" card showing "+N more → View All"
- **Project card contents:**
  - Category tag (e.g., `LLM Agent`) — orange monospace
  - Project name — bold serif
  - Description — monospace, muted
  - Tech pills — yellow monospace with faint border
- **Total projects shown:** 3 real + 1 "view all" placeholder
- **Full projects page:** Separate `/projects` route with all work listed

### 4. Skills
- **Background:** Light (`#f8f5f0`)
- **Section label:** `02 / Skills & Stack`
- **Layout:** 3-column grid
- **Columns:** AI & LLMs · Automation · Web
- **Each skill row:** Name + gradient progress bar + level label (`Expert`, `Advanced`, `Mid`)
- **Accent stripe:** 4px dark top border separating from hero

### 5. About
- **Background:** Dark (`#0a0a0f`)
- **Section label:** `03 / About Me`
- **Layout:** 2-column — bio text left, highlight cards right
- **Bio:** 3 short paragraphs in monospace, white on dark
- **Highlight cards:** 3 cards with emoji icon, bold title (orange), short description
  - "AI-First Mindset"
  - "Automation Builder"
  - "Ships Fast"

### 6. Blog / Writing
- **Background:** Light (`#f8f5f0`)
- **Section label:** `04 / Writing`
- **Layout:** Vertical list of articles
- **Each item:** Date (left, monospace) · Title + excerpt (center, serif title) · Category tag (right, red)
- **Show:** 3 most recent posts with "View All →" link

### 7. Contact
- **Background:** Dark (`#0a0a0f`)
- **Section label:** `05 / Contact`
- **Layout:** 2-column — text/links left, form right
- **Headline:** `Let's build something.` — large serif, white, with red period
- **Sub-copy:** Short paragraph about openness to roles/contracts
- **Links:** GitHub, LinkedIn, Email — monospace with `→` prefix, orange arrow
- **Form fields:** Name, Email, Message — dark background inputs
- **Submit button:** Gradient (`#ff3d00` → `#ff9900`)

### 8. Footer
- **Background:** `#050505`
- **Left:** `MR_` logo in dark gray
- **Right:** `© 2025 MATT ROBLES — BUILT WITH NEXT.JS` in dark gray monospace

---

## Component Structure

```
app/
  page.tsx                  — Main single-page layout, assembles all sections
  layout.tsx                — Root layout, global styles, metadata
  globals.css               — Tailwind base + custom CSS variables
  projects/
    page.tsx                — Full projects listing page

components/
  Nav.tsx                   — Sticky navigation bar
  Hero.tsx                  — Hero section
  Projects.tsx              — Projects grid section
  Skills.tsx                — Skills & stack section
  About.tsx                 — About section
  Blog.tsx                  — Blog/writing section
  Contact.tsx               — Contact form + links section
  Footer.tsx                — Footer

data/
  projects.ts               — Project data (name, tag, description, tech, links)
  skills.ts                 — Skills data (name, category, level)
  posts.ts                  — Blog post metadata (title, date, excerpt, tag, slug)
```

---

## Routing

| Route | Description |
|---|---|
| `/` | Single-page portfolio (all sections) |
| `/projects` | Full projects listing |
| `/blog/[slug]` | Individual blog post (MDX or markdown) |

---

## Data & Content

All content is static — no CMS, no database. Data lives in `data/` as TypeScript files. Blog posts are MDX files in `content/posts/`.

**Placeholder content to be replaced:**
- Project names, descriptions, links, and tech stacks
- Skills levels
- Blog post titles, excerpts, dates
- About bio text
- Contact links (GitHub, LinkedIn, email)
- Stats in hero (years of experience, project count)

---

## Responsive Behavior

- **Desktop (≥1024px):** Full layout as designed
- **Tablet (768–1023px):** 2-col grids collapse to 1-col; hero name scales to ~56px
- **Mobile (<768px):** Single column; nav collapses to hamburger menu; hero name ~40px

---

## Animations & Interactions

- Smooth scroll between sections (CSS `scroll-behavior: smooth`)
- Nav links highlight active section on scroll (Intersection Observer)
- Project cards: subtle border highlight on hover
- Contact form: basic validation before submit, success/error state
- No heavy animation libraries — keep it fast and clean

---

## Technical Constraints

- Must use existing Next.js App Router setup
- Tailwind CSS for styling (already installed)
- TypeScript throughout
- No external UI component libraries — custom components only
- Static export capable (no server-side data fetching required)
- Performance target: Lighthouse score ≥ 90 on all metrics
