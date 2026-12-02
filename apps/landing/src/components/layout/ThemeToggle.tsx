'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './ThemeProvider'

export function ThemeToggle() {
  const { theme, mounted, toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:text-text-primary"
      aria-label={mounted && theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
      title={mounted && theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
    >
      {mounted && theme === 'light'
        ? <Moon className="h-4 w-4" />
        : <Sun className="h-4 w-4" />}
    </button>
  )
}
