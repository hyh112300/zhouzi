'use client'

import { Check, Copy, FileText, Github, Mail } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SOCIAL } from '@/lib/constants'

export function Contact() {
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
    <Section id="contact">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
            打个招呼
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary md:text-base">
            正在看南京 &amp; 苏州 &amp; 杭州或远程前端 / AI 全栈开发机会（Vue / React / 跨端 H5 / AI 应用工程方向）。无论是聊工作机会还是单纯交流技术，都欢迎发邮件联系。
          </p>

          <div className="mx-auto mt-7 inline-flex items-center gap-3 rounded-xl border border-border bg-bg-surface/65 px-4 py-2.5">
            <a
              href={SOCIAL.email}
              className="font-mono text-sm font-medium text-text-primary transition-colors hover:text-accent"
            >
              {SOCIAL.emailAddress}
            </a>
            <span className="h-4 w-px bg-border" />
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs text-text-secondary transition-colors hover:text-text-primary"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? '已复制' : '复制'}
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg" asChild>
              <a
                href={`${SOCIAL.email}?subject=${encodeURIComponent('来自 zhouzi.icu 的联系')}`}
                onClick={handleSendEmail}
              >
                <Mail className="mr-2 h-4 w-4" />
                发送邮件
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/resume">
                <FileText className="mr-2 h-4 w-4" />
                在线简历
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href={SOCIAL.github} target="_blank" rel="noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>

          {mailHint && (
            <p className="mt-4 text-xs text-text-secondary">
              已尝试唤起邮件客户端，并为您复制邮箱 {SOCIAL.emailAddress}
            </p>
          )}
        </div>
      </Container>
    </Section>
  )
}
