import type { Metadata } from 'next'
import { ResumeView } from '@/components/resume/ResumeView'
import { createMetadata } from '@/lib/metadata'

export const metadata: Metadata = createMetadata({
  title: '在线简历',
  description:
    '前端开发工程师在线简历 — Vue 2/3、移动端 H5 / 跨端工程与 AI 智能体 Web 落地经验。',
  alternates: {
    canonical: 'https://zhouzi.icu/resume',
  },
})

export default function ResumePage() {
  return <ResumeView />
}
