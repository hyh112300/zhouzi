'use client'

import type { BlogPost } from '@/types'
import { ArrowRight, ArrowUpRight, Check, Copy, FileText, Github, Mail } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SOCIAL } from '@/lib/constants'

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
  const [copied, setCopied] = useState(false)
  const [mailHint, setMailHint] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL.emailAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
    catch {
      window.location.href = SOCIAL.email
    }
  }

  const handleSendEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL.emailAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    }
    catch {
      // ignore clipboard errors when mailto is triggered
    }
    setMailHint(true)
    window.setTimeout(() => setMailHint(false), 4500)
  }

  return (
    <Section id="notes">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Knowledge Base Articles */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                  知识库与笔记
                </h2>
                <p className="mt-2 text-sm text-text-secondary md:text-base">
                  把项目里踩过的坑和常用技术梳理成文档，也整理了一些好用的工具导航。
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

            <div className="space-y-4">
              {RECENT_POSTS.map(post => (
                <a key={post.title} href={post.href} className="block">
                  <article className="group rounded-xl border border-border bg-bg-surface/55 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-light">
                    <div className="flex items-center justify-between gap-3 text-xs text-text-tertiary">
                      <div className="flex items-center gap-2">
                        <time dateTime={post.date}>{post.date}</time>
                        <span>·</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-text-tertiary transition-colors group-hover:text-accent" />
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {post.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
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

            <div className="mt-4 flex flex-wrap items-center gap-5 sm:hidden">
              <a
                href="/blog/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
              >
                进入知识库首页
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/blog/awesome/ai"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary"
              >
                精选资源导航
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Personal Contact Card */}
          <div id="contact" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-bg-surface/65 p-6 md:p-7">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-text-primary">
                  打个招呼
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  正在看南京 &amp; 苏州 &amp; 杭州或远程前端 / AI 全栈开发机会（Vue / React / 跨端 H5 / AI 应用工程方向）。无论是聊工作机会还是单纯交流技术，都欢迎发邮件联系。
                </p>

                <div className="mt-6 rounded-xl border border-border bg-bg-primary/50 p-4">
                  <div className="text-xs text-text-tertiary">联系邮箱</div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={SOCIAL.email}
                      className="font-mono text-sm font-medium text-text-primary transition-colors hover:text-accent"
                    >
                      {SOCIAL.emailAddress}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-bg-surface px-2.5 py-1 text-xs text-text-secondary transition-colors hover:border-border-light hover:text-text-primary"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? '已复制' : '复制'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Button variant="primary" size="md" className="w-full" asChild>
                  <a
                    href={`${SOCIAL.email}?subject=${encodeURIComponent('来自 zhouzi.icu 的联系')}`}
                    onClick={handleSendEmail}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    发送邮件
                  </a>
                </Button>
                {mailHint && (
                  <p className="text-center text-xs text-text-secondary">
                    已尝试唤起邮件客户端，并为您复制邮箱 {SOCIAL.emailAddress}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  <Button variant="outline" size="md" asChild>
                    <Link href="/resume">
                      <FileText className="mr-1.5 h-4 w-4" />
                      在线简历
                    </Link>
                  </Button>
                  <Button variant="outline" size="md" asChild>
                    <a href={SOCIAL.github} target="_blank" rel="noreferrer">
                      <Github className="mr-1.5 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
