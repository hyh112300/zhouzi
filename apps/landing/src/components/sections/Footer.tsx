'use client'

import { BookOpen, FileText, Github } from 'lucide-react'
import Link from 'next/link'
import { SITE, SOCIAL } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-border/40 print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Copyright & ICP */}
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <p className="text-xs text-text-secondary/40">
              &copy;
              {' '}
              {new Date().getFullYear()}
              {' '}
              {SITE.author}
              .
              {' '}
              <img
                src="/beian-icon.png"
                alt=""
                className="inline-block h-3.5 w-auto align-text-bottom"
              />
              {' '}
              {SITE.icp}
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <Link
              href="/resume"
              className="text-text-secondary/40 transition-colors hover:text-text-secondary"
              aria-label="在线简历"
              title="在线简历"
            >
              <FileText className="h-4 w-4" />
            </Link>
            <a
              href="/blog/"
              className="text-text-secondary/40 transition-colors hover:text-text-secondary"
              aria-label="技术知识库"
              title="技术知识库"
            >
              <BookOpen className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noreferrer"
              className="text-text-secondary/40 transition-colors hover:text-text-secondary"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
