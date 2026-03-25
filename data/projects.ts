// data/projects.ts
export interface Project {
  slug: string
  tag: string
  name: string
  description: string
  tech: string[]
  repoUrl?: string
  liveUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'autodoc-ai',
    tag: 'LLM Agent',
    name: 'AutoDoc AI',
    description:
      'Autonomous agent that reads codebases and generates structured documentation with zero human input.',
    tech: ['GPT-4o', 'LangChain', 'Python'],
    repoUrl: 'https://github.com/mattrobles/autodoc-ai',
    featured: true,
  },
  {
    slug: 'pipeline-forge',
    tag: 'Automation',
    name: 'Pipeline Forge',
    description:
      'No-code AI pipeline builder. Connect LLMs, tools, and data sources with a visual drag-and-drop interface.',
    tech: ['OpenAI', 'Next.js', 'TypeScript'],
    repoUrl: 'https://github.com/mattrobles/pipeline-forge',
    liveUrl: 'https://pipelineforge.dev',
    featured: true,
  },
  {
    slug: 'knowledgekit',
    tag: 'RAG System',
    name: 'KnowledgeKit',
    description:
      'Production-grade RAG system with hybrid search, reranking, and citation tracking for enterprise teams.',
    tech: ['Anthropic', 'Pinecone', 'FastAPI'],
    repoUrl: 'https://github.com/mattrobles/knowledgekit',
    featured: true,
  },
  {
    slug: 'workflow-bot',
    tag: 'Automation',
    name: 'WorkflowBot',
    description:
      'Slack bot that listens for triggers and executes multi-step automation workflows using natural language instructions.',
    tech: ['Claude', 'Slack API', 'Node.js'],
    repoUrl: 'https://github.com/mattrobles/workflow-bot',
    featured: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
