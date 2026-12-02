'use client'

import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

const FOCUS_AREAS = [
  {
    title: '复杂业务与状态治理',
    brief: '把长流程与异常分支拆解清楚',
  },
  {
    title: '跨端适配与链路联调',
    brief: 'WebView、微信 H5 到 Nginx 部署',
  },
  {
    title: 'AI 应用前端落地',
    brief: '流式交互与客户端导出体验',
  },
]

const NARRATIVE_PARAGRAPHS = [
  {
    idx: 0,
    heading: '金融一线攒下的工程底子',
    body: '电子信息工程毕业后写了 4 年多前端，主力深耕 Vue 2/3 生态，长期驻场银行项目组与金融科技团队。经手过微信银行信贷、理财经理工作台和多品牌 App 内嵌 H5 主站，习惯把多角色、多异常分支的长流程拆分成清晰的状态流，也处理过不少弱网、老机型和回退脏数据问题。',
  },
  {
    idx: 1,
    heading: '不止于页面，能顺着链路往下查',
    body: '日常工作经常要和原生端、后端及运维一起联调边界问题：从 iOS / Android / 鸿蒙 WebView 桥接、uni-App 外呼结束监听丢失，到 iframe postMessage 免密授权、Nginx SSE 长连接与 Docker 容器化上线，遇到卡点通常能自己一路顺下去定位。',
  },
  {
    idx: 2,
    heading: '近一年在折腾 AI 应用前端',
    body: '去年开始深度参与 React / Next.js + LangGraph 的智能体工作台与深度研究 Web 应用开发。工作之外也会持续关注开源社区与 AI 编程工具链，在自己的知识库里记录从传统前端转向 AI 应用前端过程中的踩坑与思考。',
  },
]

function NarrativeBlock({
  item,
  isFocused,
  onFocus,
}: {
  item: (typeof NARRATIVE_PARAGRAPHS)[number]
  isFocused: boolean
  onFocus: (idx: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-35% 0px -35% 0px' })

  useEffect(() => {
    if (inView) {
      onFocus(item.idx)
    }
  }, [inView, item.idx, onFocus])

  return (
    <div
      ref={ref}
      onMouseEnter={() => onFocus(item.idx)}
      className={cn(
        'border-l-2 py-1 pl-5 transition-all duration-300',
        isFocused ? 'border-accent opacity-100' : 'border-border opacity-65 hover:opacity-95',
      )}
    >
      <h3 className="text-lg font-semibold text-text-primary">{item.heading}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary md:text-base">
        {item.body}
      </p>
    </div>
  )
}

export function About() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <Section id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Introduction */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                关于我
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary md:text-base">
                一名喜欢把事情理顺的前端工程师。比起追逐花哨概念，我更在意代码在真实环境里好不好维护、用户点起来顺不顺手。
              </p>

              <div className="mt-8 space-y-4">
                {FOCUS_AREAS.map((area, idx) => {
                  const isActive = activeIdx === idx
                  return (
                    <button
                      key={area.title}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={cn(
                        'block w-full border-l-2 pl-4 text-left transition-colors duration-300',
                        isActive ? 'border-accent' : 'border-border hover:border-border-light',
                      )}
                    >
                      <div
                        className={cn(
                          'text-sm font-medium transition-colors',
                          isActive ? 'text-text-primary' : 'text-text-secondary',
                        )}
                      >
                        {area.title}
                      </div>
                      <div className="mt-0.5 text-xs text-text-tertiary">{area.brief}</div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Scrolling Narrative */}
          <div className="space-y-10 lg:col-span-7">
            {NARRATIVE_PARAGRAPHS.map(item => (
              <NarrativeBlock
                key={item.idx}
                item={item}
                isFocused={activeIdx === item.idx}
                onFocus={setActiveIdx}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
