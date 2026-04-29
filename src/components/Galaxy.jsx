/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

/* eslint-disable react-hooks/refs */

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useState, useEffect } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '../hooks/useIsMobile'

const GALAXY_TYPES = {
  SPIRAL: 'spiral',
  BARRED: 'barred',
  ELLIPTICAL: 'elliptical',
  LENTICULAR: 'lenticular',
  IRREGULAR: 'irregular'
}

const GALAXY_TYPE_LIST = Object.values(GALAXY_TYPES)

const VisibilityFrameLoop = () => {
  const { invalidate, set } = useThree()
  useEffect(() => {
    const handler = () => {
      if (document.hidden) set({ frameloop: 'never' })
      else { set({ frameloop: 'always' }); invalidate() }
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [invalidate, set])
  return null
}

// ── Background star field (sparse, far) ──────────────────
const buildBackgroundStars = (count, radius) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = radius * (0.7 + Math.random() * 0.3)
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi)
    const grey = 0.4 + Math.random() * 0.4
    colors[i * 3] = grey
    colors[i * 3 + 1] = grey
    colors[i * 3 + 2] = grey * (0.9 + Math.random() * 0.2)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geo
}

const BackgroundStars = ({ count = 1500, radius = 300 }) => {
  const ref = useRef(null)
  if (ref.current === null) ref.current = buildBackgroundStars(count, radius)
  useEffect(() => {
    const geo = ref.current
    return () => geo?.dispose()
  }, [])
  return (
    <points geometry={ref.current}>
      <pointsMaterial size={0.12} vertexColors transparent sizeAttenuation depthWrite={false} opacity={0.7} />
    </points>
  )
}

// ── Galaxy generators ────────────────────────────────────
// Each returns { positions, colors, sizes } typed arrays for a Points geometry.

const lerpColor = (a, b, t) => new THREE.Color(
  a.r + (b.r - a.r) * t,
  a.g + (b.g - a.g) * t,
  a.b + (b.b - a.b) * t
)

const CORE_COLOR = new THREE.Color('#ffd9a0') // warm yellow-orange (old stars)
const ARM_COLOR = new THREE.Color('#a0c4ff') // cool blue-white (young stars)
const DUST_COLOR = new THREE.Color('#3a1e10') // dark brown (dust lanes)
const ELLIPTICAL_INNER = new THREE.Color('#ffd58a')
const ELLIPTICAL_OUTER = new THREE.Color('#c87850')
const IRREGULAR_HOT = new THREE.Color('#9ec5ff')
const IRREGULAR_PINK = new THREE.Color('#ff9ec5')

// Spiral arm distribution: explicit angular sweep + radial growth (more visible curve than log)
const buildSpiral = ({
  count,
  arms = 2,
  twist = 4.5,        // total radians swept from inner to outer along an arm
  radius = 14,
  thickness = 0.5,
  barred = false,
  barLength = 0
}) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  // Population mix
  const corePct = 0.30  // dense bulge
  const barPct = barred ? 0.10 : 0
  const armPct = 1 - corePct - barPct

  for (let i = 0; i < count; i++) {
    const roll = Math.random()
    const isCore = roll < corePct
    const isBar = !isCore && roll < corePct + barPct
    const isDust = !isCore && !isBar && Math.random() < 0.10

    let x, y, z, color, size

    if (isCore) {
      // Dense central bulge — strong concentration toward center
      const r = radius * 0.22 * Math.pow(Math.random(), 2.0)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      x = r * Math.sin(phi) * Math.cos(theta)
      z = r * Math.sin(phi) * Math.sin(theta)
      y = r * Math.cos(phi) * 0.55
      const t = r / (radius * 0.22)
      // Bulge: warm yellow-orange, slightly fading outward
      color = lerpColor(new THREE.Color('#ffe5b8'), CORE_COLOR, t)
      size = 0.13 + Math.random() * 0.08
    } else if (isBar) {
      // Bar: straight rectangle along X axis
      const t = (Math.random() - 0.5) * 2
      x = t * barLength
      y = (Math.random() - 0.5) * thickness * 1.0
      z = (Math.random() - 0.5) * radius * 0.10
      color = lerpColor(CORE_COLOR, new THREE.Color('#ffc878'), Math.abs(t))
      size = 0.10 + Math.random() * 0.06
    } else {
      // Spiral arm
      const armIdx = Math.floor(Math.random() * arms)
      // t in [0, 1] along the arm, biased outward so arms have visible reach
      const t = Math.pow(Math.random(), 0.55)
      const innerR = barred ? barLength * 0.85 : radius * 0.12
      const r = innerR + t * (radius - innerR)
      // Angular sweep grows linearly with t — keeps a visible spiral curve at all radii
      const baseTheta = (armIdx / arms) * Math.PI * 2
      const sweep = twist * t
      // Random spread perpendicular to the arm centerline (thicker arms inward, thinner outward)
      const spreadAngular = 0.55 * (1 - t * 0.4)
      const offset = (Math.random() - 0.5) * spreadAngular
      const finalTheta = baseTheta + sweep + offset
      x = Math.cos(finalTheta) * r
      z = Math.sin(finalTheta) * r
      // Disk thickness — thinner at outer edge
      y = (Math.random() - 0.5) * thickness * (1 - t * 0.5)
      if (isDust) {
        color = DUST_COLOR.clone()
        size = 0.07 + Math.random() * 0.04
      } else {
        // Inner half: warm core color. Outer half: blue arm color.
        const colorT = Math.min(1, Math.max(0, (t - 0.15) / 0.55))
        color = lerpColor(CORE_COLOR, ARM_COLOR, colorT)
        // Sprinkle of hot blue stars in outer arms
        if (t > 0.3 && Math.random() < 0.10) color = new THREE.Color('#dde9ff')
        // Pink HII star-forming regions
        if (t > 0.2 && Math.random() < 0.025) color = new THREE.Color('#ffb3c8')
        size = 0.07 + Math.random() * 0.05
      }
    }

    const fade = 0.7 + Math.random() * 0.3
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    colors[i * 3] = color.r * fade
    colors[i * 3 + 1] = color.g * fade
    colors[i * 3 + 2] = color.b * fade
    sizes[i] = size
  }

  return { positions, colors, sizes }
}

// Elliptical: anisotropic gaussian, no arms
const buildElliptical = ({ count, axisRatio = 0.7, radius = 10 }) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    // Uniform in unit ball, then scale
    let x, y, z, l
    do {
      x = (Math.random() * 2 - 1)
      y = (Math.random() * 2 - 1)
      z = (Math.random() * 2 - 1)
      l = x * x + y * y + z * z
    } while (l > 1)
    // Bias toward center (gaussian-ish via squaring)
    const bias = Math.pow(Math.sqrt(l), 0.7)
    const norm = bias / Math.max(Math.sqrt(l), 1e-6)
    x *= norm * radius
    y *= norm * radius * axisRatio
    z *= norm * radius
    const r = Math.sqrt(x * x + y * y + z * z) / radius
    const color = lerpColor(ELLIPTICAL_INNER, ELLIPTICAL_OUTER, Math.min(1, r * 1.1))
    const fade = 0.5 + Math.random() * 0.5
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    colors[i * 3] = color.r * fade
    colors[i * 3 + 1] = color.g * fade
    colors[i * 3 + 2] = color.b * fade
    sizes[i] = 0.05 + Math.random() * 0.05
  }
  return { positions, colors, sizes }
}

// Lenticular: thin disk + prominent bulge, no arms
const buildLenticular = ({ count, radius = 12, thickness = 0.45 }) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const isBulge = Math.random() < 0.35
    let x, y, z, color, size
    if (isBulge) {
      const r = radius * 0.25 * Math.pow(Math.random(), 1.6)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      x = r * Math.sin(phi) * Math.cos(theta)
      z = r * Math.sin(phi) * Math.sin(theta)
      y = r * Math.cos(phi) * 0.7
      color = CORE_COLOR.clone()
      size = 0.09 + Math.random() * 0.05
    } else {
      const t = Math.pow(Math.random(), 0.6)
      const r = t * radius
      const theta = Math.random() * Math.PI * 2
      x = Math.cos(theta) * r
      z = Math.sin(theta) * r
      y = (Math.random() - 0.5) * thickness * (1 - t * 0.7)
      color = lerpColor(CORE_COLOR, new THREE.Color('#e8b878'), t)
      size = 0.05 + Math.random() * 0.04
    }
    const fade = 0.55 + Math.random() * 0.45
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    colors[i * 3] = color.r * fade
    colors[i * 3 + 1] = color.g * fade
    colors[i * 3 + 2] = color.b * fade
    sizes[i] = size
  }
  return { positions, colors, sizes }
}

// Irregular: 3-5 perlin-ish clusters, asymmetric, lots of star formation
const buildIrregular = ({ count, radius = 11 }) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  // Generate cluster centers asymmetrically
  const clusterCount = 3 + Math.floor(Math.random() * 3)
  const clusters = []
  for (let c = 0; c < clusterCount; c++) {
    const theta = Math.random() * Math.PI * 2
    const r = radius * (0.2 + Math.random() * 0.7)
    clusters.push({
      x: Math.cos(theta) * r,
      y: (Math.random() - 0.5) * radius * 0.4,
      z: Math.sin(theta) * r,
      sigma: radius * (0.18 + Math.random() * 0.22),
      weight: 0.4 + Math.random() * 0.6
    })
  }
  const totalWeight = clusters.reduce((s, c) => s + c.weight, 0)

  for (let i = 0; i < count; i++) {
    // Pick cluster by weight
    let pick = Math.random() * totalWeight
    let cluster = clusters[0]
    for (const c of clusters) { pick -= c.weight; if (pick <= 0) { cluster = c; break } }
    // Gaussian around cluster center (Box-Muller)
    const u1 = Math.random() || 0.0001
    const u2 = Math.random()
    const mag = Math.sqrt(-2 * Math.log(u1))
    const dx = mag * Math.cos(2 * Math.PI * u2) * cluster.sigma
    const dy = mag * Math.sin(2 * Math.PI * u2) * cluster.sigma * 0.45
    const dz = (Math.random() - 0.5) * cluster.sigma * 1.6
    const x = cluster.x + dx
    const y = cluster.y + dy
    const z = cluster.z + dz
    let color
    const roll = Math.random()
    if (roll < 0.55) color = IRREGULAR_HOT.clone()
    else if (roll < 0.75) color = new THREE.Color('#ffffff')
    else if (roll < 0.92) color = lerpColor(IRREGULAR_HOT, CORE_COLOR, Math.random())
    else color = IRREGULAR_PINK.clone()
    const fade = 0.55 + Math.random() * 0.45
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    colors[i * 3] = color.r * fade
    colors[i * 3 + 1] = color.g * fade
    colors[i * 3 + 2] = color.b * fade
    sizes[i] = 0.05 + Math.random() * 0.06
  }
  return { positions, colors, sizes }
}

const buildGalaxyParticles = (type, isMobile) => {
  const baseCount = isMobile ? 6000 : 12000
  switch (type) {
    case GALAXY_TYPES.SPIRAL:
      return buildSpiral({
        count: baseCount,
        arms: 2 + (Math.random() < 0.5 ? 0 : Math.random() < 0.5 ? 1 : 2), // 2-4 arms
        twist: 3.5 + Math.random() * 2.0, // 3.5-5.5 radians of sweep
        radius: 14,
        thickness: 0.45,
        barred: false
      })
    case GALAXY_TYPES.BARRED:
      return buildSpiral({
        count: baseCount,
        arms: 2,
        twist: 3.0 + Math.random() * 1.5,
        radius: 14,
        thickness: 0.45,
        barred: true,
        barLength: 4 + Math.random() * 1.5
      })
    case GALAXY_TYPES.ELLIPTICAL:
      return buildElliptical({
        count: Math.floor(baseCount * 0.85),
        axisRatio: 0.4 + Math.random() * 0.55,
        radius: 11
      })
    case GALAXY_TYPES.LENTICULAR:
      return buildLenticular({
        count: Math.floor(baseCount * 0.9),
        radius: 12,
        thickness: 0.45
      })
    case GALAXY_TYPES.IRREGULAR:
      return buildIrregular({
        count: Math.floor(baseCount * 0.85),
        radius: 11
      })
    default:
      return buildSpiral({ count: baseCount, arms: 2, pitch: 0.25, radius: 14, thickness: 0.55, barred: false })
  }
}

// Pick a random galaxy type with realistic Hubble distribution
const pickRandomGalaxyType = () => {
  const r = Math.random()
  // 35% spiral, 25% barred, 15% elliptical, 10% lenticular, 15% irregular
  if (r < 0.35) return GALAXY_TYPES.SPIRAL
  if (r < 0.60) return GALAXY_TYPES.BARRED
  if (r < 0.75) return GALAXY_TYPES.ELLIPTICAL
  if (r < 0.85) return GALAXY_TYPES.LENTICULAR
  return GALAXY_TYPES.IRREGULAR
}

// ── Galaxy points renderer ───────────────────────────────
const GalaxyPoints = ({ type, regenerateKey }) => {
  const isMobile = useIsMobile()
  const groupRef = useRef()
  const dataRef = useRef(null)

  // Build (or rebuild on regenerate)
  const data = useMemo(() => buildGalaxyParticles(type, isMobile), [type, regenerateKey, isMobile])

  useEffect(() => {
    dataRef.current = data
    return () => {
      // dispose previous
    }
  }, [data])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(data.positions, 3))
    g.setAttribute('color', new THREE.BufferAttribute(data.colors, 3))
    return g
  }, [data])

  useEffect(() => {
    return () => geo.dispose()
  }, [geo])

  // Slow rotation around Y axis with a moderate viewing tilt
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.025
      if (type === GALAXY_TYPES.SPIRAL || type === GALAXY_TYPES.BARRED || type === GALAXY_TYPES.LENTICULAR) {
        groupRef.current.rotation.x = -0.32 + Math.sin(t * 0.05) * 0.015
      } else if (type === GALAXY_TYPES.ELLIPTICAL) {
        groupRef.current.rotation.x = -0.18
      } else {
        groupRef.current.rotation.x = -0.28
      }
    }
  })

  return (
    <group ref={groupRef}>
      <points geometry={geo}>
        <pointsMaterial
          size={0.13}
          vertexColors
          transparent
          opacity={1}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

// Bright central glow — three nested transparent spheres for a soft bloom feel
const CoreGlow = ({ type }) => {
  if (type === GALAXY_TYPES.IRREGULAR) return null
  const baseRadius = type === GALAXY_TYPES.ELLIPTICAL ? 5.0 :
                     type === GALAXY_TYPES.LENTICULAR ? 3.8 : 3.2
  const color = type === GALAXY_TYPES.ELLIPTICAL ? '#ffb87a' : '#ffe0a0'
  return (
    <group>
      <mesh>
        <sphereGeometry args={[baseRadius * 0.4, 24, 24]} />
        <meshBasicMaterial
          color={'#ffffff'}
          transparent
          opacity={0.20}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[baseRadius * 0.7, 24, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[baseRadius * 1.2, 24, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.07}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

// ── Main component ───────────────────────────────────────
function Galaxy({ galaxyType = null, onReady } = {}) {
  const isMobile = useIsMobile()
  const [selectedType, setSelectedType] = useState(galaxyType || pickRandomGalaxyType())
  const [regenerateKey, setRegenerateKey] = useState(0)

  useEffect(() => {
    if (!onReady) return
    onReady({
      regenerate: () => {
        setSelectedType(pickRandomGalaxyType())
        setRegenerateKey(k => k + 1)
      },
      setGalaxyType: (type) => {
        if (type === null || type === 'random') {
          setSelectedType(pickRandomGalaxyType())
          setRegenerateKey(k => k + 1)
          return true
        }
        if (!GALAXY_TYPE_LIST.includes(type)) return false
        setSelectedType(type)
        setRegenerateKey(k => k + 1)
        return true
      },
      getGalaxyType: () => selectedType,
      // No-ops to keep API surface compatible with SolarSystem callers
      setSystemType: () => false,
      spawnComet: () => {},
      getSystemType: () => null,
      getPlanetCount: () => 0
    })
  }, [onReady, selectedType])

  // Camera framing: galaxy fills the viewport at zoom~30
  const zoom = isMobile ? 22 : 30

  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas
        key={`galaxy_canvas_${selectedType}_${regenerateKey}`}
        orthographic
        dpr={isMobile ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, 8, 22], zoom, near: 0.1, far: 500 }}
        gl={{ clearColor: '#000000', antialias: !isMobile, powerPreference: 'high-performance' }}
      >
        <VisibilityFrameLoop />
        <ambientLight intensity={0.4} />
        <BackgroundStars count={isMobile ? 800 : 1500} radius={120} />
        <CoreGlow type={selectedType} />
        <GalaxyPoints type={selectedType} regenerateKey={regenerateKey} />
      </Canvas>
    </div>
  )
}

export default Galaxy
