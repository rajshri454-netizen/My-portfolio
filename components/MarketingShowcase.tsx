'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import ThreeDTilt from '@/components/ThreeDTilt'

export default function MarketingShowcase() {
  const reduceMotion = useReducedMotion()

  const floatAnimation = reduceMotion
    ? {}
    : {
        y: [0, -8, 0],
        transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
      }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <ThreeDTilt>
        <motion.div
          animate={floatAnimation}
          whileHover={reduceMotion ? undefined : { y: -6, scale: 1.01 }}
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'var(--panel)',
            boxShadow: '0 14px 28px rgba(0,0,0,0.16)',
          }}
        >
          <Image
            src="/marketing-campaign.svg"
            alt="Campaign performance dashboard"
            width={1200}
            height={800}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>
      </ThreeDTilt>

      <ThreeDTilt>
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, 7, 0],
                  transition: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.25 },
                }
          }
          whileHover={reduceMotion ? undefined : { y: -6, scale: 1.01 }}
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'var(--panel)',
            boxShadow: '0 14px 28px rgba(0,0,0,0.16)',
          }}
        >
          <Image
            src="/marketing-analytics.svg"
            alt="Marketing analytics growth chart"
            width={1200}
            height={800}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>
      </ThreeDTilt>
    </div>
  )
}
