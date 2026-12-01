'use client'

import { useEffect } from 'react'

/**
 * 兜底阻止 iOS Safari 忽略 viewport user-scalable=no 时的双指捏合缩放与手势缩放，
 * 同时保留单指正常滚动与交互体验。
 */
export function MobileZoomGuard() {
  useEffect(() => {
    const preventPinch = (event: TouchEvent) => {
      if (event.touches.length > 1) {
        event.preventDefault()
      }
    }

    const preventGesture = (event: Event) => {
      event.preventDefault()
    }

    document.addEventListener('touchstart', preventPinch, { passive: false })
    document.addEventListener('gesturestart', preventGesture, { passive: false })

    return () => {
      document.removeEventListener('touchstart', preventPinch)
      document.removeEventListener('gesturestart', preventGesture)
    }
  }, [])

  return null
}
