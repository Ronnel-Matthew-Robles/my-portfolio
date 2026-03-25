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
