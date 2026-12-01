'use client'

import { ArrowLeft, BookOpen, Download, Github, Globe, Mail, Printer } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { RESUME_PROFILE } from '@/lib/resume-data'
import { ResumeDownloadModal } from './ResumeDownloadModal'

export function ResumeView() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-20 print:bg-white print:pt-0 print:pb-0">
      <div className="mx-auto max-w-4xl px-4 md:px-8 print:max-w-none print:px-0">
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-bg-surface/60 px-5 py-3.5 backdrop-blur-sm print:hidden">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              返回主页
            </Link>
            <span className="h-4 w-px bg-border" />
            <a
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
            >
              <BookOpen className="h-4 w-4" />
              技术知识库
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="mr-1.5 h-3.5 w-3.5" />
              打印 / 导出 PDF
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setDownloadModalOpen(true)}
            >
              <Download className="mr-1.5 h-3.5 w-3.5" />
              下载完整 PDF
            </Button>
          </div>
        </div>

        {/* Resume Paper */}
        <article className="resume-paper rounded-2xl border border-border bg-bg-surface/70 p-6 shadow-xl md:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-border pb-6 print:border-neutral-200">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl print:text-black">
                  {RESUME_PROFILE.name}
                </h1>
                <p className="mt-1.5 text-base font-medium text-accent print:text-neutral-800">
                  {RESUME_PROFILE.title}
                </p>
                <p className="mt-2 text-sm text-text-secondary print:text-neutral-600">
                  {RESUME_PROFILE.meta}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 text-sm text-text-secondary md:items-end print:text-neutral-700">
                <a
                  href={`mailto:${RESUME_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent print:text-neutral-800"
                >
                  <Mail className="h-3.5 w-3.5 text-accent print:text-neutral-600" />
                  {RESUME_PROFILE.email}
                </a>
                <a
                  href={RESUME_PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent print:text-neutral-800"
                >
                  <Github className="h-3.5 w-3.5 text-accent print:text-neutral-600" />
                  {RESUME_PROFILE.githubHandle}
                </a>
                <a
                  href={RESUME_PROFILE.site}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent print:text-neutral-800"
                >
                  <Globe className="h-3.5 w-3.5 text-accent print:text-neutral-600" />
                  zhouzi.icu
                </a>
              </div>
            </div>
            <p className="mt-3 text-xs text-text-tertiary print:hidden">
              注：公网在线版已对过往雇主及内部产品名称做适度脱敏；完整版简历可通过上方按钮完成人机验证后下载，或邮件联系获取。
            </p>
          </header>

          {/* Education */}
          <section className="mt-7">
            <h2 className="mb-3 border-l-3 border-accent pl-3 text-base font-semibold tracking-wide text-text-primary uppercase print:border-neutral-800 print:text-black">
              教育经历
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="font-medium text-text-primary print:text-black">
                {RESUME_PROFILE.education.school}
                <span className="mx-2 text-text-tertiary">·</span>
                <span className="text-text-secondary print:text-neutral-700">
                  {RESUME_PROFILE.education.major}（{RESUME_PROFILE.education.degree}）
                </span>
              </div>
              <span className="font-mono text-xs text-text-secondary print:text-neutral-600">
                {RESUME_PROFILE.education.period}
              </span>
            </div>
          </section>

          {/* Summary */}
          <section className="mt-7">
            <h2 className="mb-3 border-l-3 border-accent pl-3 text-base font-semibold tracking-wide text-text-primary uppercase print:border-neutral-800 print:text-black">
              个人简介
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary print:text-neutral-700">
              {RESUME_PROFILE.summary}
            </p>
          </section>

          {/* Skills */}
          <section className="mt-7">
            <h2 className="mb-3 border-l-3 border-accent pl-3 text-base font-semibold tracking-wide text-text-primary uppercase print:border-neutral-800 print:text-black">
              专业技能
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-text-secondary print:text-neutral-700">
              {RESUME_PROFILE.skillGroups.map(group => (
                <li key={group.label}>
                  <span className="font-semibold text-text-primary print:text-black">
                    {group.label}：
                  </span>
                  {group.items}
                </li>
              ))}
            </ul>
          </section>

          {/* Work Experience */}
          <section className="mt-8">
            <h2 className="mb-4 border-l-3 border-accent pl-3 text-base font-semibold tracking-wide text-text-primary uppercase print:border-neutral-800 print:text-black">
              工作经历
            </h2>

            <div className="space-y-8">
              {RESUME_PROFILE.experiences.map(work => (
                <div key={work.company} className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 pb-2 print:border-neutral-200">
                    <div>
                      <h3 className="text-base font-semibold text-text-primary print:text-black">
                        {work.company}
                        <span className="mx-2 text-text-tertiary">·</span>
                        <span className="text-sm font-normal text-text-secondary print:text-neutral-700">
                          {work.role}（{work.department}）
                        </span>
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-accent print:text-neutral-700">
                      {work.period}
                    </span>
                  </div>

                  <p className="text-sm text-text-secondary print:text-neutral-700">
                    {work.summary}
                  </p>

                  <div className="space-y-5">
                    {work.projects.map(project => (
                      <div
                        key={project.name}
                        className="rounded-xl border border-border/70 bg-bg-primary/40 p-4 print:break-inside-avoid print:rounded-none print:border-0 print:border-l-2 print:border-neutral-300 print:bg-transparent print:py-1 print:pl-3 print:pr-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-sm font-semibold text-text-primary print:text-black">
                            {project.name}
                            <span className="mx-2 text-text-tertiary">｜</span>
                            <span className="font-normal text-accent print:text-neutral-700">
                              {project.role}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-text-tertiary print:text-neutral-600">
                            {project.period}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.stack.map(tech => (
                            <Badge
                              key={tech}
                              variant="muted"
                              className="print:border-neutral-300 print:bg-neutral-100 print:text-neutral-800"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-text-secondary print:text-neutral-700">
                          {project.summary}
                        </p>

                        <ul className="mt-2.5 space-y-1.5">
                          {project.highlights.map(item => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary print:text-neutral-700"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent print:bg-neutral-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Advantages */}
          <section className="mt-8 print:break-inside-avoid">
            <h2 className="mb-3 border-l-3 border-accent pl-3 text-base font-semibold tracking-wide text-text-primary uppercase print:border-neutral-800 print:text-black">
              个人优势
            </h2>
            <ul className="space-y-2">
              {RESUME_PROFILE.advantages.map(adv => (
                <li
                  key={adv}
                  className="flex items-start gap-2 text-sm leading-relaxed text-text-secondary print:text-neutral-700"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent print:bg-neutral-600" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>

      <ResumeDownloadModal
        open={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        onFallbackPrint={handlePrint}
      />
    </div>
  )
}
