import type { TechKey } from '../lib/techIcons'

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  features: string[]
  stack: TechKey[]
  githubUrl: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    id: 'campus-gpt',
    title: 'CampusGPT',
    subtitle: 'AI Learning & Research Assistant',
    description:
      'Autonomous RAG knowledge assistant built with Next.js, Vector Search, and OpenAI API to answer complex academic queries instantly.',
    features: [
      'Multi-document vector embedding pipeline with Pinecone',
      'Context-aware citation engine & real-time streaming',
      'Sub-second query resolution with Redis caching',
    ],
    stack: ['nextjs', 'typescript', 'python', 'openai', 'postgresql', 'redis'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'agentic-flow',
    title: 'AgenticFlow',
    subtitle: 'Multi-Agent Autonomous Orchestrator',
    description:
      'Engineered a stateful multi-agent system using LangChain, Python, and React for automated code analysis, execution, and reporting.',
    features: [
      'LangGraph multi-agent decision graph execution',
      'Sandboxed Python execution environment with Docker',
      'Real-time WebSocket streaming telemetry UI',
    ],
    stack: ['react', 'python', 'docker', 'node', 'mongodb'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'neuro-pulse',
    title: 'NeuroPulse',
    subtitle: 'Real-time AI Analytics Platform',
    description:
      'Full-stack enterprise telemetry platform delivering predictive insights, query latency monitoring, and automated anomaly detection.',
    features: [
      'High-throughput GraphQL API handling 10k req/min',
      'Custom LLM evaluation and performance dashboard',
      'Automated CI/CD deployment with Vercel & Docker',
    ],
    stack: ['typescript', 'graphql', 'express', 'postgresql', 'vercel'],
    githubUrl: '#',
    liveUrl: '#',
  },
]
