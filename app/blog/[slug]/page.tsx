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
