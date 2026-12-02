'use client'

import type { BlogPost } from '@/types'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

interface BlogEntryProps {
  posts: BlogPost[]
}

export function BlogEntry({ posts }: BlogEntryProps) {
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
          {posts.map(post => (
            <a key={post.href} href={post.href} className="block h-full">
              <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-bg-surface/55 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-light">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-text-tertiary">
                    <div className="flex items-center gap-2">
                      {post.date && (
                        <>
                          <time dateTime={post.date}>{post.date}</time>
                          <span>·</span>
                        </>
                      )}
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
