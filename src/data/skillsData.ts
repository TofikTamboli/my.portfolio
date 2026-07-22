import type { IconType } from 'react-icons'
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiDocker,
  SiGit,
  SiGithub,
  SiLinux,
  SiVercel,
  SiPython,
  SiLangchain,
  SiHuggingface,
  SiOllama,
  SiPostman,
  SiFigma,
  SiNpm,
  SiPnpm,
} from 'react-icons/si'
import { FaCss3Alt, FaAws } from 'react-icons/fa6'
import {
  TbBrandOpenai,
  TbApi,
  TbBrain,
  TbDatabaseSearch,
  TbLayersDifference,
  TbGitFork,
  TbSparkles,
  TbDatabase,
} from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

export interface SkillItem {
  name: string
  Icon: IconType
  color: string
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud & DevOps' | 'AI & Agentic' | 'Tools'
  featured?: boolean
}

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Database',
  'Cloud & DevOps',
  'AI & Agentic',
  'Tools',
] as const

export const SKILLS_DATA: SkillItem[] = [
  // Frontend
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26', category: 'Frontend' },
  { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6', category: 'Frontend' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', category: 'Frontend' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', category: 'Frontend', featured: true },
  { name: 'React', Icon: SiReact, color: '#61DAFB', category: 'Frontend', featured: true },
  { name: 'Next.js', Icon: SiNextdotjs, color: '#E8C76A', category: 'Frontend', featured: true },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8', category: 'Frontend' },
  { name: 'Framer Motion', Icon: SiFramer, color: '#F4E29C', category: 'Frontend' },

  // Backend
  { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E', category: 'Backend', featured: true },
  { name: 'Express.js', Icon: SiExpress, color: '#E8C76A', category: 'Backend' },
  { name: 'REST API', Icon: TbApi, color: '#38BDF8', category: 'Backend' },
  { name: 'GraphQL', Icon: SiGraphql, color: '#E10098', category: 'Backend' },

  // Database
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248', category: 'Database' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1', category: 'Database', featured: true },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1', category: 'Database' },
  { name: 'Redis', Icon: SiRedis, color: '#FF4438', category: 'Database' },

  // Cloud & DevOps
  { name: 'AWS', Icon: FaAws, color: '#FF9900', category: 'Cloud & DevOps' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED', category: 'Cloud & DevOps', featured: true },
  { name: 'Git', Icon: SiGit, color: '#F05032', category: 'Cloud & DevOps' },
  { name: 'GitHub', Icon: SiGithub, color: '#E8C76A', category: 'Cloud & DevOps' },
  { name: 'Linux', Icon: SiLinux, color: '#FCC624', category: 'Cloud & DevOps' },
  { name: 'Vercel', Icon: SiVercel, color: '#F4E29C', category: 'Cloud & DevOps' },

  // AI & Agentic Application Development
  { name: 'Python', Icon: SiPython, color: '#3776AB', category: 'AI & Agentic', featured: true },
  { name: 'LangChain', Icon: SiLangchain, color: '#E8C76A', category: 'AI & Agentic', featured: true },
  { name: 'LangGraph', Icon: TbGitFork, color: '#F4E29C', category: 'AI & Agentic', featured: true },
  { name: 'OpenAI API', Icon: TbBrandOpenai, color: '#10A37F', category: 'AI & Agentic', featured: true },
  { name: 'LLMs', Icon: TbBrain, color: '#F4E29C', category: 'AI & Agentic', featured: true },
  { name: 'RAG Architecture', Icon: TbDatabaseSearch, color: '#38BDF8', category: 'AI & Agentic', featured: true },
  { name: 'Vector Database', Icon: TbLayersDifference, color: '#E8C76A', category: 'AI & Agentic', featured: true },
  { name: 'Pinecone', Icon: TbSparkles, color: '#E8C76A', category: 'AI & Agentic' },
  { name: 'ChromaDB', Icon: TbDatabase, color: '#3B82F6', category: 'AI & Agentic' },
  { name: 'Hugging Face', Icon: SiHuggingface, color: '#FFD21E', category: 'AI & Agentic' },
  { name: 'Ollama', Icon: SiOllama, color: '#F4E29C', category: 'AI & Agentic' },

  // Tools
  { name: 'VS Code', Icon: VscVscode, color: '#007ACC', category: 'Tools' },
  { name: 'Postman', Icon: SiPostman, color: '#FF6C37', category: 'Tools' },
  { name: 'Figma', Icon: SiFigma, color: '#F24E1E', category: 'Tools' },
  { name: 'npm', Icon: SiNpm, color: '#CB3837', category: 'Tools' },
  { name: 'pnpm', Icon: SiPnpm, color: '#F69220', category: 'Tools' },
]
