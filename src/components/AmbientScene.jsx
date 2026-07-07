import { Suspense, useMemo, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

/* ── Procedural flower: five petals + a center, built from primitives ── */
function Flower({ scale = 1, color = '#e7b7c1', center = '#cfa15c' }) {
  const petals = useMemo(() => Array.from({ length: 5 }, (_, i) => i), [])
  return (
    <group scale={scale}>
      {petals.map((i) => (
        <mesh
          key={i}
          position={[Math.cos((i / 5) * Math.PI * 2) * 0.42, Math.sin((i / 5) * Math.PI * 2) * 0.42, 0]}
          rotation={[0, 0, (i / 5) * Math.PI * 2]}
        >
          <sphereGeometry args={[0.32, 12, 12]} />
          <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color={center} roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  )
}

/* ── Procedural heart from two spheres + a cone-ish base via lathe-free trick ── */
function Heart({ scale = 1, color = '#c98a94' }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.3)
    s.bezierCurveTo(0, 0.55, -0.5, 0.55, -0.5, 0.2)
    s.bezierCurveTo(-0.5, -0.15, 0, -0.35, 0, -0.62)
    s.bezierCurveTo(0, -0.35, 0.5, -0.15, 0.5, 0.2)
    s.bezierCurveTo(0.5, 0.55, 0, 0.55, 0, 0.3)
    return s
  }, [])
  const geo = useMemo(
    () => new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4 }),
    [shape]
  )
  return (
    <mesh scale={scale} geometry={geo} rotation={[0, 0, Math.PI]}>
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
    </mesh>
  )
}

function Petal({ color = '#f4d9df' }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.14, 8]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.8} />
    </mesh>
  )
}

/* ── Field of gently floating + slowly rotating items ── */
function Field({ variant, count }) {
  const items = useMemo(() => {
    return Array.from({ length: count }, () => ({
      pos: [(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5.5, (Math.random() - 0.5) * 4 - 1],
      scale: 0.5 + Math.random() * 0.9,
      speed: 0.5 + Math.random() * 0.6,
      floatRange: 0.4 + Math.random() * 0.5,
      rotSpeed: 0.2 + Math.random() * 0.2, // spec: ~0.2 rad/s
    }))
  }, [count])

  return items.map((it, idx) => (
    <Float
      key={idx}
      speed={it.speed}
      floatIntensity={it.floatRange}
      rotationIntensity={0.4}
      position={it.pos}
    >
      <Spin rotSpeed={it.rotSpeed}>
        {variant === 'flowers' && <Flower scale={it.scale} />}
        {variant === 'hearts' && <Heart scale={it.scale * 0.9} />}
        {variant === 'petals' && <Petal />}
      </Spin>
    </Float>
  ))
}

function Spin({ children, rotSpeed }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += rotSpeed * delta
  })
  return <group ref={ref}>{children}</group>
}

/* ── Falling petals for Page 5 background ── */
function FallingPetals({ count = 40 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 4,
        startY: 4 + Math.random() * 4,
        speed: 0.35 + Math.random() * 0.4,
        drift: (Math.random() - 0.5) * 0.6,
        rot: Math.random() * Math.PI,
      })),
    [count]
  )
  const refs = useRef([])

  useFrame((state, delta) => {
    refs.current.forEach((m, i) => {
      if (!m) return
      const it = items[i]
      m.position.y -= it.speed * delta
      m.position.x += Math.sin(state.clock.elapsedTime + i) * 0.002
      m.rotation.z += delta * 0.3
      if (m.position.y < -3.5) {
        m.position.y = it.startY
      }
    })
  })

  return items.map((it, i) => (
    <mesh
      key={i}
      ref={(el) => (refs.current[i] = el)}
      position={[it.x, it.startY, it.z]}
      rotation={[Math.PI / 2, 0, it.rot]}
    >
      <circleGeometry args={[0.09, 8]} />
      <meshStandardMaterial color="#f4d9df" side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
  ))
}

/**
 * variant: 'flowers' | 'hearts' | 'petals-fall' | 'burst'
 * density: lower on mobile for performance
 */
export default function AmbientScene({ variant = 'flowers', density = 'normal', className, burstProgress = 0 }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.matchMedia('(max-width: 720px)').matches)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // allow callers to pass "auto" and fall back to mobile-friendly density
  const resolvedDensity = density === 'auto' ? (isMobile ? 'low' : 'normal') : density
  const count = resolvedDensity === 'low' ? 6 : resolvedDensity === 'high' ? 16 : 10

  // palette support: [primary, accent, accent2]
  // keep prop signature backward-compatible by reading className param only
  // callers may pass `palette` via props in future updates
  const palette = ['#e7b7c1', '#cfa15c', '#c98a94']

  const interactive = true

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        dpr={[1, Math.min(1.6, isMobile ? 1.1 : 1.6)]}
        camera={{ position: [0, 0, isMobile ? 7.5 : 6], fov: isMobile ? 55 : 45 }}
        gl={{ alpha: true, antialias: !isMobile }}
      >
        <ambientLight intensity={0.9} />
        <pointLight position={[3, 3, 4]} intensity={40} color={palette[0]} />
        <pointLight position={[-4, -2, 2]} intensity={20} color={palette[1]} />
        {interactive && !isMobile && <OrbitControls enablePan={false} enableZoom={false} />}
        <Suspense fallback={null}>
          {variant === 'petals-fall' ? (
            <FallingPetals count={resolvedDensity === 'low' ? 20 : 40} />
          ) : variant === 'burst' ? (
            <BurstHeart progress={burstProgress} />
          ) : (
            <Field variant={variant} count={count} />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}

/* ── Page 6: shattered heart assembling into one ── */
function BurstHeart({ progress }) {
  const shards = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        target: [Math.cos((i / 10) * Math.PI * 2) * 0.25, Math.sin((i / 10) * Math.PI * 2) * 0.25 + 0.05, 0],
        origin: [(Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3],
        rotOrigin: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      })),
    []
  )

  return shards.map((s, i) => {
    const t = Math.min(1, Math.max(0, progress))
    const pos = s.origin.map((o, idx) => o + (s.target[idx] - o) * t)
    const rot = s.rotOrigin.map((r) => r * (1 - t))
    return (
      <group key={i} position={pos} rotation={rot}>
        <Heart scale={0.4} />
      </group>
    )
  })
}
