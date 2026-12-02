'use client'

import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string
  compact?: boolean
}

export function Section({
  id,
  compact = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative border-t border-border/50',
        compact ? 'py-16 md:py-22' : 'py-20 md:py-28',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
