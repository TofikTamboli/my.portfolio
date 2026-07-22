import type { IconType } from 'react-icons'
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiDocker,
  SiGit,
  SiGithub,
  SiPython,
  SiFramer,
  SiGreensock,
  SiVite,
  SiRedis,
  SiGraphql,
  SiPrisma,
} from 'react-icons/si'
import { TbBrandOpenai } from 'react-icons/tb'

export interface TechDef {
  label: string
  Icon: IconType
  color: string
}

// Official brand colors, used at low opacity so they stay premium/monochrome-leaning
export const TECH_MAP: Record<string, TechDef> = {
  react: { label: 'React', Icon: SiReact, color: '#61DAFB' },
  typescript: { label: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  javascript: { label: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  nextjs: { label: 'Next.js', Icon: SiNextdotjs, color: '#FFFFFF' },
  tailwind: { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
  node: { label: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
  express: { label: 'Express.js', Icon: SiExpress, color: '#FFFFFF' },
  mongodb: { label: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  postgresql: { label: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
  firebase: { label: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
  supabase: { label: 'Supabase', Icon: SiSupabase, color: '#3ECF8E' },
  openai: { label: 'OpenAI', Icon: TbBrandOpenai, color: '#FFFFFF' },
  vercel: { label: 'Vercel', Icon: SiVercel, color: '#FFFFFF' },
  docker: { label: 'Docker', Icon: SiDocker, color: '#2496ED' },
  git: { label: 'Git', Icon: SiGit, color: '#F05032' },
  github: { label: 'GitHub', Icon: SiGithub, color: '#FFFFFF' },
  python: { label: 'Python', Icon: SiPython, color: '#3776AB' },
  framer: { label: 'Framer Motion', Icon: SiFramer, color: '#FFFFFF' },
  gsap: { label: 'GSAP', Icon: SiGreensock, color: '#88CE02' },
  vite: { label: 'Vite', Icon: SiVite, color: '#646CFF' },
  redis: { label: 'Redis', Icon: SiRedis, color: '#FF4438' },
  graphql: { label: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
  prisma: { label: 'Prisma', Icon: SiPrisma, color: '#FFFFFF' },
}

export type TechKey = keyof typeof TECH_MAP
