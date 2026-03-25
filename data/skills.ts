// data/skills.ts
export interface Skill {
  name: string
  category: 'AI & LLMs' | 'Automation' | 'Web'
  level: 'Expert' | 'Advanced' | 'Mid'
  fillPercent: number
}

export const skills: Skill[] = [
  // AI & LLMs
  { name: 'OpenAI API', category: 'AI & LLMs', level: 'Expert', fillPercent: 95 },
  { name: 'Anthropic Claude', category: 'AI & LLMs', level: 'Expert', fillPercent: 92 },
  { name: 'LangChain', category: 'AI & LLMs', level: 'Advanced', fillPercent: 85 },
  { name: 'RAG / Embeddings', category: 'AI & LLMs', level: 'Advanced', fillPercent: 80 },
  // Automation
  { name: 'Python', category: 'Automation', level: 'Expert', fillPercent: 95 },
  { name: 'n8n / Make', category: 'Automation', level: 'Advanced', fillPercent: 80 },
  { name: 'FastAPI', category: 'Automation', level: 'Advanced', fillPercent: 78 },
  { name: 'Docker', category: 'Automation', level: 'Mid', fillPercent: 68 },
  // Web
  { name: 'Next.js', category: 'Web', level: 'Advanced', fillPercent: 82 },
  { name: 'TypeScript', category: 'Web', level: 'Advanced', fillPercent: 78 },
  { name: 'Tailwind CSS', category: 'Web', level: 'Advanced', fillPercent: 85 },
  { name: 'PostgreSQL', category: 'Web', level: 'Mid', fillPercent: 68 },
]

export const skillsByCategory = (category: Skill['category']) =>
  skills.filter((s) => s.category === category)
