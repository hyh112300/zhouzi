'use client'

import { motion } from 'framer-motion'
import { ArrowDown, BookOpen, FileText } from 'lucide-react'
import Link from 'next/link'
import { useScrollCoordinator } from '@/components/layout/ScrollCoordinator'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const { scrollToSection } = useScrollCoordinator()

  return (
    <section
      id="intro"
      className="relative flex min-h-dvh items-center justify-center px-4 pt-16 md:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-sm font-medium tracking-wide text-accent"
        >
          前端开发工程师 · Vue / React / AI 应用落地
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl md:text-7xl"
        >
          你好，我是肘子
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg"
        >
          4 年多前端与跨端开发经验，做过银行信贷、多端 App 内嵌 H5，近一年也在把 AI 智能体做成顺手好用的 Web 产品。这里是我的个人主页，记录做过的项目、技术沉淀和一点工程小实验。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Button variant="primary" size="lg" asChild>
            <Link href="/resume">
              <FileText className="mr-2 h-4 w-4" />
              在线简历
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="/blog/">
              <BookOpen className="mr-2 h-4 w-4" />
              技术知识库
            </a>
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => scrollToSection('projects')}
          >
            看看作品
          </Button>
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="向下浏览关于我"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.6 },
          y: { delay: 0.8, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 text-text-tertiary transition-colors hover:text-accent"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.button>
    </section>
  )
}
