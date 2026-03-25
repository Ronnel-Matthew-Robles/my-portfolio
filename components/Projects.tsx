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
