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
        {/* TODO: Replace public/resume.pdf with your actual resume */}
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
