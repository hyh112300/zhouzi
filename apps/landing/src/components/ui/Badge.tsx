'use client'

import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'muted' | 'skill' | 'signal' | 'mono'
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors',
        {
          default: 'bg-text-primary/5 text-text-secondary border border-border',
          accent: 'bg-accent-muted text-accent border border-accent/25',
          muted: 'bg-bg-surface/60 text-text-secondary border border-border',
          skill: 'bg-bg-surface/80 text-text-primary border border-border hover:border-accent/50',
          signal: 'bg-signal-muted text-signal border border-signal/30',
          mono: 'font-mono text-[11px] tracking-wider bg-text-primary/[0.04] text-text-secondary border border-border',
        }[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
