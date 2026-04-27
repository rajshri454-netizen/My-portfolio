'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'A' || target.tagName === 'BUTTON') {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        animate={{ x: position.x - 6, y: position.y - 6 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '12px', height: '12px',
          borderRadius: '50%',
          backgroundColor: '#2d2b8f',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />

      {/* Outer ring */}
      <motion.div
        animate={{
          x: position.x - (isHovering ? 24 : 16),
          y: position.y - (isHovering ? 24 : 16),
          width: isHovering ? '48px' : '32px',
          height: isHovering ? '48px' : '32px',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          borderRadius: '50%',
          border: '1.5px solid #7c6af7',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: 0.6,
        }}
      />
    </>
  )
}