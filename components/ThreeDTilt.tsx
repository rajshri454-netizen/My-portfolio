'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'

type ThreeDTiltProps = {
  children: React.ReactNode
  maxTilt?: number
}

export default function ThreeDTilt({ children, maxTilt = 10 }: ThreeDTiltProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()
  const { mode } = useMotionMode()

  const tiltScale = {
    subtle: 0.65,
    medium: 1,
    high: 1.35,
  }

  const hoverScale = {
    subtle: 1.01,
    medium: 1.02,
    high: 1.03,
  }

  const motionTilt = maxTilt * tiltScale[mode]

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [motionTilt, -motionTilt]), {
    stiffness: 220,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-motionTilt, motionTilt]), {
    stiffness: 220,
    damping: 24,
  })

  if (shouldReduceMotion) {
    return <div>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1100px',
      }}
      whileHover={{ scale: hoverScale[mode] }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      onMouseMove={(event) => {
        if (!ref.current) {
          return
        }

        const rect = ref.current.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        pointerX.set(x)
        pointerY.set(y)
      }}
      onMouseLeave={() => {
        pointerX.set(0)
        pointerY.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
