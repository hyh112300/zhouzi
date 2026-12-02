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
    <div className="bg-bg-primary min-h-screen pb-20 pt-24 print:bg-white print:pb-0 print:pt-0">
      <div className="mx-auto max-w-4xl px-4 md:px-8 print:max-w-none print:px-0">
        {/* Top Action Bar (hidden when printing) */}
        <div className="border-border bg-bg-surface/60 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-3.5 backdrop-blur-sm print:hidden">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-text-secondary hover:text-accent inline-flex items-center gap-1.5 text-sm transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              返回主页
            </Link>
            <span className="bg-border h-4 w-px" />
            <a
              href="/blog/"
              className="text-text-secondary hover:text-accent inline-flex items-center gap-1.5 text-sm transition-colors"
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
            <Button variant="primary" size="sm" onClick={() => setDownloadModalOpen(true)}>
              <Download className="mr-1.5 h-3.5 w-3.5" />
              下载完整 PDF
            </Button>
          </div>
        </div>

        {/* Resume Paper */}
        <article className="resume-paper border-border bg-bg-surface/70 rounded-2xl border p-6 shadow-xl md:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-border border-b pb-6 print:border-neutral-200">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-text-primary text-3xl font-bold tracking-tight md:text-4xl print:text-black">
                  {RESUME_PROFILE.name}
                </h1>
                <p className="text-accent mt-1.5 text-base font-medium print:text-neutral-800">
                  {RESUME_PROFILE.title}
                </p>
                <p className="text-text-secondary mt-2 text-sm print:text-neutral-600">
                  {RESUME_PROFILE.meta}
                </p>
              </div>

              <div className="text-text-secondary flex flex-col gap-1.5 text-sm md:items-end print:text-neutral-700">
                <a
                  href={`mailto:${RESUME_PROFILE.email}`}
                  className="hover:text-accent inline-flex items-center gap-1.5 transition-colors print:text-neutral-800"
                >
                  <Mail className="text-accent h-3.5 w-3.5 print:text-neutral-600" />
                  {RESUME_PROFILE.email}
                </a>
                <a
                  href={RESUME_PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent inline-flex items-center gap-1.5 transition-colors print:text-neutral-800"
                >
                  <Github className="text-accent h-3.5 w-3.5 print:text-neutral-600" />
                  {RESUME_PROFILE.githubHandle}
                </a>
                <a
                  href={RESUME_PROFILE.site}
                  className="hover:text-accent inline-flex items-center gap-1.5 transition-colors print:text-neutral-800"
                >
                  <Globe className="text-accent h-3.5 w-3.5 print:text-neutral-600" />
                  zhouzi.icu
                </a>
              </div>
            </div>
            <p className="text-text-tertiary mt-3 text-xs print:hidden">
              注：公网在线版已对过往雇主及内部产品名称做适度脱敏；完整版简历可通过上方按钮下载，或邮件联系获取。
            </p>
          </header>

          {/* Education */}
          <section className="mt-7">
            <h2 className="border-l-3 border-accent text-text-primary mb-3 pl-3 text-base font-semibold uppercase tracking-wide print:border-neutral-800 print:text-black">
              教育经历
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="text-text-primary font-medium print:text-black">
                {RESUME_PROFILE.education.school}
                <span className="text-text-tertiary mx-2">·</span>
                <span className="text-text-secondary print:text-neutral-700">
                  {RESUME_PROFILE.education.major}（{RESUME_PROFILE.education.degree}）
                </span>
              </div>
              <span className="text-text-secondary font-mono text-xs print:text-neutral-600">
                {RESUME_PROFILE.education.period}
              </span>
            </div>
          </section>

          {/* Summary */}
          <section className="mt-7">
            <h2 className="border-l-3 border-accent text-text-primary mb-3 pl-3 text-base font-semibold uppercase tracking-wide print:border-neutral-800 print:text-black">
              个人简介
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed print:text-neutral-700">
              {RESUME_PROFILE.summary}
            </p>
          </section>

          {/* Work Experience */}
          <section className="mt-7">
            <h2 className="border-l-3 border-accent text-text-primary mb-4 pl-3 text-base font-semibold uppercase tracking-wide print:border-neutral-800 print:text-black">
              工作经历
            </h2>

            <div className="space-y-8">
              {RESUME_PROFILE.experiences.map(work => (
                <div key={work.company} className="space-y-4">
                  <div className="border-border/60 flex flex-wrap items-baseline justify-between gap-2 border-b pb-2 print:border-neutral-200">
                    <div>
                      <h3 className="text-text-primary text-base font-semibold print:text-black">
                        {work.company}
                        <span className="text-text-tertiary mx-2">·</span>
                        <span className="text-text-secondary text-sm font-normal print:text-neutral-700">
                          {work.role}（{work.department}）
                        </span>
                      </h3>
                    </div>
                    <span className="text-accent font-mono text-xs print:text-neutral-700">
                      {work.period}
                    </span>
                  </div>

                  <p className="text-text-secondary text-sm print:text-neutral-700">
                    {work.summary}
                  </p>

                  <div className="space-y-5">
                    {work.projects.map(project => (
                      <div
                        key={project.name}
                        className="border-border/70 bg-bg-primary/40 rounded-xl border p-4 print:break-inside-avoid print:rounded-none print:border-0 print:border-l-2 print:border-neutral-300 print:bg-transparent print:py-1 print:pl-3 print:pr-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-text-primary text-sm font-semibold print:text-black">
                            {project.name}
                            <span className="text-text-tertiary mx-2">｜</span>
                            <span className="text-accent font-normal print:text-neutral-700">
                              {project.role}
                            </span>
                          </div>
                          <span className="text-text-tertiary font-mono text-xs print:text-neutral-600">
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

                        <p className="text-text-secondary mt-2.5 text-sm leading-relaxed print:text-neutral-700">
                          {project.summary}
                        </p>

                        <ul className="mt-2.5 space-y-1.5">
                          {project.highlights.map(item => (
                            <li
                              key={item}
                              className="text-text-secondary flex items-start gap-2 text-sm leading-relaxed print:text-neutral-700"
                            >
                              <span className="bg-accent mt-2 h-1 w-1 shrink-0 rounded-full print:bg-neutral-600" />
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

          {/* Skills */}
          <section className="mt-8 print:break-inside-avoid">
            <h2 className="border-l-3 border-accent text-text-primary mb-3 pl-3 text-base font-semibold uppercase tracking-wide print:border-neutral-800 print:text-black">
              专业技能
            </h2>
            <ul className="text-text-secondary space-y-2 text-sm leading-relaxed print:text-neutral-700">
              {RESUME_PROFILE.skillGroups.map(group => (
                <li key={group.label}>
                  <span className="text-text-primary font-semibold print:text-black">
                    {group.label}：
                  </span>
                  {group.items}
                </li>
              ))}
            </ul>
          </section>

          {/* Advantages */}
          <section className="mt-8 print:break-inside-avoid">
            <h2 className="border-l-3 border-accent text-text-primary mb-3 pl-3 text-base font-semibold uppercase tracking-wide print:border-neutral-800 print:text-black">
              个人优势
            </h2>
            <ul className="space-y-2">
              {RESUME_PROFILE.advantages.map(adv => (
                <li
                  key={adv}
                  className="text-text-secondary flex items-start gap-2 text-sm leading-relaxed print:text-neutral-700"
                >
                  <span className="bg-accent mt-2 h-1 w-1 shrink-0 rounded-full print:bg-neutral-600" />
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
