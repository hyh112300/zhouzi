'use client'

import type { Project } from '@/types'
import { ArrowRight, ArrowUpRight, Github, X } from 'lucide-react'
import { useState } from 'react'
import { PortalLensConsole } from '@/components/interactive/PortalLensConsole'
import { useScrollCoordinator } from '@/components/layout/ScrollCoordinator'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PROJECTS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { ProjectDetailDrawer } from './ProjectDetailDrawer'

export function Projects() {
  const { highlightedProjectIds, activeSkillName, clearSkillHighlight } = useScrollCoordinator()
  const [activeDrawerProject, setActiveDrawerProject] = useState<Project | null>(null)

  const featuredProjects = PROJECTS.filter(p => p.featured)
  const regularProjects = PROJECTS.filter(p => !p.featured)
  const hasHighlight = highlightedProjectIds.length > 0

  return (
    <Section id="projects">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
              做过的项目
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-text-secondary md:text-base">
              挑了几段代表性的生产实践，主推项目可以点开看具体的难点拆解与架构思路。
            </p>
          </div>

          {hasHighlight && activeSkillName && (
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-muted px-3 py-1 text-xs text-accent">
              <span>已标出「{activeSkillName}」相关项目</span>
              <button
                type="button"
                onClick={clearSkillHighlight}
                aria-label="清除高亮"
                className="rounded-full p-0.5 hover:bg-black/10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Featured Projects (2-col clean editorial cards) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => {
            const isHighlighted = highlightedProjectIds.includes(project.id)
            const isDimmed = hasHighlight && !isHighlighted

            return (
              <article
                key={project.id}
                className={cn(
                  'group flex flex-col justify-between rounded-2xl border bg-bg-surface/65 p-6 transition-all duration-300',
                  isHighlighted
                    ? 'border-accent ring-2 ring-accent/20 shadow-md'
                    : 'border-border hover:border-border-light',
                  isDimmed && 'opacity-50',
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-tertiary">
                    <span className="font-mono">{project.period}</span>
                    <span>{project.role}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold text-text-primary transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {project.deepDive && (
                    <button
                      type="button"
                      onClick={() => setActiveDrawerProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      查看技术复盘
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Remaining Projects Grid */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {regularProjects.map((project) => {
            const isHighlighted = highlightedProjectIds.includes(project.id)
            const isDimmed = hasHighlight && !isHighlighted

            return (
              <article
                key={project.id}
                className={cn(
                  'group flex flex-col justify-between rounded-xl border bg-bg-surface/50 p-5 transition-all duration-300',
                  isHighlighted
                    ? 'border-accent ring-2 ring-accent/20 shadow-md'
                    : 'border-border hover:-translate-y-0.5 hover:border-border-light',
                  isDimmed && 'opacity-50',
                )}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-text-tertiary">
                    <span className="font-mono">{project.period}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {(project.href || project.github) && (
                    <div className="flex items-center gap-4 border-t border-border/70 pt-3">
                      {project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-text-secondary transition-colors hover:text-accent"
                        >
                          在线访问
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-text-secondary transition-colors hover:text-accent"
                        >
                          <Github className="h-3 w-3" />
                          源码
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Interactive Optical Lens Showcase (moved out of Hero) */}
        <div className="mt-14">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">
                工程透视镜 · 交互小实验
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                用原生 WebGL 2 写的一个小玩具：拖动镜片，把上面项目里用户看到“平静表面”和底下的处理逻辑放到一起对照。
              </p>
            </div>
          </div>
          <PortalLensConsole />
        </div>
      </Container>

      <ProjectDetailDrawer
        project={activeDrawerProject}
        onClose={() => setActiveDrawerProject(null)}
      />
    </Section>
  )
}
