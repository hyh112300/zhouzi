'use client'

import type { BlogPost } from '@/types'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

const RECENT_POSTS: BlogPost[] = [
  {
    title: 'AI 流式对话、消息流重构与 Markdown 防闪烁',
    description:
      '基于 LangGraph / 智能体实战，拆解按轮次/步骤聚合建模、流式 Markdown 渲染抖动与滚动锚定解法。',
    date: '2026-12-01',
    href: '/blog/interview/ai-streaming',
    tags: ['SSE', 'AI Agent', 'Markdown'],
    readingTime: '实战沉淀',
  },
  {
    title: 'Vue 2 / Vue 3 核心原理与多步业务状态治理',
    description:
      '对比 defineProperty 与 Proxy 响应式机制，以及长流程实名认证拆解与 Vuex 下游状态清理经验。',
    date: '2026-12-01',
    href: '/blog/interview/vue',
    tags: ['Vue 2/3', '状态管理', '面试梳理'],
    readingTime: '面试笔记',
  },
  {
    title: '重新整理我的知识库与技术沉淀',
    description:
      '从 VitePress 迁移至 Rspress，整合前端核心面试笔记、AI 工程实战复盘与全栈精选资源导航。',
    date: '2026-12-01',
    href: '/blog/posts/ai-coding-roadmap',
    tags: ['知识库', 'AI Engineering', 'Rspress'],
    readingTime: '工程规划',
  },
]

export function BlogEntry() {
  return (
    <Section id="blog">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
              知识库与笔记
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-text-secondary md:text-base">
              把项目里踩过的坑和常用技术梳理成文档，也整理了一些顺手的工具导航。
            </p>
          </div>
          <a
            href="/blog/"
            className="group hidden shrink-0 items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover sm:inline-flex"
          >
            进入知识库
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {RECENT_POSTS.map(post => (
            <a key={post.title} href={post.href} className="block h-full">
              <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-bg-surface/55 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-light">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-text-tertiary">
                    <div className="flex items-center gap-2">
                      <time dateTime={post.date}>{post.date}</time>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-text-tertiary transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {post.tags?.map(tag => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </article>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a
            href="/blog/"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            进入知识库首页
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/blog/awesome/ai"
            className="group inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            浏览精选资源导航
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </Section>
  )
}
