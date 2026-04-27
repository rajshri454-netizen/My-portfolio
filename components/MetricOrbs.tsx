'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { useMotionMode, type MotionMode } from '@/components/MotionModeProvider'

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 4, 4]} intensity={1.2} color="#86a1ff" />
      <pointLight position={[1, -2, 2]} intensity={0.7} color="#64c7ff" />
    </>
  )
}

function BarChartObject() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.position.x = 3
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.55) * 0.15
    groupRef.current.rotation.y += 0.005
  })

  const barHeights = [0.8, 1.15, 1.5, 1.95, 2.4]

  return (
    <group ref={groupRef} position={[3, 0, 0]}>
      {barHeights.map((height, index) => {
        const x = -1.44 + index * 0.72
        const color = new THREE.Color().lerpColors(
          new THREE.Color('#5bc6ff'),
          new THREE.Color('#8a7bff'),
          index / (barHeights.length - 1)
        )

        return (
          <mesh key={height} position={[x, -0.85 + height / 2, 0]}>
            <boxGeometry args={[0.48, height, 0.48]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.26}
              roughness={0.22}
              metalness={0.38}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default function MetricOrbs() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 10], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <SceneLights />
          <BarChartObject />
        </Suspense>
      </Canvas>
    </div>
  )
}

function SkillCube({ label, position, mode }: { label: string; position: [number, number, number]; mode: MotionMode }) {
  const ref = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!ref.current) {
      return
    }

    const floatAmp = mode === 'high' ? 0.28 : mode === 'medium' ? 0.2 : 0.14
    const t = state.clock.getElapsedTime()
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * floatAmp
    ref.current.rotation.x += delta * (mode === 'high' ? 0.35 : mode === 'medium' ? 0.26 : 0.18)
    ref.current.rotation.y += delta * (mode === 'high' ? 0.42 : mode === 'medium' ? 0.32 : 0.22)
  })

  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial
          color="#101a3a"
          emissive="#7b74ff"
          emissiveIntensity={0.18}
          roughness={0.45}
          metalness={0.2}
          transparent
          opacity={0.86}
        />
      </mesh>

      <Text position={[0, 0, 0.29]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
      <Text position={[0, 0, -0.29]} rotation={[0, Math.PI, 0]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
      <Text position={[0.29, 0, 0]} rotation={[0, Math.PI / 2, 0]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
      <Text position={[-0.29, 0, 0]} rotation={[0, -Math.PI / 2, 0]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
      <Text position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
      <Text position={[0, -0.29, 0]} rotation={[Math.PI / 2, 0, 0]} fontSize={0.08} color="#dbe7ff" anchorX="center" anchorY="middle">{label}</Text>
    </group>
  )
}

export function SkillCubesBackground() {
  const { mode } = useMotionMode()

  const cubes: Array<{ label: string; position: [number, number, number] }> = [
    { label: 'SEO', position: [-2.5, 0.8, -0.8] },
    { label: 'SemRush', position: [2.6, 1.1, -0.6] },
    { label: 'Analytics', position: [-1.4, -1.1, -0.7] },
    { label: 'Ads', position: [1.2, -1.3, -0.9] },
    { label: 'Content', position: [3.3, -0.2, -1.1] },
  ]

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 5], fov: 44 }} gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <SceneLights />
          {cubes.map((cube) => (
            <SkillCube key={`${cube.label}-${cube.position[0]}`} label={cube.label} position={cube.position} mode={mode} />
          ))}
        </Suspense>
      </Canvas>
    </div>
  )
}
export function AboutStatCards3D() {
  const cards = [
    { value: '2+', label: 'Years Experience' },
    { value: '4', label: 'Companies Worked' },
    { value: '6', label: 'Certifications' },
    { value: '∞', label: 'Curiosity' },
  ]

  return (
    <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
      {cards.map((card) => (
        <div
          key={card.label}
          style={{
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: '#2d2b8f',
            boxShadow: '0 8px 32px rgba(45, 43, 143, 0.4)',
            padding: '1.25rem 1rem',
            minHeight: '138px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#ffffff', fontSize: '2.2rem', fontWeight: 800, lineHeight: 1 }}>
            {card.value}
          </div>
          <div style={{ marginTop: '0.5rem', color: '#a8a8d8', fontFamily: 'monospace', fontSize: '0.8rem', lineHeight: 1.3 }}>
            {card.label}
          </div>
        </div>
      ))}
    </div>
  )
}
