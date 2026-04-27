'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    mass: 0.2,
  })

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        right: '1rem',
        top: '18%',
        width: '4px',
        height: '64vh',
        borderRadius: '9999px',
        background: 'rgba(255, 255, 255, 0.09)',
        overflow: 'hidden',
        zIndex: 110,
      }}
    >
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          scaleY,
          transformOrigin: 'top',
          background: 'linear-gradient(180deg, var(--accent), rgba(59, 199, 255, 0.95))',
        }}
      />
    </div>
  )
}
