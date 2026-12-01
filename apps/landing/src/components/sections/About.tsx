'use client'

import { ScrollReveal } from '@/components/animation'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
                关于
                <span className="block bg-linear-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                  我
                </span>
              </h2>
              <div className="h-1 w-12 rounded-full bg-accent" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="space-y-5 text-text-secondary leading-relaxed">
              <p className="text-lg">
                前端开发工程师，4 年以上金融与企业级系统前端实战经验，主力深耕 Vue 2/3 生态与移动端 H5 / 跨端开发。
              </p>
              <p>
                过往长期负责银行微信银行、内部协同平台与多端 App 内嵌 H5 主站，擅长将多角色、多异常分支的复杂业务流程拆解为高内聚步骤与清晰状态流。
              </p>
              <p>
                近一年深度参与 AI 智能体与深度研究类 Web 产品从 0 到 1 落地，聚焦流式交互渲染、iframe 宿主集成、客户端报告导出与容器化部署工程链路。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  )
}
