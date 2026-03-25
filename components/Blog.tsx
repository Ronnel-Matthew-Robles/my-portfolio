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
