'use client'

import type { ReactNode } from 'react'
import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light'
type ThemePreference = Theme | 'system'

const STORAGE_KEY = 'theme-mode'

interface ThemeContextValue {
  theme: Theme
  preference: ThemePreference
  mounted: boolean
  toggle: () => void
  resetToSystem: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  preference: 'system',
  mounted: false,
  toggle: () => {},
  resetToSystem: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function applyThemeToDom(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')
  const themeColorMeta = document.querySelector('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', theme === 'dark' ? '#0c0d10' : '#f5efe6')
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>('system')
  const [systemTheme, setSystemTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      setPreference(stored)
    }
    else {
      setPreference('system')
    }
    setSystemTheme(getSystemTheme())
    setMounted(true)

    const mql = window.matchMedia('(prefers-color-scheme: light)')
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'light' : 'dark')
    }
    mql.addEventListener('change', handleChange)
    return () => mql.removeEventListener('change', handleChange)
  }, [])

  const theme: Theme = preference === 'system' ? systemTheme : preference

  useEffect(() => {
    if (!mounted) return
    applyThemeToDom(theme)
  }, [theme, mounted])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setPreference(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  const resetToSystem = () => {
    setPreference('system')
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <ThemeContext.Provider value={{ theme, preference, mounted, toggle, resetToSystem }}>
      {children}
    </ThemeContext.Provider>
  )
}
