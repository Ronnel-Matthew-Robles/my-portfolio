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

import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders logo and copyright', () => {
    render(<Footer />)
    expect(screen.getAllByText('MR_')[0]).toBeInTheDocument()
    expect(screen.getByText(/2026 Matt Robles/i)).toBeInTheDocument()
  })
})
