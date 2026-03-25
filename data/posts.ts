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
