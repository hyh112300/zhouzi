'use client'

import type { Skill, SkillCategory } from '@/types'
import { ArrowDownRight } from 'lucide-react'
import { useState } from 'react'
import { useScrollCoordinator } from '@/components/layout/ScrollCoordinator'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SKILLS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const CATEGORIES: { key: SkillCategory, label: string }[] = [
  { key: 'frontend', label: '核心前端' },
  { key: 'cross-platform', label: '移动端与跨端' },
  { key: 'ai-engineering', label: 'AI 与复杂交互' },
  { key: 'tools', label: '工程与部署' },
]

export function Skills() {
  const { jumpToProjectsBySkill } = useScrollCoordinator()
  const [selectedSkill, setSelectedSkill] = useState<Skill>(
    () => SKILLS.find(s => s.name === 'Vue 2 / Vue 3') ?? SKILLS[0],
  )

  return (
    <Section id="skills">
      <Container>
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
            常用技术栈
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-text-secondary md:text-base">
            平时项目里真正用得顺手的工具与技术方向，点击标签可查看对应实践与相关项目。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const categorySkills = SKILLS.filter(s => s.category === category.key)

            return (
              <div
                key={category.key}
                className="flex h-full flex-col rounded-xl border border-border bg-bg-surface/50 p-5 transition-colors hover:border-border-light"
              >
                <h3 className="text-sm font-semibold text-text-primary">{category.label}</h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {categorySkills.map((skill) => {
                    const isSelected = selectedSkill.name === skill.name
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        aria-pressed={isSelected}
                        className={cn(
                          'rounded-md border px-2.5 py-1 text-xs transition-colors',
                          isSelected
                            ? 'border-accent/60 bg-accent-muted font-medium text-accent'
                            : 'border-border bg-bg-primary/40 text-text-secondary hover:border-border-light hover:text-text-primary',
                        )}
                      >
                        {skill.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Quiet inline skill context + project jump */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-border bg-bg-surface/40 px-5 py-3.5 sm:flex-row sm:items-center">
          <p className="text-sm text-text-secondary">
            <span className="font-medium text-text-primary">{selectedSkill.name}：</span>
            {selectedSkill.summary}
          </p>
          <button
            type="button"
            onClick={() => jumpToProjectsBySkill(selectedSkill.name, selectedSkill.projectIds)}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
          >
            在相关项目中查看（{selectedSkill.projectIds.length}）
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </Container>
    </Section>
  )
}
