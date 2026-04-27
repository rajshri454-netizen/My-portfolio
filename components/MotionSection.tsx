'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useMotionMode } from '@/components/MotionModeProvider'

type MotionSectionProps = {
  children: React.ReactNode
  delay?: number
}

export default function MotionSection({ children, delay = 0 }: MotionSectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const { mode } = useMotionMode()

  const offsets = {
    subtle: 18,
    medium: 28,
    high: 38,
  }

  const durations = {
    subtle: 0.45,
    medium: 0.6,
    high: 0.75,
  }

  if (shouldReduceMotion) {
    return <>{children}</>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: offsets[mode] }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: durations[mode], ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}