import type { BlogPost } from '@/types'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

interface ModuleConfig {
  module: 'posts' | 'interview' | 'guide'
  label: string
  defaultTags: string[]
  fallback: BlogPost
}

interface ParsedDoc {
  slug: string
  metaOrder: number
  date: string
  dateMs: number
  title: string
  description: string
  tags: string[]
  readingTime: string
}

type MetaEntry = string | { type?: string, name?: string }

const MODULE_CONFIGS: ModuleConfig[] = [
  {
    module: 'posts',
    label: '专栏文章',
    defaultTags: ['专栏', '工程实践'],
    fallback: {
      title: '个人工具链清单（Uses 2026）',
      description: '2026 年日常开发与 AI Coding 真实在用的主力工具清单。',
      date: '2026-12-02',
      href: '/blog/posts/uses-2026',
      tags: ['工具链', 'Claude Code', '效率工作流'],
      readingTime: '专栏文章',
    },
  },
  {
    module: 'interview',
    label: '面试与实战',
    defaultTags: ['面试沉淀', '实战'],
    fallback: {
      title: 'AI 流式对话、消息流重构与 Markdown 防闪烁',
      description: '基于 LangGraph / 智能体实战，拆解按轮次/步骤聚合建模、流式 Markdown 渲染抖动与滚动锚定解法。',
      date: '2026-12-01',
      href: '/blog/interview/ai-streaming',
      tags: ['SSE', 'AI Agent', 'Markdown'],
      readingTime: '面试与实战',
    },
  },
  {
    module: 'guide',
    label: '工程指南',
    defaultTags: ['工程指南', '选型'],
    fallback: {
      title: '常用库',
      description: '常用前端生态库选型清单，涵盖 TypeScript 工具链、React / Vue 全家桶、XSS 安全与 Vite 工程化插件。',
      date: '2026-05-12',
      href: '/blog/guide/libraries',
      tags: ['工程选型', 'React / Vue', 'Vite'],
      readingTime: '工程指南',
    },
  },
]

function resolveBlogDocsRoot(): string | null {
  const candidates = [
    path.resolve(process.cwd(), '../blog/docs'),
    path.resolve(process.cwd(), 'apps/blog/docs'),
  ]
  for (const dir of candidates) {
    if (existsSync(dir)) return dir
  }
  return null
}

function unquote(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('\'') && trimmed.endsWith('\''))
    || (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function stripMarkdownInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim()
}

function parseFrontmatter(raw: string): {
  data: Record<string, string | string[]>
  body: string
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) {
    return { data: {}, body: raw }
  }

  const yamlBlock = match[1]
  const body = raw.slice(match[0].length)
  const data: Record<string, string | string[]> = {}
  const lines = yamlBlock.split(/\r?\n/)

  let activeListKey: string | null = null
  for (const line of lines) {
    const listItem = line.match(/^\s+-\s+(\S.*)$/)
    if (listItem && activeListKey) {
      const existing = data[activeListKey]
      const itemValue = unquote(listItem[1])
      if (Array.isArray(existing)) {
        existing.push(itemValue)
      } else {
        data[activeListKey] = [itemValue]
      }
      continue
    }

    const kv = line.match(/^(\w+):(.*)$/)
    if (!kv) {
      activeListKey = null
      continue
    }

    const [, key, rawValue] = kv
    const value = rawValue.trim()
    if (!value) {
      data[key] = []
      activeListKey = key
      continue
    }

    activeListKey = null
    if (value.startsWith('[') && value.endsWith(']')) {
      const items = value
        .slice(1, -1)
        .split(',')
        .map(item => unquote(item))
        .filter(Boolean)
      data[key] = items
    } else {
      data[key] = unquote(value)
    }
  }

  return { data, body }
}

function extractTitle(body: string, fallbackSlug: string): string {
  const headingMatch = body.match(/^#\s+(\S.*)$/m)
  if (headingMatch) {
    return stripMarkdownInline(headingMatch[1])
  }
  return fallbackSlug.split('/').pop() ?? fallbackSlug
}

function extractDescription(body: string): string {
  const lines = body.split(/\r?\n/)
  let inCodeFence = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence
      continue
    }
    if (
      inCodeFence
      || !trimmed
      || trimmed.startsWith('#')
      || trimmed.startsWith('import ')
      || trimmed.startsWith('export ')
      || trimmed.startsWith('<')
      || trimmed.startsWith('>')
      || trimmed.startsWith('---')
      || trimmed.startsWith('|')
      || /^[-*+]\s/.test(trimmed)
      || /^\d+\.\s/.test(trimmed)
    ) {
      continue
    }

    const plain = stripMarkdownInline(trimmed)
    if (plain.length > 110) {
      return `${plain.slice(0, 107)}...`
    }
    return plain
  }

  return ''
}

function collectMetaOrder(dir: string, prefix = '', orderMap = new Map<string, number>()): Map<string, number> {
  const metaPath = path.join(dir, '_meta.json')
  if (!existsSync(metaPath)) return orderMap

  try {
    const entries = JSON.parse(readFileSync(metaPath, 'utf8')) as MetaEntry[]
    for (const entry of entries) {
      if (typeof entry === 'string') {
        const slug = prefix ? `${prefix}/${entry}` : entry
        if (!orderMap.has(slug)) {
          orderMap.set(slug, orderMap.size)
        }
      } else if (entry && typeof entry === 'object' && entry.name) {
        if (entry.type === 'dir') {
          const nextPrefix = prefix ? `${prefix}/${entry.name}` : entry.name
          collectMetaOrder(path.join(dir, entry.name), nextPrefix, orderMap)
        } else if (entry.type === 'file') {
          const slug = prefix ? `${prefix}/${entry.name}` : entry.name
          if (!orderMap.has(slug)) {
            orderMap.set(slug, orderMap.size)
          }
        }
      }
    }
  } catch {
    // Ignore malformed _meta.json and fall back to date / filename order
  }

  return orderMap
}

function collectMarkdownFiles(dir: string, prefix = ''): { slug: string, filePath: string }[] {
  if (!existsSync(dir)) return []

  const results: { slug: string, filePath: string }[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue

    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      const nextPrefix = prefix ? `${prefix}/${entry.name}` : entry.name
      results.push(...collectMarkdownFiles(fullPath, nextPrefix))
      continue
    }

    if (!/\.(?:mdx|md)$/i.test(entry.name)) continue
    const baseName = entry.name.replace(/\.(?:mdx|md)$/i, '')
    if (baseName === 'index') continue

    const slug = prefix ? `${prefix}/${baseName}` : baseName
    results.push({ slug, filePath: fullPath })
  }

  return results
}

function getLatestPostForModule(docsRoot: string, config: ModuleConfig): BlogPost {
  const moduleDir = path.join(docsRoot, config.module)
  const files = collectMarkdownFiles(moduleDir)
  if (files.length === 0) return config.fallback

  const metaOrderMap = collectMetaOrder(moduleDir)

  const parsed: ParsedDoc[] = files.map(({ slug, filePath }) => {
    const raw = readFileSync(filePath, 'utf8')
    const { data, body } = parseFrontmatter(raw)

    const rawDate = typeof data.date === 'string' ? data.date.trim() : ''
    const parsedTime = rawDate ? Date.parse(rawDate) : Number.NaN
    const dateMs = Number.isNaN(parsedTime) ? -1 : parsedTime
    const date = dateMs >= 0 ? rawDate : ''

    const title = typeof data.title === 'string' && data.title.trim()
      ? data.title.trim()
      : extractTitle(body, slug)

    const description = typeof data.description === 'string' && data.description.trim()
      ? data.description.trim()
      : extractDescription(body)

    const tags = Array.isArray(data.tags) && data.tags.length > 0
      ? data.tags.slice(0, 3)
      : config.defaultTags

    const readingTime = typeof data.readingTime === 'string' && data.readingTime.trim()
      ? data.readingTime.trim()
      : config.label

    const metaOrder = metaOrderMap.get(slug) ?? Number.MAX_SAFE_INTEGER

    return {
      slug,
      metaOrder,
      date,
      dateMs,
      title,
      description,
      tags,
      readingTime,
    }
  })

  parsed.sort((a, b) => {
    if (a.dateMs !== b.dateMs) {
      return b.dateMs - a.dateMs
    }
    if (a.metaOrder !== b.metaOrder) {
      return a.metaOrder - b.metaOrder
    }
    return b.slug.localeCompare(a.slug)
  })

  const latest = parsed[0]
  if (!latest) return config.fallback

  return {
    title: latest.title,
    description: latest.description,
    date: latest.date,
    href: `/blog/${config.module}/${latest.slug}`,
    tags: latest.tags,
    readingTime: latest.readingTime,
  }
}

export function getLatestBlogModulePosts(): BlogPost[] {
  const docsRoot = resolveBlogDocsRoot()
  if (!docsRoot) {
    return MODULE_CONFIGS.map(config => config.fallback)
  }

  return MODULE_CONFIGS.map(config => getLatestPostForModule(docsRoot, config))
}
