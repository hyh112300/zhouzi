'use client'

import type { ReactElement, ReactNode } from 'react'
import { cloneElement, forwardRef, isValidElement } from 'react'
import { cn } from '@/lib/utils'

interface SlotProps {
  children: ReactNode
  className?: string
  [key: string]: unknown
}

/**
 * Radix-inspired Slot component for polymorphic components.
 * Merges props, className, and event handlers onto a single child element.
 */
const Slot = forwardRef<HTMLElement, SlotProps>(({ children, className, ...props }, ref) => {
  if (!isValidElement(children)) {
    return null
  }

  const child = children as ReactElement<Record<string, unknown>>
  const mergedClassName = cn(
    typeof child.props.className === 'string' ? child.props.className : undefined,
    typeof className === 'string' ? className : undefined,
  )

  return cloneElement(child, {
    ...props,
    className: mergedClassName || undefined,
    ref,
  })
})

Slot.displayName = 'Slot'
export { Slot }
export type { SlotProps }
