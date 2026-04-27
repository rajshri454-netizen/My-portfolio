'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'

const particles = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: 4 + ((index * 97) % 90),
  size: 4 + (index % 4) * 2,
  duration: 11 + (index % 6),
  delay: (index % 5) * 0.8,
}))

export default function BackgroundParticles() {
  const [mounted, setMounted] = useState(false)
  const reduceMotion = useReducedMotion()
  const { mode } = useMotionMode()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const counts = {
    subtle: 10,
    medium: 16,
    high: 22,
  }

  const drift = {
    subtle: 8,
    medium: 16,
    high: 24,
  }

  const visibleParticles = particles.slice(0, counts[mode])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: -1,
        overflow: 'hidden',
      }}
    >
      {visibleParticles.map((particle) => (
        <motion.span
          key={particle.id}
          style={{
            position: 'absolute',
            left: `${particle.left}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '9999px',
            background: particle.id % 2 === 0 ? 'rgba(124, 106, 247, 0.4)' : 'rgba(59, 199, 255, 0.34)',
            filter: 'blur(0.4px)',
          }}
          initial={{ y: '110vh', opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.25, y: `${20 + particle.id}%` }
              : {
                  y: '-15vh',
                  opacity: [0, 0.55, 0],
                    x: [0, particle.id % 2 === 0 ? drift[mode] : -drift[mode], 0],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: particle.delay,
                }
          }
        />
      ))}
    </div>
  )
}
