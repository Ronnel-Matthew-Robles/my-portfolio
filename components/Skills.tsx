// components/Skills.tsx
import { skillsByCategory, type Skill } from '@/data/skills'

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
