'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMousePosition } from '@/hooks/useMousePosition'

function PhosphorParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const mouse = useMousePosition()

  const { positions, colors, sizes } = useMemo(() => {
    const count = 1200
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 70
      positions[i * 3 + 1] = (Math.random() - 0.5) * 70
      positions[i * 3 + 2] = (Math.random() - 0.5) * 35

      // Phosphor green palette — bright core → dim outer
      const brightness = 0.3 + Math.random() * 0.7
      colors[i * 3] = 0
      colors[i * 3 + 1] = brightness
      colors[i * 3 + 2] = brightness * 0.25

      sizes[i] = Math.random() > 0.85 ? 0.18 : 0.07
    }

    return { positions, colors, sizes }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime
    pointsRef.current.rotation.y = t * 0.015 + mouse.normalizedX * 0.08
    pointsRef.current.rotation.x = t * 0.008 + mouse.normalizedY * 0.05
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 opacity-80">
      <Canvas
        camera={{ position: [0, 0, 32], fov: 60, near: 0.1, far: 200 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <PhosphorParticles />
      </Canvas>
    </div>
  )
}
