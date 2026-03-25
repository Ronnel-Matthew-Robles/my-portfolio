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
