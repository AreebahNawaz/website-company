import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

function WireShell({ radius, detail, color, speed, opacity = 1, reduced }) {
  const ref = useRef()
  const geometry = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(radius, detail)
    return new THREE.EdgesGeometry(base)
  }, [radius, detail])

  useFrame((_, delta) => {
    if (reduced || !ref.current) return
    ref.current.rotation.y += delta * speed
    ref.current.rotation.x += delta * speed * 0.35
  })

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} linewidth={1.5} />
    </lineSegments>
  )
}

function Core({ pointer, reduced }) {
  const group = useRef()

  useFrame(() => {
    if (!group.current) return
    if (reduced) {
      group.current.rotation.x = 0
      group.current.rotation.y = 0
      return
    }
    const targetX = pointer.current.y * 0.18
    const targetY = pointer.current.x * 0.25
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05
  })

  return (
    <group ref={group}>
      {/* Outer crimson shell */}
      <WireShell radius={2.8} detail={1} color="#C8102E" speed={0.06} opacity={0.7} reduced={reduced} />
      {/* Middle navy shell */}
      <WireShell radius={1.9} detail={1} color="#1B3A6B" speed={-0.09} opacity={0.5} reduced={reduced} />
      {/* Inner white shell */}
      <WireShell radius={1.1} detail={0} color="#E8EEF5" speed={0.12} opacity={0.35} reduced={reduced} />
      {/* Core crimson sphere */}
      <mesh>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial color="#C8102E" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

export default function NetworkCore({ className = '' }) {
  const pointer = useRef({ x: 0, y: 0 })
  const reduced = useReducedMotion()

  const handlePointerMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: ((e.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: ((e.clientY - bounds.top) / bounds.height) * 2 - 1,
    }
  }

  return (
    <div className={className} onPointerMove={handlePointerMove} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} color="#E8EEF5" />
        <pointLight position={[-3, -3, -2]} intensity={0.3} color="#C8102E" />
        <Core pointer={pointer} reduced={reduced} />
        {!reduced && (
          <Sparkles count={50} scale={7} size={1.2} speed={0.15} color="#7A8FA8" opacity={0.25} />
        )}
      </Canvas>
    </div>
  )
}
