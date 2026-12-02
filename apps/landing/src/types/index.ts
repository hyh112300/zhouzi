export type SkillCategory = 'frontend' | 'cross-platform' | 'ai-engineering' | 'tools'

export interface Skill {
  name: string
  category: SkillCategory
  summary: string
  projectIds: string[]
}

export interface ExperienceMetric {
  label: string
  value: string
}

export interface Experience {
  id: string
  stage: string
  company: string
  department: string
  role: string
  period: string
  description: string
  metrics: ExperienceMetric[]
  highlights: string[]
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectArchitecture {
  flowLabel: string
  nodes: { label: string, sub: string }[]
}

export interface ProjectDeepDive {
  problem: string
  solution: string
  pitfalls: string[]
  blogHref?: string
  blogLabel?: string
}

export interface Project {
  id: string
  title: string
  role: string
  period: string
  description: string
  tags: string[]
  featured?: boolean
  metrics?: ProjectMetric[]
  architecture?: ProjectArchitecture
  deepDive?: ProjectDeepDive
  href?: string
  github?: string
}

export interface BlogPost {
  title: string
  description: string
  date: string
  href: string
  tags?: string[]
  readingTime?: string
}

export interface NavItem {
  id?: string
  label: string
  href: string
}

export interface SectionChapter {
  id: string
  index: string
  code: string
  label: string
}
