# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete Editorial Bold portfolio for Matt Robles — AI programmer — in Next.js 16 with all sections, MDX blog, and Formspree contact form.

**Architecture:** Single-page App Router site (`app/page.tsx`) assembling section components, with two sub-routes (`/projects`, `/blog/[slug]`). All content is static TypeScript data files + MDX. Tailwind v4 custom theme tokens defined in `globals.css` via `@theme`. No external UI libraries.

**Tech Stack:** Next.js 16.2.1, React 19, TypeScript, Tailwind v4, `@next/mdx`, Formspree (contact form), Georgia serif (system font), Geist Mono (already installed).

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `app/globals.css` | Modify | Tailwind v4 `@theme` color/font tokens |
| `app/layout.tsx` | Modify | Metadata, font setup |
| `app/page.tsx` | Rewrite | Home page — assembles all section components |
| `app/projects/page.tsx` | Create | Full projects listing |
| `app/blog/[slug]/page.tsx` | Create | MDX blog post page |
| `next.config.ts` | Modify | Enable MDX page extensions |
| `mdx-components.tsx` | Create | Required by @next/mdx — exports `useMDXComponents` |
| `components/Nav.tsx` | Create | Sticky nav with mobile hamburger |
| `components/Hero.tsx` | Create | Hero section |
| `components/Projects.tsx` | Create | Projects grid section |
| `components/Skills.tsx` | Create | Skills & stack section |
| `components/About.tsx` | Create | About section |
| `components/Blog.tsx` | Create | Writing/blog section |
| `components/Contact.tsx` | Create | Contact form section (Formspree) |
| `components/Footer.tsx` | Create | Footer |
| `data/projects.ts` | Create | Project data + `Project` interface |
| `data/skills.ts` | Create | Skills data + `Skill` interface |
| `data/posts.ts` | Create | Post metadata + `Post` interface |
| `content/posts/sample-post.mdx` | Create | One sample blog post |
| `public/resume.pdf` | Note | Placeholder — user replaces with real file |
| `__tests__/contact-validation.test.ts` | Create | Unit tests for form validation logic |
| `__tests__/components.test.tsx` | Create | Smoke tests for key components |
| `lib/validateContact.ts` | Create | Pure contact form validation function |

---

## Task 1: Foundation — Tailwind theme + test setup

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `jest.config.ts`
- Create: `jest.setup.ts`

- [ ] **Step 1: Install test dependencies**

```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

Expected: packages installed, no errors.

- [ ] **Step 2: Create jest.config.ts**

```ts
// jest.config.ts
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',
  setupFilesAfterEach: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

export default createJestConfig(config)
```

> **Note:** `next/jest` is the standard way to configure Jest in Next.js. It handles transforms, module aliases, and CSS mocking automatically.

- [ ] **Step 3: Create jest.setup.ts**

```ts
// jest.setup.ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Add test script to package.json**

In `package.json`, add to the `"scripts"` block:
```json
"test": "jest",
"test:watch": "jest --watch"
```

- [ ] **Step 5: Add Tailwind v4 custom theme tokens to globals.css**

Replace the contents of `app/globals.css` with:

```css
@import "tailwindcss";

@theme {
  --color-cream: #f8f5f0;
  --color-ink: #0a0a0f;
  --color-ink-dark: #050505;
  --color-card-dark: #161616;
  --color-accent: #ff3d00;
  --color-accent-orange: #ff9900;
  --color-accent-yellow: #ffe600;
  --color-muted: #666666;
  --color-muted-light: #999999;
  --color-border-dark: #222222;
  --font-display: Georgia, serif;
  --font-mono: var(--font-geist-mono), monospace;
}

body {
  background: var(--color-cream);
  color: var(--color-ink);
}
```

> **Tailwind v4 note:** Unlike v3, there is no `tailwind.config.js`. All custom design tokens live in `@theme {}` inside `globals.css`. The `--color-*` prefix makes tokens available as `bg-cream`, `text-ink`, `border-accent`, etc. The `--font-display` token is available as `font-display`.

- [ ] **Step 6: Update layout.tsx metadata and remove dark mode override**

```tsx
// app/layout.tsx
import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import './globals.css'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Matt Robles — AI Programmer',
  description:
    'AI engineer specializing in LLM pipelines, autonomous agents, and automation tooling.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistMono.variable}>
      <body>{children}</body>
    </html>
  )
}
```

> **Note:** Geist Sans is removed — the design uses Georgia (system serif) for display and Geist Mono for UI text. Only Geist Mono needs to be loaded.

- [ ] **Step 7: Verify Tailwind tokens work**

Run `npm run dev` and open `http://localhost:3000`. The page background should be cream (`#f8f5f0`). No console errors.

- [ ] **Step 8: Commit**

```bash
git add app/globals.css app/layout.tsx jest.config.ts jest.setup.ts package.json
git commit -m "feat: add tailwind v4 theme tokens, test setup"
```

---

## Task 2: Data files

**Files:**
- Create: `data/projects.ts`
- Create: `data/skills.ts`
- Create: `data/posts.ts`

- [ ] **Step 1: Create data/projects.ts**

```ts
// data/projects.ts
export interface Project {
  slug: string
  tag: string
  name: string
  description: string
  tech: string[]
  repoUrl?: string
  liveUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'autodoc-ai',
    tag: 'LLM Agent',
    name: 'AutoDoc AI',
    description:
      'Autonomous agent that reads codebases and generates structured documentation with zero human input.',
    tech: ['GPT-4o', 'LangChain', 'Python'],
    repoUrl: 'https://github.com/mattrobles/autodoc-ai',
    featured: true,
  },
  {
    slug: 'pipeline-forge',
    tag: 'Automation',
    name: 'Pipeline Forge',
    description:
      'No-code AI pipeline builder. Connect LLMs, tools, and data sources with a visual drag-and-drop interface.',
    tech: ['OpenAI', 'Next.js', 'TypeScript'],
    repoUrl: 'https://github.com/mattrobles/pipeline-forge',
    liveUrl: 'https://pipelineforge.dev',
    featured: true,
  },
  {
    slug: 'knowledgekit',
    tag: 'RAG System',
    name: 'KnowledgeKit',
    description:
      'Production-grade RAG system with hybrid search, reranking, and citation tracking for enterprise teams.',
    tech: ['Anthropic', 'Pinecone', 'FastAPI'],
    repoUrl: 'https://github.com/mattrobles/knowledgekit',
    featured: true,
  },
  {
    slug: 'workflow-bot',
    tag: 'Automation',
    name: 'WorkflowBot',
    description:
      'Slack bot that listens for triggers and executes multi-step automation workflows using natural language instructions.',
    tech: ['Claude', 'Slack API', 'Node.js'],
    repoUrl: 'https://github.com/mattrobles/workflow-bot',
    featured: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
```

- [ ] **Step 2: Create data/skills.ts**

```ts
// data/skills.ts
export interface Skill {
  name: string
  category: 'AI & LLMs' | 'Automation' | 'Web'
  level: 'Expert' | 'Advanced' | 'Mid'
  fillPercent: number
}

export const skills: Skill[] = [
  // AI & LLMs
  { name: 'OpenAI API', category: 'AI & LLMs', level: 'Expert', fillPercent: 95 },
  { name: 'Anthropic Claude', category: 'AI & LLMs', level: 'Expert', fillPercent: 92 },
  { name: 'LangChain', category: 'AI & LLMs', level: 'Advanced', fillPercent: 85 },
  { name: 'RAG / Embeddings', category: 'AI & LLMs', level: 'Advanced', fillPercent: 80 },
  // Automation
  { name: 'Python', category: 'Automation', level: 'Expert', fillPercent: 95 },
  { name: 'n8n / Make', category: 'Automation', level: 'Advanced', fillPercent: 80 },
  { name: 'FastAPI', category: 'Automation', level: 'Advanced', fillPercent: 78 },
  { name: 'Docker', category: 'Automation', level: 'Mid', fillPercent: 68 },
  // Web
  { name: 'Next.js', category: 'Web', level: 'Advanced', fillPercent: 82 },
  { name: 'TypeScript', category: 'Web', level: 'Advanced', fillPercent: 78 },
  { name: 'Tailwind CSS', category: 'Web', level: 'Advanced', fillPercent: 85 },
  { name: 'PostgreSQL', category: 'Web', level: 'Mid', fillPercent: 68 },
]

export const skillsByCategory = (category: Skill['category']) =>
  skills.filter((s) => s.category === category)
```

- [ ] **Step 3: Create data/posts.ts**

```ts
// data/posts.ts
export interface Post {
  slug: string
  title: string
  date: string // ISO: "2025-03-15"
  excerpt: string
  tag: string
}

export const posts: Post[] = [
  {
    slug: 'production-rag-no-hallucinations',
    title: "Building Production RAG That Doesn't Hallucinate",
    date: '2025-03-10',
    excerpt:
      'Hybrid search, reranking strategies, and why your chunk size is probably wrong.',
    tag: 'LLMs',
  },
  {
    slug: 'agents-are-hard',
    title: 'Agents Are Hard: What I Learned Shipping My First Autonomous System',
    date: '2025-02-18',
    excerpt:
      'The gap between agent demos and production agents is enormous. Here is what fills it.',
    tag: 'Agents',
  },
  {
    slug: 'automating-dev-workflow',
    title: 'Automating My Entire Dev Workflow with Claude Code',
    date: '2025-01-22',
    excerpt:
      'How I use AI as a force multiplier — without losing control of what ships.',
    tag: 'Automation',
  },
]

export const recentPosts = posts.slice(0, 3)
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add data/
git commit -m "feat: add project, skills, and post data files"
```

---

## Task 3: Contact validation (TDD)

**Files:**
- Create: `lib/validateContact.ts`
- Create: `__tests__/contact-validation.test.ts`

- [ ] **Step 1: Write the failing tests**

```ts
// __tests__/contact-validation.test.ts
import { validateContact } from '@/lib/validateContact'

describe('validateContact', () => {
  it('returns no errors for valid input', () => {
    const result = validateContact({ name: 'Alice', email: 'alice@example.com', message: 'Hello' })
    expect(result).toEqual({})
  })

  it('requires name', () => {
    const result = validateContact({ name: '', email: 'alice@example.com', message: 'Hello' })
    expect(result.name).toBeDefined()
  })

  it('requires email', () => {
    const result = validateContact({ name: 'Alice', email: '', message: 'Hello' })
    expect(result.email).toBeDefined()
  })

  it('rejects invalid email format', () => {
    const result = validateContact({ name: 'Alice', email: 'notanemail', message: 'Hello' })
    expect(result.email).toBeDefined()
  })

  it('does not require message', () => {
    const result = validateContact({ name: 'Alice', email: 'alice@example.com', message: '' })
    expect(result.message).toBeUndefined()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern=contact-validation
```

Expected: FAIL — `Cannot find module '@/lib/validateContact'`

- [ ] **Step 3: Create lib/validateContact.ts**

```ts
// lib/validateContact.ts
export interface ContactFields {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (!fields.name.trim()) errors.name = 'Name is required'
  if (!fields.email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_RE.test(fields.email)) {
    errors.email = 'Enter a valid email address'
  }
  return errors
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=contact-validation
```

Expected: PASS — 5 tests passing.

- [ ] **Step 5: Commit**

```bash
git add lib/validateContact.ts __tests__/contact-validation.test.ts
git commit -m "feat: add contact form validation (TDD)"
```

---

## Task 4: Nav component

**Files:**
- Create: `components/Nav.tsx`

- [ ] **Step 1: Write the failing smoke test**

```tsx
// __tests__/components.test.tsx
import { render, screen } from '@testing-library/react'
import Nav from '@/components/Nav'

describe('Nav', () => {
  it('renders all nav links', () => {
    render(<Nav />)
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders the logo mark', () => {
    render(<Nav />)
    expect(screen.getByText('MR_')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- --testPathPattern=components
```

Expected: FAIL — `Cannot find module '@/components/Nav'`

- [ ] **Step 3: Create components/Nav.tsx**

```tsx
// components/Nav.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1))
    const observers = sections.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 bg-cream border-b border-[#eee]">
        <Link href="/" className="font-mono font-bold tracking-widest text-ink text-sm">
          MR_
        </Link>
        {/* Desktop links */}
        <div className="hidden md:flex gap-7">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={`font-mono text-[11px] tracking-widest uppercase transition-colors ${
                activeSection === href.slice(1) ? 'text-accent' : 'text-muted hover:text-accent'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
        {/* Resume button (desktop) */}
        <a
          href="/resume.pdf"
          download
          className="hidden md:block bg-ink text-white font-mono text-[11px] tracking-widest px-4 py-2"
        >
          Resume ↓
        </a>
        {/* Hamburger (mobile) */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-5 h-0.5 bg-ink" />
          <span className="block w-5 h-0.5 bg-ink" />
          <span className="block w-5 h-0.5 bg-ink" />
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-ink flex flex-col items-center justify-center">
          <button
            className="absolute top-5 right-8 text-accent text-3xl font-mono"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
          <div className="flex flex-col items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-white text-[32px] font-black tracking-tight"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS — 2 tests passing.

- [ ] **Step 5: Commit**

```bash
git add components/Nav.tsx __tests__/components.test.tsx
git commit -m "feat: add Nav component with mobile hamburger"
```

---

## Task 5: Hero section

**Files:**
- Create: `components/Hero.tsx`

- [ ] **Step 1: Add Hero smoke test to `__tests__/components.test.tsx`**

```tsx
import Hero from '@/components/Hero'

describe('Hero', () => {
  it('renders name', () => {
    render(<Hero />)
    expect(screen.getByText('MATT')).toBeInTheDocument()
    expect(screen.getByText('ROBLES')).toBeInTheDocument()
  })

  it('renders primary CTA', () => {
    render(<Hero />)
    expect(screen.getByText(/View Projects/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

Expected: FAIL — `Cannot find module '@/components/Hero'`

- [ ] **Step 3: Create components/Hero.tsx**

```tsx
// components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative bg-cream px-8 pt-16 pb-20 overflow-hidden">
      {/* Gradient stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #ff3d00 0%, #ff9900 40%, #ffe600 100%)' }}
      />

      <p className="font-mono text-[11px] tracking-[3px] text-accent uppercase mb-5">
        ▸ AI Programmer &amp; Automation Engineer
      </p>

      <h1
        className="font-display font-black text-ink leading-none mb-6"
        style={{ fontSize: 'clamp(48px, 10vw, 88px)', letterSpacing: '-0.05em' }}
      >
        <span className="block">MATT</span>
        <span className="block">ROBLES</span>
      </h1>

      <p className="font-mono text-sm text-muted leading-8 max-w-md mb-9 pl-4 border-l-[3px] border-accent">
        I build intelligent systems that automate complexity —<br />
        LLM pipelines, AI agents, and tools that actually ship.
      </p>

      <div className="flex flex-wrap gap-3">
        <a
          href="#projects"
          className="bg-ink text-white font-mono text-xs tracking-widest px-6 py-3 border-2 border-ink hover:bg-[#333] transition-colors"
        >
          View Projects →
        </a>
        <a
          href="#contact"
          className="bg-transparent text-ink font-mono text-xs tracking-widest px-6 py-3 border-2 border-ink hover:bg-ink/5 transition-colors"
        >
          Get in Touch
        </a>
      </div>

      {/* Stats — hidden on mobile */}
      <div className="hidden md:flex absolute right-8 bottom-20 flex-col gap-5 text-right">
        <div>
          <div className="font-mono font-black text-4xl text-ink leading-none">12+</div>
          <div className="font-mono text-[10px] tracking-[2px] text-muted-light uppercase mt-1">AI Projects</div>
        </div>
        <div>
          <div className="font-mono font-black text-4xl text-ink leading-none">3yr</div>
          <div className="font-mono text-[10px] tracking-[2px] text-muted-light uppercase mt-1">Experience</div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS — all tests passing.

- [ ] **Step 5: Commit**

```bash
git add components/Hero.tsx
git commit -m "feat: add Hero section"
```

---

## Task 6: Projects section

**Files:**
- Create: `components/Projects.tsx`

- [ ] **Step 1: Add Projects smoke test**

```tsx
import Projects from '@/components/Projects'

describe('Projects', () => {
  it('renders section heading', () => {
    render(<Projects />)
    expect(screen.getByText('Selected Work')).toBeInTheDocument()
  })

  it('renders featured projects', () => {
    render(<Projects />)
    expect(screen.getByText('AutoDoc AI')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

- [ ] **Step 3: Create components/Projects.tsx**

```tsx
// components/Projects.tsx
import Link from 'next/link'
import { projects, featuredProjects } from '@/data/projects'

export default function Projects() {
  return (
    <section id="projects" className="bg-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-8">
        <span className="font-mono text-[11px] text-accent tracking-widest">01 /</span>
        <h2 className="font-display font-black text-white text-[32px] tracking-tight">Selected Work</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {featuredProjects.map((project) => (
          <div key={project.slug} className="bg-card-dark border border-border-dark p-5">
            <p className="font-mono text-[9px] tracking-[2px] text-accent-orange uppercase mb-2">
              {project.tag}
            </p>
            <h3 className="font-display font-black text-white text-lg tracking-tight mb-2">
              {project.name}
            </h3>
            <p className="font-mono text-[11px] text-muted leading-6 mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[9px] text-accent-yellow border border-accent-yellow/20 px-1.5 py-0.5"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Ghost card */}
        <Link
          href="/projects"
          className="border border-dashed border-[#333] flex flex-col items-center justify-center min-h-[140px] hover:border-[#555] transition-colors"
        >
          <span className="font-mono text-[22px] text-[#333] mb-1">+{projects.length - featuredProjects.length} more</span>
          <span className="font-mono text-[10px] text-[#555] tracking-widest">VIEW ALL PROJECTS →</span>
        </Link>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/Projects.tsx
git commit -m "feat: add Projects section"
```

---

## Task 7: Skills section

**Files:**
- Create: `components/Skills.tsx`

- [ ] **Step 1: Add Skills smoke test**

```tsx
import Skills from '@/components/Skills'

describe('Skills', () => {
  it('renders section heading', () => {
    render(<Skills />)
    expect(screen.getByText('Skills & Stack')).toBeInTheDocument()
  })

  it('renders skill categories', () => {
    render(<Skills />)
    expect(screen.getByText('AI & LLMs')).toBeInTheDocument()
    expect(screen.getByText('Automation')).toBeInTheDocument()
    expect(screen.getByText('Web')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

- [ ] **Step 3: Create components/Skills.tsx**

```tsx
// components/Skills.tsx
import { skills, skillsByCategory, type Skill } from '@/data/skills'

const CATEGORIES: Skill['category'][] = ['AI & LLMs', 'Automation', 'Web']

export default function Skills() {
  return (
    <section id="skills" className="bg-cream border-t-4 border-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="font-mono text-[11px] text-accent tracking-widest">02 /</span>
        <h2 className="font-display font-black text-ink text-[32px] tracking-tight">Skills &amp; Stack</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CATEGORIES.map((cat) => (
          <div key={cat}>
            <p className="font-mono text-[10px] text-accent tracking-[3px] uppercase mb-3 pb-2 border-b border-[#e0ddd8]">
              {cat}
            </p>
            <div className="flex flex-col gap-0">
              {skillsByCategory(cat).map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center py-2 border-b border-[#f0ede8] last:border-0"
                >
                  <span className="font-mono text-xs text-ink w-36 shrink-0">{skill.name}</span>
                  <div className="flex-1 h-[3px] bg-[#e0ddd8] mx-3">
                    <div
                      className="h-full"
                      style={{
                        width: `${skill.fillPercent}%`,
                        background: 'linear-gradient(90deg, #ff3d00, #ff9900)',
                      }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-muted-light w-16 text-right shrink-0">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/Skills.tsx
git commit -m "feat: add Skills section"
```

---

## Task 8: About section

**Files:**
- Create: `components/About.tsx`

- [ ] **Step 1: Add About smoke test**

```tsx
import About from '@/components/About'

describe('About', () => {
  it('renders section heading', () => {
    render(<About />)
    expect(screen.getByText('About Me')).toBeInTheDocument()
  })

  it('renders highlight cards', () => {
    render(<About />)
    expect(screen.getByText('AI-First Mindset')).toBeInTheDocument()
    expect(screen.getByText('Automation Builder')).toBeInTheDocument()
    expect(screen.getByText('Ships Fast')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

- [ ] **Step 3: Create components/About.tsx**

```tsx
// components/About.tsx
const HIGHLIGHTS = [
  {
    icon: '🤖',
    title: 'AI-First Mindset',
    desc: 'Every solution starts with: can AI do this better? Usually the answer is yes.',
  },
  {
    icon: '⚙️',
    title: 'Automation Builder',
    desc: 'If a human does it more than twice, I build something that does it forever.',
  },
  {
    icon: '🚢',
    title: 'Ships Fast',
    desc: 'Pragmatic over perfect. Working software beats architectural purity every time.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="font-mono text-[11px] text-accent tracking-widest">03 /</span>
        <h2 className="font-display font-black text-white text-[32px] tracking-tight">About Me</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <p className="font-mono text-xs text-[#aaa] leading-8">
            I&apos;m <strong className="text-white">Matt Robles</strong> — an AI programmer obsessed with
            building systems that make computers do the work humans shouldn&apos;t have to.
          </p>
          <p className="font-mono text-xs text-[#aaa] leading-8">
            I specialize in{' '}
            <strong className="text-white">LLM pipelines, autonomous agents, and automation tooling</strong>.
            My focus is on production-grade systems — things that actually run reliably, not just
            demo-day showcases.
          </p>
          <p className="font-mono text-xs text-[#aaa] leading-8">
            I&apos;ve shipped projects across document intelligence, workflow automation, and
            conversational AI — always with an eye toward{' '}
            <strong className="text-white">practical impact over technical novelty</strong>.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {HIGHLIGHTS.map(({ icon, title, desc }) => (
            <div key={title} className="border border-border-dark p-4">
              <div className="text-xl mb-2">{icon}</div>
              <div className="font-mono text-xs font-bold text-accent-orange mb-1">{title}</div>
              <div className="font-mono text-[11px] text-muted leading-6">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/About.tsx
git commit -m "feat: add About section"
```

---

## Task 9: Blog section

**Files:**
- Create: `components/Blog.tsx`

- [ ] **Step 1: Add Blog smoke test**

```tsx
import Blog from '@/components/Blog'

describe('Blog', () => {
  it('renders section heading', () => {
    render(<Blog />)
    expect(screen.getByText('Writing')).toBeInTheDocument()
  })

  it('renders recent post titles', () => {
    render(<Blog />)
    expect(screen.getByText(/Production RAG/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

- [ ] **Step 3: Create components/Blog.tsx**

```tsx
// components/Blog.tsx
import Link from 'next/link'
import { recentPosts } from '@/data/posts'

export default function Blog() {
  return (
    <section id="blog" className="bg-cream border-t-4 border-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-8">
        <span className="font-mono text-[11px] text-accent tracking-widest">04 /</span>
        <h2 className="font-display font-black text-ink text-[32px] tracking-tight">Writing</h2>
      </div>

      <div className="divide-y divide-[#e0ddd8]">
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="grid grid-cols-[80px_1fr_auto] gap-5 py-5 items-start group no-underline"
          >
            <span className="font-mono text-[10px] text-muted-light tracking-wider pt-1">
              {new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}
            </span>
            <div>
              <h3 className="font-display font-black text-ink text-base tracking-tight mb-1 group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <p className="font-mono text-[11px] text-muted leading-6">{post.excerpt}</p>
            </div>
            <span className="font-mono text-[9px] tracking-[2px] text-accent uppercase bg-accent/10 px-2 py-1 whitespace-nowrap">
              {post.tag}
            </span>
          </Link>
        ))}
      </div>

      {/* Note: no /blog listing page — link removed. Individual posts link via the list above. */}
    </section>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/Blog.tsx
git commit -m "feat: add Blog/Writing section"
```

---

## Task 10: Contact section

**Files:**
- Create: `components/Contact.tsx`

- [ ] **Step 1: Add Contact smoke test**

```tsx
import Contact from '@/components/Contact'

describe('Contact', () => {
  it('renders the headline', () => {
    render(<Contact />)
    expect(screen.getByText(/Let's build/i)).toBeInTheDocument()
  })

  it('renders form fields', () => {
    render(<Contact />)
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Your email')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

- [ ] **Step 3: Create components/Contact.tsx**

> **Formspree setup:** Replace `YOUR_FORMSPREE_ID` in the form action with your actual Formspree endpoint ID from https://formspree.io. The free tier supports 50 submissions/month.

```tsx
// components/Contact.tsx
'use client'

import { useState } from 'react'
import { validateContact, type ContactFields, type ContactErrors } from '@/lib/validateContact'

const FORMSPREE_ID = 'YOUR_FORMSPREE_ID' // Replace with your Formspree form ID

export default function Contact() {
  const [fields, setFields] = useState<ContactFields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateContact(fields)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="font-mono text-[11px] text-accent tracking-widest">05 /</span>
        <h2 className="font-display font-black text-white text-[32px] tracking-tight">Contact</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: headline + links */}
        <div>
          <h3 className="font-display font-black text-white leading-none mb-4" style={{ fontSize: 'clamp(32px, 5vw, 42px)', letterSpacing: '-0.05em' }}>
            Let&apos;s build<br />something<span className="text-accent">.</span>
          </h3>
          <p className="font-mono text-xs text-muted leading-8 mb-6">
            Open to full-time roles, contracts, and interesting problems.
            If you&apos;re working on something with AI at the core — let&apos;s talk.
          </p>
          <div className="flex flex-col gap-3">
            {[
              { label: 'github.com/mattrobles', href: 'https://github.com/mattrobles' },
              { label: 'linkedin.com/in/mattrobles', href: 'https://linkedin.com/in/mattrobles' },
              { label: 'matt@robles.dev', href: 'mailto:matt@robles.dev' },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="font-mono text-xs text-[#aaa] flex items-center gap-2 hover:text-white transition-colors">
                <span className="text-accent-orange">→</span> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div>
          {status === 'success' ? (
            <p className="font-mono text-sm text-white leading-8">
              Message sent — I&apos;ll be in touch shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
              {(['name', 'email'] as const).map((field) => (
                <div key={field}>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    placeholder={field === 'name' ? 'Your name' : 'Your email'}
                    value={fields[field]}
                    onChange={handleChange}
                    className={`w-full bg-card-dark font-mono text-xs text-white px-4 py-3 outline-none border ${
                      errors[field] ? 'border-accent' : 'border-border-dark'
                    } focus:border-[#555]`}
                  />
                  {errors[field] && (
                    <p className="font-mono text-[10px] text-accent mt-1">{errors[field]}</p>
                  )}
                </div>
              ))}
              <textarea
                name="message"
                placeholder="What are you building?"
                rows={4}
                value={fields.message}
                onChange={handleChange}
                className="w-full bg-card-dark font-mono text-xs text-white px-4 py-3 outline-none border border-border-dark focus:border-[#555] resize-none"
              />
              {status === 'error' && (
                <p className="font-mono text-[10px] text-accent">Something went wrong — try emailing directly.</p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full font-mono text-xs text-white tracking-widest py-3 disabled:opacity-50"
                style={{ background: 'linear-gradient(90deg, #ff3d00, #ff9900)' }}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test -- --testPathPattern=components
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/Contact.tsx
git commit -m "feat: add Contact section with Formspree integration"
```

---

## Task 11: Footer component

**Files:**
- Create: `components/Footer.tsx`

- [ ] **Step 1: Add Footer smoke test to `__tests__/components.test.tsx`**

```tsx
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders logo and copyright', () => {
    render(<Footer />)
    expect(screen.getAllByText('MR_')[0]).toBeInTheDocument()
    expect(screen.getByText(/2026 Matt Robles/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify failure**

```bash
npm test -- --testPathPattern=components
```

Expected: FAIL — `Cannot find module '@/components/Footer'`

- [ ] **Step 3: Create components/Footer.tsx**

```tsx
// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-ink-dark px-8 py-5 flex items-center justify-between">
      <span className="font-mono font-bold tracking-widest text-[#333] text-sm">MR_</span>
      <span className="font-mono text-[10px] tracking-widest text-[#333] uppercase">
        © 2026 Matt Robles — Built with Next.js
      </span>
    </footer>
  )
}
```

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add components/Footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 12: Home page assembly

**Files:**
- Rewrite: `app/page.tsx`

- [ ] **Step 1: Rewrite app/page.tsx**

```tsx
// app/page.tsx
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import About from '@/components/About'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Add smooth scroll to globals.css**

Add at the end of `app/globals.css`:

```css
html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 3: Verify the page renders**

```bash
npm run dev
```

Open `http://localhost:3000`. All sections should render in order. Check:
- Cream background on light sections
- Near-black background on dark sections
- Nav is sticky
- Hamburger appears on mobile viewport

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx app/globals.css
git commit -m "feat: assemble home page with all sections"
```

---

## Task 13: Projects page

**Files:**
- Create: `app/projects/page.tsx`

- [ ] **Step 1: Create app/projects/page.tsx**

```tsx
// app/projects/page.tsx
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { projects } from '@/data/projects'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects — Matt Robles',
}

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="bg-cream min-h-screen">
        {/* Accent stripe */}
        <div className="h-1" style={{ background: 'linear-gradient(90deg, #ff3d00, #ff9900, #ffe600)' }} />
        <div className="px-8 py-16 max-w-5xl mx-auto">
          <Link href="/" className="font-mono text-[11px] text-accent tracking-widest uppercase mb-6 inline-block hover:underline">
            ← Back to Home
          </Link>
          <div className="flex items-baseline gap-4 mb-10">
            <span className="font-mono text-[11px] text-accent tracking-widest">00 /</span>
            <h1 className="font-display font-black text-ink text-[64px] tracking-tight leading-none">All Projects</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {projects.map((project) => (
              <div key={project.slug} className="bg-ink border border-border-dark p-5">
                <p className="font-mono text-[9px] tracking-[2px] text-accent-orange uppercase mb-2">{project.tag}</p>
                <h2 className="font-display font-black text-white text-lg tracking-tight mb-2">{project.name}</h2>
                <p className="font-mono text-[11px] text-muted leading-6 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-[9px] text-accent-yellow border border-accent-yellow/20 px-1.5 py-0.5">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-accent hover:underline">
                      GitHub →
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-accent-orange hover:underline">
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Verify the page renders**

Navigate to `http://localhost:3000/projects`. All projects should render. Check that links appear for projects with `repoUrl`/`liveUrl`.

- [ ] **Step 3: Commit**

```bash
git add app/projects/
git commit -m "feat: add /projects listing page"
```

---

## Task 14: MDX setup + Blog post page

**Files:**
- Modify: `next.config.ts`
- Create: `content/posts/production-rag-no-hallucinations.mdx`
- Create: `app/blog/[slug]/page.tsx`

- [ ] **Step 1: Install MDX dependencies**

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
```

Expected: packages installed with no errors.

- [ ] **Step 2: Update next.config.ts**

```ts
// next.config.ts
import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const withMDX = createMDX({
  // No remark/rehype plugins needed for now
})

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

export default withMDX(nextConfig)
```

- [ ] **Step 3: Create mdx-components.tsx in the project root**

> **Required by Next.js + @next/mdx:** Without this file the MDX pipeline will not work.

```tsx
// mdx-components.tsx  (project root, same level as app/)
import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components }
}
```

- [ ] **Step 5: Create content/posts directory and sample post**

```bash
mkdir -p content/posts
```

Create `content/posts/production-rag-no-hallucinations.mdx`:

```mdx
---
title: "Building Production RAG That Doesn't Hallucinate"
date: "2025-03-10"
tag: "LLMs"
---

# Building Production RAG That Doesn't Hallucinate

Hybrid search, reranking strategies, and why your chunk size is probably wrong.

## The Problem

Most RAG tutorials show you how to get *something* working. They don't show you why it fails in production, or how to fix it when it does.

After shipping multiple RAG systems, here's what I've learned.

## Chunk Size Matters More Than You Think

The default chunk sizes in most tutorials (512–1024 tokens) are not optimal for most use cases. The right chunk size depends on:

- The granularity of your queries
- The density of information in your documents
- Whether you're using hybrid or dense-only search

## Hybrid Search Is Non-Negotiable

Pure dense vector search misses exact keyword matches. Pure BM25 misses semantic similarity. Combine them.

```python
from rank_bm25 import BM25Okapi
# ... hybrid search implementation
```

## Reranking Changes Everything

After retrieval, rerank with a cross-encoder model. The improvement in relevance is significant and the latency cost is acceptable for most use cases.

That's the short version. Ship better RAG.
```

- [ ] **Step 6: Create app/blog/[slug]/page.tsx**

> **MDX static import map:** Do NOT use `await import('@/content/posts/${slug}.mdx')` with a runtime string — Next.js cannot statically analyze this and the bundler will fail to include the MDX files. Instead, maintain a static map of imports keyed by slug. When you add a new post, add it to both `data/posts.ts` and this map.

```tsx
// app/blog/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { posts } from '@/data/posts'
import type { Metadata } from 'next'
import type { ComponentType } from 'react'

// Static import map — add new posts here when you create them
const contentMap: Record<string, () => Promise<{ default: ComponentType }>> = {
  'production-rag-no-hallucinations': () =>
    import('@/content/posts/production-rag-no-hallucinations.mdx'),
  'agents-are-hard': () => import('@/content/posts/agents-are-hard.mdx'),
  'automating-dev-workflow': () => import('@/content/posts/automating-dev-workflow.mdx'),
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post) return {}
  return { title: `${post.title} — Matt Robles` }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)
  if (!post || !(slug in contentMap)) notFound()

  const { default: PostContent } = await contentMap[slug]()

  return (
    <>
      <Nav />
      <main className="bg-cream min-h-screen">
        <div className="h-1" style={{ background: 'linear-gradient(90deg, #ff3d00, #ff9900, #ffe600)' }} />
        <article className="px-8 py-16 max-w-[680px] mx-auto">
          <Link href="/#blog" className="font-mono text-[11px] text-accent tracking-widest uppercase mb-8 inline-block hover:underline">
            ← Writing
          </Link>
          <h1 className="font-display font-black text-ink leading-tight mb-4" style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.03em' }}>
            {post!.title}
          </h1>
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-[10px] text-muted-light tracking-widest">
              {new Date(post!.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}
            </span>
            <span className="font-mono text-[9px] text-accent bg-accent/10 px-2 py-0.5 tracking-widest uppercase">
              {post!.tag}
            </span>
          </div>
          <div className="prose-custom">
            <PostContent />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 7: Add prose styles to globals.css**

Add to the end of `app/globals.css`:

```css
/* MDX prose styles */
.prose-custom p {
  font-family: Georgia, serif;
  font-size: 1rem;
  line-height: 1.9;
  color: #333;
  margin-bottom: 1.25rem;
}

.prose-custom h1,
.prose-custom h2,
.prose-custom h3 {
  font-family: Georgia, serif;
  font-weight: 900;
  color: #0a0a0f;
  letter-spacing: -0.03em;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.prose-custom h2 { font-size: 1.5rem; }
.prose-custom h3 { font-size: 1.2rem; }

.prose-custom code {
  font-family: var(--font-geist-mono), monospace;
  font-size: 0.85em;
  background: #f0ede8;
  padding: 0.1em 0.3em;
}

.prose-custom pre {
  background: #0a0a0f;
  padding: 1.25rem;
  overflow-x: auto;
  margin-bottom: 1.5rem;
}

.prose-custom pre code {
  background: none;
  color: #e0e0e0;
  font-size: 0.8rem;
}
```

- [ ] **Step 8: Verify the blog post page renders**

Navigate to `http://localhost:3000/blog/production-rag-no-hallucinations`. Post content should render with styled typography.

- [ ] **Step 9: Run all tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 10: Commit**

```bash
git add next.config.ts mdx-components.tsx content/ app/blog/ app/globals.css
git commit -m "feat: add MDX blog post page and sample post"
```

---

## Task 15: Resume placeholder + .gitignore + final build check

**Files:**
- Note: `public/resume.pdf`
- Modify: `.gitignore`

- [ ] **Step 1: Add placeholder resume**

```bash
# Create an empty placeholder so the download link doesn't 404
# User MUST replace this with their actual resume PDF
touch public/resume.pdf
```

Add a comment in `components/Nav.tsx` above the resume link:
```tsx
{/* TODO: Replace public/resume.pdf with your actual resume */}
```

- [ ] **Step 2: Update .gitignore**

Add to `.gitignore`:
```
# Brainstorm session files
.superpowers/
```

- [ ] **Step 3: Run full build**

```bash
npm run build
```

Expected: build completes with no errors. Check the output for any type errors or missing modules.

- [ ] **Step 4: Run all tests one final time**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Final commit**

```bash
git add public/resume.pdf .gitignore
git commit -m "feat: add resume placeholder, update .gitignore"
```

---

## Post-Implementation Checklist

After all tasks are done, verify manually:

- [ ] Home page renders all 6 sections in correct order with alternating dark/light backgrounds
- [ ] Nav is sticky; active section link turns red on scroll
- [ ] Mobile hamburger opens full-screen overlay; links close it
- [ ] "Resume ↓" button triggers file download
- [ ] Projects ghost card links to `/projects`
- [ ] `/projects` shows all projects with repo/live links
- [ ] Blog section links to individual post pages
- [ ] Contact form validates name + email client-side; error fields turn red
- [ ] `npm run build` passes with no errors
- [ ] `npm test` passes with all tests green

---

## Content Replacement Guide (for Matt)

Replace placeholder content in these files before going live:

| File | What to update |
|---|---|
| `data/projects.ts` | Real project names, descriptions, URLs |
| `data/skills.ts` | Adjust skill names, levels, and `fillPercent` values |
| `data/posts.ts` | Real post titles, dates, excerpts |
| `content/posts/` | Real MDX blog post files |
| `components/Hero.tsx` | Stats (12+, 3yr), tagline copy |
| `components/About.tsx` | Bio paragraphs, social links |
| `components/Contact.tsx` | `FORMSPREE_ID` constant, social links |
| `public/resume.pdf` | Actual resume file |
| `app/layout.tsx` | `metadata.description` |
