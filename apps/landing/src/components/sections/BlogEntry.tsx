'use client'

import type { BlogPost } from '@/types'
import { ArrowRight, BookOpen } from 'lucide-react'
import { ScrollReveal } from '@/components/animation'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

const RECENT_POSTS: BlogPost[] = [
  {
    title: '重新整理我的知识库与技术沉淀',
    description:
      '从 VitePress 迁移至 Rspress，整合前端核心面试笔记、AI 工程实战复盘与全栈精选资源导航。',
    date: '2026-12-01',
    href: '/blog/posts/ai-coding-roadmap',
    tags: ['知识库', 'AI Engineering', 'Rspress'],
    readingTime: '工程规划',
  },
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
]

export function BlogEntry() {
  return (
    <Section id="blog" variant="alt">
      <Container>
        <ScrollReveal>
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <BookOpen className="h-6 w-6 text-accent" />
              <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                知识沉淀
              </h2>
            </div>
            <p className="mx-auto max-w-xl text-text-secondary">
              前端原理梳理、AI 应用工程实战与开发资源导航。
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto max-w-2xl space-y-6">
          {RECENT_POSTS.map((post, idx) => (
            <ScrollReveal key={post.title} delay={idx * 0.1}>
              <a href={post.href} className="block">
                <article className="group rounded-xl border border-border bg-bg-surface/50 p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/30">
                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <time dateTime={post.date}>{post.date}</time>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {post.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags?.map(tag => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </article>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <a
              href="/blog/"
              className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              进入知识库首页
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/blog/awesome/ai"
              className="group inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
            >
              浏览精选资源导航
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
