'use client'

import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useSmoothScroll } from '@/components/layout/SmoothScrollProvider'
import { Container } from '@/components/ui/Container'
import { EXPERIENCES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Experience() {
  const { scrollTo } = useSmoothScroll()
  const outerRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const [maxShift, setMaxShift] = useState(0)
  const [activeIdx, setActiveIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current
      const tr = trackRef.current
      if (!vp || !tr) return
      setMaxShift(Math.max(0, tr.scrollWidth - vp.clientWidth))
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const trackX = useTransform(scrollYProgress, [0.06, 0.92], [0, -maxShift])
  const lineScale = useTransform(scrollYProgress, [0.04, 0.92], [0.12, 1])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.36) setActiveIdx(0)
    else if (latest < 0.7) setActiveIdx(1)
    else setActiveIdx(2)
  })

  const jumpToStage = (idx: number) => {
    const outer = outerRef.current
    if (!outer) return
    const rect = outer.getBoundingClientRect()
    const outerTop = window.scrollY + rect.top
    const scrollable = Math.max(0, outer.offsetHeight - window.innerHeight)
    const ratios = [0.06, 0.5, 0.92]
    const targetY = outerTop + scrollable * (ratios[idx] ?? 0)
    scrollTo(targetY, 0)
  }

  return (
    <section
      ref={outerRef}
      id="experience"
      className="relative border-t border-border/50 lg:h-[220vh]"
    >
      {/* ── Desktop: Pinned Horizontal Scroll Timeline ── */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:pt-14">
        <Container className="w-full">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                工作经历
              </h2>
              <p className="mt-2 text-sm text-text-secondary md:text-base">
                从近到远的三段主线：大前端与 AI 应用、北京银行平台、国有大行微信银行。向下滚动将先横向展开时间线。
              </p>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-text-tertiary">
              <span>{activeIdx + 1} / {EXPERIENCES.length}</span>
              <span>·</span>
              <span>2026.11 — 2022.07</span>
            </div>
          </div>

          {/* Horizontal Scroll Viewport */}
          <div ref={viewportRef} className="overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="relative w-max pb-2"
            >
              {/* Timeline Axis (date badges sit cleanly ABOVE the line, never occluded!) */}
              <div className="relative mb-5">
                <div className="grid grid-cols-3 gap-6">
                  {EXPERIENCES.map((exp, idx) => {
                    const isActive = idx <= activeIdx
                    const isCurrent = idx === activeIdx
                    return (
                      <div key={exp.id} className="w-[460px] xl:w-[500px]">
                        <button
                          type="button"
                          onClick={() => jumpToStage(idx)}
                          className={cn(
                            'mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs transition-colors',
                            isCurrent
                              ? 'border-accent/50 bg-accent-muted text-accent font-medium'
                              : isActive
                                ? 'border-border-light bg-bg-surface text-text-primary'
                                : 'border-border bg-bg-surface/60 text-text-secondary hover:text-text-primary',
                          )}
                        >
                          <span>{exp.period}</span>
                          <span className="text-text-tertiary">·</span>
                          <span>{exp.stage}</span>
                        </button>

                        {/* Node dot row */}
                        <div className="relative flex items-center">
                          <span
                            className={cn(
                              'relative z-10 h-3.5 w-3.5 rounded-full border-2 bg-bg-primary transition-colors',
                              isCurrent
                                ? 'border-accent'
                                : isActive
                                  ? 'border-accent/70'
                                  : 'border-border-light',
                            )}
                          >
                            <span
                              className={cn(
                                'absolute inset-0.5 rounded-full transition-colors',
                                isCurrent
                                  ? 'bg-accent'
                                  : isActive
                                    ? 'bg-accent/70'
                                    : 'bg-text-tertiary/40',
                              )}
                            />
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Horizontal line sits strictly along the node dots center (bottom-[6px]) */}
                <div className="pointer-events-none absolute bottom-[6px] left-1.5 right-0 h-px bg-border" />
                <motion.div
                  style={{ scaleX: lineScale }}
                  className="pointer-events-none absolute bottom-[6px] left-1.5 right-0 h-px origin-left bg-accent/85"
                />
              </div>

              {/* 3 Horizontal Experience Cards */}
              <div className="grid grid-cols-3 gap-6">
                {EXPERIENCES.map((exp, idx) => {
                  const isCurrent = idx === activeIdx
                  return (
                    <article
                      key={exp.id}
                      className={cn(
                        'flex w-[460px] flex-col rounded-xl border p-6 transition-colors xl:w-[500px]',
                        isCurrent
                          ? 'border-border-light bg-bg-surface/80 shadow-sm'
                          : 'border-border bg-bg-surface/50',
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-lg font-semibold text-text-primary">{exp.role}</h3>
                        <span className="font-mono text-xs text-text-tertiary">{exp.period}</span>
                      </div>

                      <p className="mt-1 text-sm text-text-secondary">
                        {exp.company} · {exp.department}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                        {exp.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                        {exp.highlights.map(highlight => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-text-secondary"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* ── Mobile & Tablet: Clean Vertical Timeline ── */}
      <div className="py-16 md:py-20 lg:hidden">
        <Container>
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary">
              工作经历
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              从近到远的三段主线：大前端与 AI 应用、北京银行平台、国有大行微信银行。
            </p>
          </div>

          <div className="relative pl-6">
            {/* Vertical timeline line */}
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border" />

            <div className="space-y-8">
              {EXPERIENCES.map((exp, idx) => (
                <article key={exp.id} className="relative">
                  {/* Node dot */}
                  <span
                    className={cn(
                      'absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 bg-bg-primary',
                      idx === 0 ? 'border-accent' : 'border-border-light',
                    )}
                  >
                    <span
                      className={cn(
                        'absolute inset-0.5 rounded-full',
                        idx === 0 ? 'bg-accent' : 'bg-text-tertiary/50',
                      )}
                    />
                  </span>

                  {/* Date pill cleanly above card */}
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 font-mono text-[11px]',
                        idx === 0
                          ? 'border-accent/40 bg-accent-muted text-accent'
                          : 'border-border bg-bg-surface text-text-secondary',
                      )}
                    >
                      {exp.period}
                    </span>
                    <span className="text-xs font-medium text-text-secondary">{exp.stage}</span>
                  </div>

                  <div className="rounded-xl border border-border bg-bg-surface/60 p-5">
                    <h3 className="text-base font-semibold text-text-primary">{exp.role}</h3>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {exp.company} · {exp.department}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-text-secondary">
                      {exp.description}
                    </p>
                    <ul className="mt-3.5 space-y-2 border-t border-border/70 pt-3.5">
                      {exp.highlights.map(highlight => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
