'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function DataOrbiters() {
  const groupRef = useRef<THREE.Group>(null)

  const orbiters = useMemo(() =>
    Array.from({ length: 16 }, (_, i) => {
      const base = (i / 16) * Math.PI * 2
      const tier = i % 3
      return {
        base,
        radius: 2.0 + tier * 0.30,
        elevation: Math.sin(base * 1.8) * 0.60,
        speed: 0.32 + (i % 5) * 0.10,
        size: i % 5 === 0 ? 0.065 : 0.038,
        color: i % 4 === 0 ? '#22D3EE' : i % 3 === 0 ? '#C4B5FD' : '#A78BFA',
      }
    }), [])

  useFrame(({ clock: { elapsedTime: t } }) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, i) => {
      const o = orbiters[i]
      const angle = o.base + t * o.speed
      child.position.x = Math.cos(angle) * o.radius
      child.position.y = o.elevation + Math.sin(t * 0.32 + i * 0.65) * 0.20
      child.position.z = Math.sin(angle) * o.radius
    })
  })

  return (
    <group ref={groupRef}>
      {orbiters.map((o, i) => (
        <mesh key={i} position={[o.radius, o.elevation, 0]}>
          <sphereGeometry args={[o.size, 6, 6]} />
          <meshBasicMaterial color={o.color} transparent opacity={0.80} />
        </mesh>
      ))}
    </group>
  )
}

function VioletCrystal() {
  const outerRef = useRef<THREE.Mesh>(null)
  const midRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock: { elapsedTime: t } }) => {
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.12
      outerRef.current.rotation.x = Math.sin(t * 0.09) * 0.28
      outerRef.current.rotation.z = Math.cos(t * 0.07) * 0.12
    }
    if (midRef.current) {
      midRef.current.rotation.y = -t * 0.18
      midRef.current.rotation.z = t * 0.12
      midRef.current.rotation.x = Math.cos(t * 0.14) * 0.16
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.32
      innerRef.current.rotation.x = -t * 0.22
      innerRef.current.rotation.z = Math.sin(t * 0.26) * 0.18
    }
    if (coreRef.current) {
      const p = 0.75 + Math.sin(t * 2.4) * 0.25
      coreRef.current.scale.setScalar(p)
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.38) * 0.50
      ring1Ref.current.rotation.y = t * 0.28
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI / 5 + Math.cos(t * 0.26) * 0.35
      ring2Ref.current.rotation.z = t * 0.21
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.16
      ring3Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.20) * 0.36
    }
  })

  return (
    <>
      {/* Outer icosahedron — violet wireframe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.88, 1]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.38} />
      </mesh>

      {/* Mid dodecahedron — indigo */}
      <mesh ref={midRef}>
        <dodecahedronGeometry args={[1.26, 0]} />
        <meshBasicMaterial color="#6366F1" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Inner octahedron — bright violet */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshBasicMaterial color="#A78BFA" wireframe transparent opacity={0.78} />
      </mesh>

      {/* Pulsing core — white */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color="#EDE9FE" transparent opacity={0.95} />
      </mesh>

      {/* Core glow halo */}
      <mesh>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.08} />
      </mesh>

      {/* Ring 1 — violet */}
      <mesh ref={ring1Ref} scale={2.70}>
        <torusGeometry args={[1, 0.011, 16, 128]} />
        <meshBasicMaterial color="#A78BFA" transparent opacity={0.52} />
      </mesh>

      {/* Ring 2 — blue */}
      <mesh ref={ring2Ref} scale={3.40}>
        <torusGeometry args={[1, 0.008, 16, 128]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.30} />
      </mesh>

      {/* Ring 3 — cyan accent */}
      <mesh ref={ring3Ref} scale={2.10}>
        <torusGeometry args={[1, 0.007, 16, 100]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.20} />
      </mesh>

      {/* Orbiting data particles */}
      <DataOrbiters />
    </>
  )
}

export function Avatar3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.12} />
      <pointLight position={[4, 4, 4]} intensity={2.8} color="#8B5CF6" />
      <pointLight position={[-4, -3, -4]} intensity={1.4} color="#6366F1" />
      <pointLight position={[0, -5, 2]} intensity={0.70} color="#A78BFA" />
      <pointLight position={[3, -2, -3]} intensity={0.50} color="#60A5FA" />
      <VioletCrystal />
    </Canvas>
  )
}
