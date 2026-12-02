'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll()
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle warm radial atmosphere that shifts gently as you scroll */}
      <motion.div style={{ y: glowY }} className="absolute -inset-[10%]">
        <div
          className="absolute right-[-10%] top-[-15%] h-[52vh] w-[52vw] rounded-full opacity-50 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-12%] left-[-10%] h-[46vh] w-[46vw] rounded-full opacity-45 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--color-signal-muted) 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Quiet architectural hairline grid */}
      <div
        className="instrument-grid absolute inset-0 opacity-30"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black 15%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black 15%, transparent 100%)',
        }}
      />

      {/* Subtle paper/film grain */}
      <div className="grain-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}
