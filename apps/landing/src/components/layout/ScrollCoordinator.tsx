'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { SECTION_CHAPTERS } from '@/lib/constants'
import { useSmoothScroll } from './SmoothScrollProvider'

interface ScrollCoordinatorContextValue {
  activeSection: string
  highlightedProjectIds: string[]
  activeSkillName: string | null
  jumpToProjectsBySkill: (skillName: string, projectIds: string[]) => void
  clearSkillHighlight: () => void
  scrollToSection: (sectionId: string) => void
}

const ScrollCoordinatorContext = createContext<ScrollCoordinatorContextValue>({
  activeSection: 'intro',
  highlightedProjectIds: [],
  activeSkillName: null,
  jumpToProjectsBySkill: () => {},
  clearSkillHighlight: () => {},
  scrollToSection: () => {},
})

export function useScrollCoordinator() {
  return useContext(ScrollCoordinatorContext)
}

export function ScrollCoordinatorProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { scrollTo } = useSmoothScroll()
  const [activeSection, setActiveSection] = useState('intro')
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([])
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null)
  const clearTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('')
      return
    }

    const updateActiveByPosition = () => {
      const triggerY = window.innerHeight * 0.36
      let current = SECTION_CHAPTERS[0]?.id ?? 'intro'

      for (const chapter of SECTION_CHAPTERS) {
        const el = document.getElementById(chapter.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          current = chapter.id
        }
      }

      setActiveSection(current)
    }

    updateActiveByPosition()
    window.addEventListener('scroll', updateActiveByPosition, { passive: true })
    window.addEventListener('resize', updateActiveByPosition, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateActiveByPosition)
      window.removeEventListener('resize', updateActiveByPosition)
    }
  }, [pathname])

  useEffect(() => {
    return () => {
      if (clearTimerRef.current !== null) {
        window.clearTimeout(clearTimerRef.current)
      }
    }
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'intro') {
      scrollTo(0, 0)
      return
    }
    const offset = sectionId === 'experience' && window.innerWidth >= 1024 ? 0 : -68
    scrollTo(`#${sectionId}`, offset)
  }, [scrollTo])

  const clearSkillHighlight = useCallback(() => {
    setHighlightedProjectIds([])
    setActiveSkillName(null)
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current)
      clearTimerRef.current = null
    }
  }, [])

  const jumpToProjectsBySkill = useCallback((skillName: string, projectIds: string[]) => {
    setActiveSkillName(skillName)
    setHighlightedProjectIds(projectIds)
    scrollTo('#projects', -72)

    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current)
    }
    clearTimerRef.current = window.setTimeout(() => {
      setHighlightedProjectIds([])
      setActiveSkillName(null)
    }, 5500)
  }, [scrollTo])

  return (
    <ScrollCoordinatorContext.Provider
      value={{
        activeSection,
        highlightedProjectIds,
        activeSkillName,
        jumpToProjectsBySkill,
        clearSkillHighlight,
        scrollToSection,
      }}
    >
      {children}
    </ScrollCoordinatorContext.Provider>
  )
}
