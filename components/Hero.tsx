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
