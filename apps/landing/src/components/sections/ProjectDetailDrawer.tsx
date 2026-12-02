'use client'

import type { Project } from '@/types'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BookOpen, X } from 'lucide-react'
import { useEffect } from 'react'
import { Badge } from '@/components/ui/Badge'

interface ProjectDetailDrawerProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDetailDrawer({ project, onClose }: ProjectDetailDrawerProps) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && project.deepDive && (
        <div className="fixed inset-0 z-50 flex justify-end print:hidden" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-border-light bg-bg-surface p-6 shadow-2xl md:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <div className="font-mono text-xs text-accent">{project.period}</div>
                <h3 className="mt-1 text-2xl font-bold text-text-primary">{project.title}</h3>
                <p className="mt-0.5 text-xs text-text-secondary">{project.role}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭技术复盘"
                className="rounded-lg border border-border p-2 text-text-secondary transition-colors hover:border-border-light hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {project.architecture && (
                <div className="rounded-xl border border-border bg-bg-primary/50 p-4">
                  <div className="mb-3 text-xs font-medium text-text-secondary">
                    核心架构流向
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {project.architecture.nodes.map((node, i) => (
                      <div key={node.label} className="flex items-center gap-1.5">
                        <div className="w-full rounded-lg border border-border bg-bg-surface p-2.5">
                          <div className="text-xs font-semibold text-text-primary">{node.label}</div>
                          <div className="mt-0.5 text-[11px] text-text-secondary">{node.sub}</div>
                        </div>
                        {i < project.architecture!.nodes.length - 1 && (
                          <ArrowRight className="hidden h-3 w-3 shrink-0 text-text-tertiary sm:block" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold text-text-primary">问题背景</h4>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {project.deepDive.problem}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-text-primary">解决思路</h4>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {project.deepDive.solution}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-text-primary">踩坑与边界处理</h4>
                <ul className="mt-2 space-y-2">
                  {project.deepDive.pitfalls.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="default">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {project.deepDive.blogHref && (
              <div className="mt-auto border-t border-border pt-5">
                <a
                  href={project.deepDive.blogHref}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-accent/40 bg-accent-muted px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    {project.deepDive.blogLabel ?? '阅读深度技术复盘'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
