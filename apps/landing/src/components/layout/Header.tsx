'use client'

import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, SITE, SOCIAL } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { useScrollCoordinator } from './ScrollCoordinator'
import { ThemeToggle } from './ThemeToggle'

function isInternalNextRoute(href: string) {
  return href === '/resume' || href.startsWith('/#')
}

export function Header() {
  const pathname = usePathname()
  const { activeSection, scrollToSection } = useScrollCoordinator()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  })

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 36)
  })

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    }
    else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileOpen])

  const handleAnchorClick = (e: React.MouseEvent, href: string, sectionId?: string) => {
    if (pathname === '/' && sectionId && href.startsWith('/#')) {
      e.preventDefault()
      scrollToSection(sectionId)
      setIsMobileOpen(false)
    }
    else {
      setIsMobileOpen(false)
    }
  }

  return (
    <>
      {pathname === '/' && (
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent/80 print:hidden"
          aria-hidden="true"
        />
      )}

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 print:hidden',
          isScrolled
            ? 'glass shadow-sm'
            : 'border-transparent bg-transparent',
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault()
                scrollToSection('intro')
              }
            }}
            className="text-base font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          >
            {SITE.author}
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = (item.id && pathname === '/' && activeSection === item.id)
                || (item.href === '/resume' && pathname === '/resume')

              return (
                <li key={item.href} className="relative">
                  {isInternalNextRoute(item.href)
                    ? (
                        <Link
                          href={item.href}
                          onClick={e => handleAnchorClick(e, item.href, item.id)}
                          className={cn(
                            'block rounded-md px-3 py-2 text-sm transition-colors',
                            isActive
                              ? 'font-medium text-text-primary'
                              : 'text-text-secondary hover:text-text-primary',
                          )}
                        >
                          {item.label}
                        </Link>
                      )
                    : (
                        <a
                          href={item.href}
                          className="block rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
                        >
                          {item.label}
                        </a>
                      )}
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-accent"
                    />
                  )}
                </li>
              )
            })}
            <li className="ml-1">
              <ThemeToggle />
            </li>
            <li>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noreferrer"
                className="ml-1.5 flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm text-text-secondary transition-colors hover:border-accent/60 hover:text-accent"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="relative z-50 flex items-center rounded-md p-1.5 text-text-primary"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-bg-primary/95 backdrop-blur-xl md:hidden print:hidden"
        >
          {NAV_ITEMS.map(item => (
            isInternalNextRoute(item.href)
              ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={e => handleAnchorClick(e, item.href, item.id)}
                    className={cn(
                      'text-xl font-medium transition-colors hover:text-accent',
                      item.id && activeSection === item.id ? 'text-accent' : 'text-text-primary',
                    )}
                  >
                    {item.label}
                  </Link>
                )
              : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-xl font-medium text-text-primary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                )
          ))}
          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsMobileOpen(false)}
            className="mt-4 flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-accent"
          >
            GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      )}
    </>
  )
}
