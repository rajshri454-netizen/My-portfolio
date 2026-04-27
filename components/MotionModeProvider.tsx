'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type MotionMode = 'subtle' | 'medium' | 'high'

type MotionModeContextValue = {
  mode: MotionMode
  setMode: (mode: MotionMode) => void
}

const MotionModeContext = createContext<MotionModeContextValue | null>(null)
const STORAGE_KEY = 'motion-mode'

const defaultMode: MotionMode = 'medium'

function isMotionMode(value: string | null): value is MotionMode {
  return value === 'subtle' || value === 'medium' || value === 'high'
}

export function MotionModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<MotionMode>(() => {
    if (typeof window === 'undefined') {
      return defaultMode
    }

    const savedMode = localStorage.getItem(STORAGE_KEY)
    return isMotionMode(savedMode) ? savedMode : defaultMode
  })

  useEffect(() => {
    document.documentElement.dataset.motion = mode
    localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      setMode: setModeState,
    }),
    [mode]
  )

  return <MotionModeContext.Provider value={value}>{children}</MotionModeContext.Provider>
}

export function useMotionMode() {
  const context = useContext(MotionModeContext)
  if (!context) {
    return {
      mode: defaultMode,
      setMode: () => {},
    }
  }

  return context
}

export function cycleMotionMode(currentMode: MotionMode): MotionMode {
  if (currentMode === 'subtle') {
    return 'medium'
  }

  if (currentMode === 'medium') {
    return 'high'
  }

  return 'subtle'
}

export type { MotionMode }
