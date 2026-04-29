/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

/* eslint-disable react-hooks/purity, react-hooks/refs, react-hooks/immutability, react-hooks/set-state-in-effect */
// React-three-fiber scenes mutate Three.js objects directly via useFrame and refs;
// these mutations are intentional and orthogonal to React's render purity rules.

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, forwardRef, useMemo, useState, useCallback, useEffect } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '../hooks/useIsMobile'

// Pause the render loop when the tab is hidden (saves CPU/battery, no visible regression)
const VisibilityFrameLoop = () => {
  const { invalidate, set, gl } = useThree()
  useEffect(() => {
    const handler = () => {
      if (document.hidden) {
        set({ frameloop: 'never' })
      } else {
        set({ frameloop: 'always' })
        invalidate()
      }
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [invalidate, set, gl])
  return null
}

// Star system types
const SYSTEM_TYPES = {
  SINGLE: 'single',
  BINARY: 'binary',
  TERTIARY: 'tertiary'
}



// Comet spawner helper component — passes scene-clock elapsed seconds
const CometSpawner = ({ onCheck }) => {
  useFrame((state) => {
    onCheck(state.clock.getElapsedTime())
  })
  return null
}

// Enhanced comet component — head as group, trail via Points buffer with ring-buffer particles
const MAX_COMET_PARTICLES = 80
const COMET_PARTICLE_LIFE = 2.0
const COMET_PARTICLE_INTERVAL = 0.05

const buildCometState = () => {
  const positions = new Float32Array(MAX_COMET_PARTICLES * 3)
  const colors = new Float32Array(MAX_COMET_PARTICLES * 3)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geo.setDrawRange(0, 0)
  return {
    geometry: geo,
    positions,
    colors,
    velocities: new Float32Array(MAX_COMET_PARTICLES * 3),
    birthTimes: new Float32Array(MAX_COMET_PARTICLES),
    alive: new Uint8Array(MAX_COMET_PARTICLES),
    nextSlot: 0
  }
}

const Comet = ({ startPosition, endPosition, duration, onComplete }) => {
  const groupRef = useRef()
  const headMaterialRef = useRef()
  const coreMaterialRef = useRef()
  const startTime = useRef(null)
  const lastParticleTime = useRef(0)
  const completedRef = useRef(false)
  const cometStateRef = useRef(null)
  // Lazy init pattern (react.dev/reference/react/useRef#avoiding-recreating-the-ref-contents)
  if (cometStateRef.current === null) cometStateRef.current = buildCometState()
  const trailGeometry = cometStateRef.current.geometry

  useEffect(() => {
    const stateAtMount = cometStateRef.current
    return () => stateAtMount?.geometry.dispose()
  }, [])

  useFrame((state) => {
    if (completedRef.current) return

    const s = cometStateRef.current
    const now = state.clock.getElapsedTime()
    if (startTime.current === null) {
      startTime.current = now
      lastParticleTime.current = now
    }

    const elapsed = now - startTime.current
    const progress = Math.min(elapsed / duration, 1)

    const x = startPosition[0] + (endPosition[0] - startPosition[0]) * progress
    const y = startPosition[1] + (endPosition[1] - startPosition[1]) * progress
    const z = startPosition[2] + (endPosition[2] - startPosition[2]) * progress

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z)
    }

    if (headMaterialRef.current) {
      const alpha = progress < 0.8 ? 1 : Math.max(0, (1 - progress) / 0.2)
      headMaterialRef.current.opacity = alpha
      if (coreMaterialRef.current) coreMaterialRef.current.opacity = alpha * 0.8
    }

    if (now - lastParticleTime.current > COMET_PARTICLE_INTERVAL && progress < 1) {
      const slot = s.nextSlot
      const i3 = slot * 3
      s.positions[i3] = x + (Math.random() - 0.5) * 0.1
      s.positions[i3 + 1] = y + (Math.random() - 0.5) * 0.1
      s.positions[i3 + 2] = z + (Math.random() - 0.5) * 0.1
      s.velocities[i3] = (startPosition[0] - endPosition[0]) * 0.5 + (Math.random() - 0.5) * 0.3
      s.velocities[i3 + 1] = (startPosition[1] - endPosition[1]) * 0.5 + (Math.random() - 0.5) * 0.3
      s.velocities[i3 + 2] = (startPosition[2] - endPosition[2]) * 0.5 + (Math.random() - 0.5) * 0.3
      s.birthTimes[slot] = now
      s.alive[slot] = 1
      s.nextSlot = (slot + 1) % MAX_COMET_PARTICLES
      lastParticleTime.current = now
    }

    const dt = state.clock.getDelta?.() ?? 0.016
    let aliveMax = 0
    for (let i = 0; i < MAX_COMET_PARTICLES; i++) {
      if (!s.alive[i]) continue
      const age = now - s.birthTimes[i]
      const i3 = i * 3
      if (age >= COMET_PARTICLE_LIFE) {
        s.alive[i] = 0
        s.colors[i3] = 0
        s.colors[i3 + 1] = 0
        s.colors[i3 + 2] = 0
        continue
      }
      s.positions[i3] += s.velocities[i3] * dt
      s.positions[i3 + 1] += s.velocities[i3 + 1] * dt
      s.positions[i3 + 2] += s.velocities[i3 + 2] * dt
      const alpha = 1 - age / COMET_PARTICLE_LIFE
      s.colors[i3] = 0.529 * alpha
      s.colors[i3 + 1] = 0.808 * alpha
      s.colors[i3 + 2] = 0.922 * alpha
      if (i + 1 > aliveMax) aliveMax = i + 1
    }
    s.geometry.attributes.position.needsUpdate = true
    s.geometry.attributes.color.needsUpdate = true
    s.geometry.setDrawRange(0, aliveMax)

    if (progress >= 1 && !completedRef.current) {
      completedRef.current = true
      if (onComplete) onComplete()
    }
  })

  return (
    <>
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshBasicMaterial ref={headMaterialRef} color={'#FFFFFF'} transparent opacity={1} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshBasicMaterial ref={coreMaterialRef} color={'#87CEEB'} transparent opacity={0.8} />
        </mesh>
      </group>
      <points geometry={trailGeometry}>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  )
}


// Eclipse detection — no allocations, dims point lights directly via ref map (no React state)
const buildEclipseScratch = (starsLength) => ({
  starPos: new THREE.Vector3(),
  starToCam: new THREE.Vector3(),
  starToPlanet: new THREE.Vector3(),
  strengths: new Float32Array(starsLength)
})

const EclipseDetector = ({ stars, planets, lightRefs, baseIntensities }) => {
  const scratchRef = useRef(null)
  if (scratchRef.current === null) scratchRef.current = buildEclipseScratch(stars.length)

  useFrame((state, delta) => {
    const { starPos, starToCam, starToPlanet, strengths } = scratchRef.current
    const camera = state.camera

    for (let i = 0; i < strengths.length; i++) {
      strengths[i] = Math.max(0, strengths[i] - delta * 1.5)
    }

    for (let s = 0; s < stars.length; s++) {
      const star = stars[s]
      starPos.set(star.position[0], star.position[1], star.position[2])
      starToCam.copy(camera.position).sub(starPos).normalize()

      for (let p = 0; p < planets.length; p++) {
        const planet = planets[p]
        if (!planet.ref?.current) continue
        const planetPos = planet.ref.current.position
        starToPlanet.copy(planetPos).sub(starPos)
        const distance = starToPlanet.length()
        if (distance < 5 || distance > 30) continue
        starToPlanet.divideScalar(distance)
        const alignment = starToCam.dot(starToPlanet)
        if (alignment > 0.95) {
          const eclipseStrength = ((alignment - 0.95) / 0.05) * (planet.size / 2)
          if (eclipseStrength > strengths[s]) strengths[s] = eclipseStrength
        }
      }

      const light = lightRefs.current[s]
      const base = baseIntensities[s]
      if (light) {
        const dimFactor = Math.max(0, 1 - Math.min(1, strengths[s]) * 0.85)
        light.intensity = base * dimFactor
      }
    }
  })
  return null
}

// Custom Star Field component — single Points draw call with per-vertex flicker via vertex-color modulation
const buildStarField = (count, radius) => {
  const starColors = [
    '#FFFFFF', '#FFFFCC', '#FFE4B5', '#87CEEB', '#FFA07A',
    '#FFB6C1', '#E6E6FA', '#F0E68C', '#DDA0DD', '#98FB98'
  ].map(c => new THREE.Color(c))

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const baseColors = new Float32Array(count * 3)
  const offsets = new Float32Array(count)
  const speeds = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = radius * (0.5 + Math.random() * 0.5)

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi)

    const color = starColors[Math.floor(Math.random() * starColors.length)]
    baseColors[i * 3] = color.r
    baseColors[i * 3 + 1] = color.g
    baseColors[i * 3 + 2] = color.b
    colors[i * 3] = color.r * 0.3
    colors[i * 3 + 1] = color.g * 0.3
    colors[i * 3 + 2] = color.b * 0.3

    offsets[i] = Math.random() * 100
    speeds[i] = 0.05 + Math.random() * 0.1
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  return {
    geometry: geo,
    flickerData: { baseColors, colors, offsets, speeds, count }
  }
}

const StarField = ({ count = 5000, radius = 200 }) => {
  const fieldRef = useRef(null)
  if (fieldRef.current === null) fieldRef.current = buildStarField(count, radius)
  const { geometry, flickerData } = fieldRef.current

  useEffect(() => {
    const geo = fieldRef.current?.geometry
    return () => geo?.dispose()
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const { baseColors, colors, offsets, speeds, count: n } = flickerData
    const colorAttr = geometry.attributes.color

    for (let i = 0; i < n; i++) {
      const flicker = Math.sin((time + offsets[i]) * speeds[i]) * 0.5 + 0.5
      const intensity = 0.1 + flicker * 0.4
      const i3 = i * 3
      colors[i3] = baseColors[i3] * intensity
      colors[i3 + 1] = baseColors[i3 + 1] * intensity
      colors[i3 + 2] = baseColors[i3 + 2] * intensity
    }
    colorAttr.needsUpdate = true
  })

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Nebula — soft Points cloud, slow rotation around barycenter
const buildNebula = (config) => {
  const { palette, pointCount, radius, thickness, offset } = config
  const positions = new Float32Array(pointCount * 3)
  const colors = new Float32Array(pointCount * 3)
  const colorObjs = palette.map(c => new THREE.Color(c))

  for (let i = 0; i < pointCount; i++) {
    // Gaussian-ish disk distribution
    const r = radius * Math.pow(Math.random(), 0.6)
    const theta = Math.random() * Math.PI * 2
    const y = (Math.random() - 0.5) * thickness * (1 - r / radius)
    positions[i * 3] = offset[0] + Math.cos(theta) * r
    positions[i * 3 + 1] = offset[1] + y
    positions[i * 3 + 2] = offset[2] + Math.sin(theta) * r

    // Blend two random palette colors
    const c1 = colorObjs[Math.floor(Math.random() * colorObjs.length)]
    const c2 = colorObjs[Math.floor(Math.random() * colorObjs.length)]
    const t = Math.random()
    const rr = c1.r * (1 - t) + c2.r * t
    const gg = c1.g * (1 - t) + c2.g * t
    const bb = c1.b * (1 - t) + c2.b * t
    const fade = 0.3 + Math.random() * 0.7
    colors[i * 3] = rr * fade
    colors[i * 3 + 1] = gg * fade
    colors[i * 3 + 2] = bb * fade
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geo
}

const Nebula = ({ config }) => {
  const groupRef = useRef()
  const geoRef = useRef(null)
  if (geoRef.current === null) geoRef.current = buildNebula(config)

  useEffect(() => {
    const geo = geoRef.current
    return () => geo?.dispose()
  }, [])

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * config.rotationSpeed
    }
  })

  return (
    <group ref={groupRef}>
      <points geometry={geoRef.current}>
        <pointsMaterial
          size={0.7}
          vertexColors
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

// Calculate safe star sizes to prevent collapse
function calculateSafeSizes(systemType, separation = 8) {
  const maxTotalSize = separation * 0.3 // Maximum 30% of separation distance
  
  switch (systemType) {
    case SYSTEM_TYPES.BINARY: {
      const primaryRatio = 0.6 + Math.random() * 0.3
      const primary = maxTotalSize * primaryRatio
      const secondary = maxTotalSize * (1 - primaryRatio)
      return [Math.max(1.2, primary), Math.max(0.8, secondary)]
    }
    case SYSTEM_TYPES.TERTIARY: {
      const sizes = [0.4, 0.35, 0.25].map(ratio => maxTotalSize * ratio)
      return sizes.map(size => Math.max(0.6, size))
    }
    default:
      return [2]
  }
}

// Random solar system generator with multi-star support
function generateRandomSolarSystem(systemType = null) {
  // Randomly choose system type if not specified
  if (!systemType) {
    const rand = Math.random()
    if (rand < 0.5) systemType = SYSTEM_TYPES.SINGLE
    else if (rand < 0.8) systemType = SYSTEM_TYPES.BINARY
    else systemType = SYSTEM_TYPES.TERTIARY
  }
  
  const planetCount = 5 + Math.floor(Math.random() * 6) // 5-10 planets
  const planets = []
  const colors = [
    '#8C7853', '#FFC649', '#6B93D6', '#C1440E', // Mercury, Venus, Earth, Mars style
    '#D8CA9D', '#FAD5A5', '#4FD0E7', '#4B70DD', // Jupiter, Saturn, Uranus, Neptune style
    '#FF6B35', '#A8E6CF', '#FFD93D', '#6BCF7F'  // Extra colorful options
  ]
  
  // Different sun types with their colors and characteristics
  const sunTypes = [
    { color: '#FFFF00', type: 'Yellow Dwarf', intensity: 12 },
    { color: '#FFD700', type: 'Golden Star', intensity: 14 },
    { color: '#FFA500', type: 'Orange Giant', intensity: 16 },
    { color: '#FF4500', type: 'Red Giant', intensity: 10 },
    { color: '#FF6347', type: 'Red Dwarf', intensity: 8 },
    { color: '#87CEEB', type: 'Blue Giant', intensity: 20 },
    { color: '#FFFFFF', type: 'White Dwarf', intensity: 18 },
    { color: '#FFE4B5', type: 'Cream Star', intensity: 12 },
    { color: '#FF69B4', type: 'Pink Giant', intensity: 15 },
    { color: '#9370DB', type: 'Purple Star', intensity: 13 },
    { color: '#E0FFFF', type: 'Neutron Star', intensity: 22, neutron: true, sizeScale: 0.45, rotationMul: 20 }
  ]
  
  // Generate star system configuration
  let stars = []
  const starSeparation = 8
  const starSizes = calculateSafeSizes(systemType, starSeparation)

  const buildStar = (baseSize, position, orbitalRadius, orbitalSpeed, id) => {
    const t = sunTypes[Math.floor(Math.random() * sunTypes.length)]
    const size = t.sizeScale ? baseSize * t.sizeScale : baseSize
    return { ...t, size, position, orbitalRadius, orbitalSpeed, id }
  }

  switch (systemType) {
    case SYSTEM_TYPES.BINARY:
      stars = [
        buildStar(starSizes[0], [-starSeparation/2, 0, 0], starSeparation/2, 0.15, 'star_primary'),
        buildStar(starSizes[1], [starSeparation/2, 0, 0], starSeparation/2, 0.15, 'star_secondary')
      ]
      break

    case SYSTEM_TYPES.TERTIARY: {
      const binaryDistance = 4
      const tertiaryDistance = 12
      stars = [
        buildStar(starSizes[0], [-binaryDistance/2, 0, 0], binaryDistance/2, 0.2, 'star_primary'),
        buildStar(starSizes[1], [binaryDistance/2, 0, 0], binaryDistance/2, 0.2, 'star_secondary'),
        buildStar(starSizes[2], [0, 0, tertiaryDistance], tertiaryDistance, 0.15, 'star_tertiary')
      ]
      break
    }
    default:
      stars = [buildStar(starSizes[0], [0, 0, 0], 0, 0, 'star_primary')]
  }

  // Calculate system center and minimum planet distance based on star configuration
  let systemRadius = systemType === SYSTEM_TYPES.SINGLE ? 0 :
                    systemType === SYSTEM_TYPES.BINARY ? starSeparation :
                    Math.max(starSeparation, 12)

  const minSafeDistance = systemType === SYSTEM_TYPES.SINGLE ? 4 :
                         systemType === SYSTEM_TYPES.BINARY ? starSeparation * 1.5 :
                         16
  
  let currentRadius = Math.max(minSafeDistance, systemRadius + 3) + Math.random() * 2
  const planetOrbits = [] // Store planet orbital data for collision detection
  
  for (let i = 0; i < planetCount; i++) {
    // Safe spacing between planets
    const radiusX = currentRadius + 1.5 + Math.random() * 2 // 1.5-3.5 unit gaps
    const radiusY = radiusX * (0.7 + Math.random() * 0.3) // Elliptical variation
    const size = 0.2 + Math.random() * 0.6 // 0.2-0.8 size range
    
    // Store this planet's orbital info for collision detection
    planetOrbits.push({ radiusX, radiusY, size, index: i })
    
    // Generate rings for this planet (30% chance for larger planets)
    const hasRings = size > 0.5 && Math.random() < 0.3
    let rings = null
    
    if (hasRings) {
      // Calculate safe ring size based on neighboring planets
      const innerRadius = size * 1.5
      let maxSafeRadius = size * 5.5 // Default maximum
      
      // Check collision with next planet (if exists)
      if (i < planetCount - 1) {
        const nextPlanetMinDistance = currentRadius + 1.5 // Minimum distance to next planet
        const safeDistanceToNext = nextPlanetMinDistance - radiusX - 0.3 // Safety margin
        maxSafeRadius = Math.min(maxSafeRadius, safeDistanceToNext)
      }
      
      // Check collision with previous planet (if exists)
      if (i > 0) {
        const prevPlanet = planetOrbits[i - 1]
        const safeDistanceToPrev = radiusX - prevPlanet.radiusX - prevPlanet.size - 0.3 // Safety margin
        maxSafeRadius = Math.min(maxSafeRadius, safeDistanceToPrev)
      }
      
      // Ensure minimum ring width and don't exceed safe distance
      const minOuterRadius = innerRadius + size * 0.3 // Minimum thin ring
      const outerRadius = Math.min(
        innerRadius + size * (0.3 + Math.random() * 3.7), // Variable width 0.3 to 4 planet radii
        maxSafeRadius
      )
      
      // Only create rings if there's enough space
      if (outerRadius > minOuterRadius) {
        rings = {
          innerRadius,
          outerRadius,
          color: [
            '#C4A484', '#E6D7C3', '#A67C52', // Classic tan/beige rings
            '#B8860B', '#DAA520', '#F4A460', // Golden variations
            '#708090', '#778899', '#DCDCDC', // Silver/gray variations
            '#E6E6FA', '#DDA0DD', '#BA55D3', // Purple/violet rings
            '#87CEEB', '#B0E0E6', '#ADD8E6', // Ice blue rings
            '#FFB6C1', '#FFA07A', '#F0E68C'  // Warm pink/coral/cream rings
          ][Math.floor(Math.random() * 18)]
        }
      }
    }
    
    // Generate moons for this planet (60% chance, 1-3 moons)
    const moons = []
    if (Math.random() < 0.6) {
      const moonCount = 1 + Math.floor(Math.random() * 3)
      for (let j = 0; j < moonCount; j++) {
        const moonDistance = size * (2 + j * 1.5) // Safe distance from planet
        moons.push({
          distance: moonDistance,
          speed: 0.8 + Math.random() * 1.0, // Reduced moon orbital speed
          size: size * (0.1 + Math.random() * 0.2), // 10-30% of planet size
          color: ['#CCCCCC', '#AAAAAA', '#DDDDDD'][Math.floor(Math.random() * 3)]
        })
      }
    }

    planets.push({
      radiusX,
      radiusY,
      speed: (0.15 - i * 0.015) * (0.8 + Math.random() * 0.4), // Reduced orbital speeds
      size,
      color: colors[Math.floor(Math.random() * colors.length)],
      rings,
      moons
    })
    
    currentRadius = radiusX + 1 // Set next planet's minimum distance
  }
  
  // Random asteroid belt (50% chance)
  let asteroidBelt = null
  if (Math.random() > 0.5 && planetCount > 3) {
    const beltIndex = 2 + Math.floor(Math.random() * (planetCount - 3)) // Between 3rd planet and 3rd from end
    const prevRadius = planets[beltIndex - 1].radiusX
    const nextRadius = planets[beltIndex].radiusX
    const beltRadius = prevRadius + (nextRadius - prevRadius) * 0.5
    
    asteroidBelt = {
      radiusX: beltRadius,
      radiusY: beltRadius * (0.8 + Math.random() * 0.2),
      speed: planets[beltIndex - 1].speed * (0.2 + Math.random() * 0.3), // Much slower asteroid belt
      count: 30 + Math.floor(Math.random() * 30) // 30-60 asteroids
    }
  }
  
  // Random nebula (~30% chance)
  let nebula = null
  if (Math.random() < 0.3) {
    const palettes = [
      ['#ff8fbc', '#a37dff', '#5acdff'], // pink/violet/cyan
      ['#7fffd4', '#3fa9f5', '#9d50ff'], // teal/blue/purple
      ['#ffb86b', '#ff5e7e', '#ffd166'], // orange/coral/yellow
      ['#7fff8f', '#3fffc8', '#a3ffd4']  // greens
    ]
    const palette = palettes[Math.floor(Math.random() * palettes.length)]
    nebula = {
      palette,
      pointCount: 600,
      radius: 30 + Math.random() * 25,
      thickness: 6 + Math.random() * 6,
      offset: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 20
      ],
      rotationSpeed: 0.01 + Math.random() * 0.015
    }
  }

  return {
    planets,
    asteroidBelt,
    nebula,
    stars,
    systemType,
    systemRadius
  }
}

// Elliptical orbit component (centered around barycenter for multi-star systems)
function EllipticalOrbit({ radiusX, radiusY, systemType = 'single', barycenter = [0, 0, 0] }) {
  // For single stars, use traditional focus offset. For multi-star, orbit around barycenter
  const focusOffset = systemType === 'single' ? Math.sqrt(Math.abs(radiusX * radiusX - radiusY * radiusY)) : 0
  
  return (
    <mesh 
      rotation={[-Math.PI / 2, 0, 0]} 
      scale={[radiusX, radiusY, 1]} 
      position={[barycenter[0] - focusOffset, barycenter[1], barycenter[2]]}
      receiveShadow
    >
      <ringGeometry args={[0.998, 1.002, 64]} />
      <meshBasicMaterial color="#333333" transparent opacity={0.4} />
    </mesh>
  )
}

// Planetary rings component (like Saturn's rings)
function PlanetaryRings({ planetRef, innerRadius, outerRadius, color = "#C4A484" }) {
  const ringsRef = useRef()
  
  useFrame((state) => {
    if (ringsRef.current && planetRef.current) {
      ringsRef.current.position.copy(planetRef.current.position)
      ringsRef.current.rotation.x = -Math.PI / 2 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    }
  })
  
  return (
    <mesh ref={ringsRef} receiveShadow castShadow>
      <ringGeometry args={[innerRadius, outerRadius, 32]} />
      <meshStandardMaterial 
        color={color}
        transparent 
        opacity={0.6}
        side={THREE.DoubleSide}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  )
}

// Moon component that orbits around a planet with collision detection
function PlanetMoon({ 
  planetRef, 
  distance, 
  speed, 
  size, 
  color = "#CCCCCC", 
  moonId,
  parentPlanetId,
  onMoonCollision,
  allPlanets = []
}) {
  const moonRef = useRef()
  const angleRef = useRef(null)
  if (angleRef.current === null) angleRef.current = Math.random() * Math.PI * 2
  const [isColliding, setIsColliding] = useState(false)
  
  useFrame((state, delta) => {
    if (moonRef.current && planetRef.current && !isColliding) {
      angleRef.current += delta * speed
      const x = planetRef.current.position.x + Math.cos(angleRef.current) * distance
      const y = planetRef.current.position.y + (Math.sin(angleRef.current * 2) * 0.1) // Slight vertical movement
      const z = planetRef.current.position.z + Math.sin(angleRef.current) * distance
      moonRef.current.position.set(x, y, z)
      
      // Check for collisions with all planets (including parent planet)
      if (onMoonCollision) {
        allPlanets.forEach(planet => {
          if (planet.ref?.current && !planet.colliding) {
            const dist = moonRef.current.position.distanceTo(planet.ref.current.position)
            const collisionDistance = size + planet.size

            if (dist < collisionDistance) {
              setIsColliding(true)
              onMoonCollision(moonId, parentPlanetId, planet.id, moonRef.current.position.clone(), size)
            }
          }
        })
      }
    }
  })
  
  if (isColliding) return null // Remove moon visually when colliding
  
  return (
    <mesh ref={moonRef} castShadow receiveShadow>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial 
        color={color}
        roughness={0.9}
        metalness={0.1}
        flatShading={true}
      />
    </mesh>
  )
}

// Neutron-star polar particle jets — two ring-buffer Points streams, additive blending
const NEUTRON_PARTICLES_PER_JET = 80
const NEUTRON_PARTICLE_LIFE = 1.4
const NEUTRON_SPAWN_INTERVAL = 0.025

const buildNeutronJet = () => {
  const positions = new Float32Array(NEUTRON_PARTICLES_PER_JET * 3)
  const colors = new Float32Array(NEUTRON_PARTICLES_PER_JET * 3)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geo.setDrawRange(0, 0)
  return {
    geometry: geo,
    positions,
    colors,
    velocities: new Float32Array(NEUTRON_PARTICLES_PER_JET * 3),
    birthTimes: new Float32Array(NEUTRON_PARTICLES_PER_JET),
    alive: new Uint8Array(NEUTRON_PARTICLES_PER_JET),
    nextSlot: 0
  }
}

const NeutronJets = ({ size }) => {
  const jetUp = useRef(null)
  const jetDown = useRef(null)
  if (jetUp.current === null) jetUp.current = buildNeutronJet()
  if (jetDown.current === null) jetDown.current = buildNeutronJet()
  const lastSpawn = useRef(0)

  useEffect(() => () => {
    jetUp.current?.geometry.dispose()
    jetDown.current?.geometry.dispose()
  }, [])

  useFrame((state, delta) => {
    const now = state.clock.getElapsedTime()
    const baseSpeed = 6 + size * 4

    const updateJet = (jet) => {
      let aliveMax = 0
      for (let i = 0; i < NEUTRON_PARTICLES_PER_JET; i++) {
        if (!jet.alive[i]) continue
        const age = now - jet.birthTimes[i]
        const i3 = i * 3
        if (age >= NEUTRON_PARTICLE_LIFE) {
          jet.alive[i] = 0
          jet.colors[i3] = 0; jet.colors[i3 + 1] = 0; jet.colors[i3 + 2] = 0
          continue
        }
        jet.positions[i3] += jet.velocities[i3] * delta
        jet.positions[i3 + 1] += jet.velocities[i3 + 1] * delta
        jet.positions[i3 + 2] += jet.velocities[i3 + 2] * delta
        // hot core (white) → cyan as it ages
        const t = age / NEUTRON_PARTICLE_LIFE
        const fade = 1 - t
        jet.colors[i3] = (0.5 + (1 - t) * 0.5) * fade       // r: white → 0.5
        jet.colors[i3 + 1] = (0.85 + (1 - t) * 0.15) * fade // g: white → 0.85
        jet.colors[i3 + 2] = fade                            // b: stays bright
        if (i + 1 > aliveMax) aliveMax = i + 1
      }
      jet.geometry.attributes.position.needsUpdate = true
      jet.geometry.attributes.color.needsUpdate = true
      jet.geometry.setDrawRange(0, aliveMax)
    }

    updateJet(jetUp.current)
    updateJet(jetDown.current)

    if (now - lastSpawn.current > NEUTRON_SPAWN_INTERVAL) {
      const spawn = (jet, dirY) => {
        const slot = jet.nextSlot
        const i3 = slot * 3
        const jitter = size * 0.18
        jet.positions[i3] = (Math.random() - 0.5) * jitter
        jet.positions[i3 + 1] = dirY * size * 0.95
        jet.positions[i3 + 2] = (Math.random() - 0.5) * jitter
        jet.velocities[i3] = (Math.random() - 0.5) * 0.6
        jet.velocities[i3 + 1] = dirY * (baseSpeed + Math.random() * 1.5)
        jet.velocities[i3 + 2] = (Math.random() - 0.5) * 0.6
        jet.birthTimes[slot] = now
        jet.alive[slot] = 1
        jet.nextSlot = (slot + 1) % NEUTRON_PARTICLES_PER_JET
      }
      spawn(jetUp.current, 1)
      spawn(jetDown.current, -1)
      lastSpawn.current = now
    }
  })

  return (
    <>
      <points geometry={jetUp.current.geometry}>
        <pointsMaterial
          size={size * 0.55}
          vertexColors
          transparent
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points geometry={jetDown.current.geometry}>
        <pointsMaterial
          size={size * 0.55}
          vertexColors
          transparent
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  )
}

// Individual celestial body component
const CelestialBody = forwardRef(({ position, size, color, isSun = false, sunType = null }, ref) => {
  const internalRef = useRef()
  const meshRef = ref || internalRef
  const spinRef = useRef()
  const sunGeometry = useRef()
  const vertexOffsets = useRef(null)
  const baseColorRef = useRef(null)
  const flareRef = useRef(null)
  if (flareRef.current === null) {
    flareRef.current = { active: false, intensity: 1.0, nextFlare: Math.random() * 20 }
  }

  // Init sun geometry vertex offsets + color attribute exactly once via callback ref
  const initSunGeometry = useCallback((geo) => {
    sunGeometry.current = geo
    if (!isSun || !sunType || !geo) return
    const positionAttribute = geo.attributes.position
    if (!positionAttribute || positionAttribute.count === 0) return

    const offsets = new Float32Array(positionAttribute.count)
    for (let i = 0; i < offsets.length; i++) offsets[i] = Math.random() * Math.PI * 2
    vertexOffsets.current = offsets

    const baseColor = new THREE.Color(sunType.color)
    baseColorRef.current = baseColor
    const colors = new Float32Array(positionAttribute.count * 3)
    for (let i = 0; i < positionAttribute.count; i++) {
      colors[i * 3] = baseColor.r
      colors[i * 3 + 1] = baseColor.g
      colors[i * 3 + 2] = baseColor.b
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  }, [isSun, sunType])

  useFrame((state, delta) => {
    // For neutron stars rotate the inner mesh (spinRef) so jets stay axis-aligned
    const target = sunType?.neutron ? spinRef.current : meshRef.current
    if (target) {
      const rotMul = sunType?.rotationMul ?? 1
      target.rotation.x += delta * 0.5 * rotMul
      target.rotation.y += delta * 0.5 * rotMul
    }
  })

  useFrame((state) => {
    if (!isSun || !meshRef.current || !sunGeometry.current || !sunType) return
    if (!vertexOffsets.current || !baseColorRef.current) return

    const geometry = sunGeometry.current
    const time = state.clock.getElapsedTime() * 2

    if (time > flareRef.current.nextFlare) {
      flareRef.current.active = true
      flareRef.current.intensity = 1.0
      flareRef.current.nextFlare = time + 15 + Math.random() * 25
    }
    if (flareRef.current.active) {
      flareRef.current.intensity -= 0.008
      if (flareRef.current.intensity <= 0) {
        flareRef.current.active = false
        flareRef.current.intensity = 1.0
      }
    }

    const positionAttribute = geometry.attributes.position
    const colorAttribute = geometry.attributes.color
    if (!positionAttribute || !colorAttribute) return

    const baseColor = baseColorRef.current
    const offsets = vertexOffsets.current
    const offsetsLen = offsets.length
    const flareMultiplier = flareRef.current.active ? (1.0 + flareRef.current.intensity * 1.5) : 1.0
    const colorArr = colorAttribute.array

    for (let i = 0; i < positionAttribute.count; i += 3) {
      const offset = offsets[Math.floor(i / 3) % offsetsLen]
      const primaryWave = Math.sin(time * 0.8 + offset) * 0.5 + 0.5
      const secondaryWave = Math.cos(time * 1.2 + offset * 0.7) * 0.3 + 0.7
      const wave = (primaryWave + secondaryWave * 0.3) / 1.3

      let r, g, b
      if (wave > 0.66) {
        r = Math.min(1, baseColor.r * 2.2 * flareMultiplier)
        g = Math.min(1, baseColor.g * 2.2 * flareMultiplier)
        b = Math.min(1, baseColor.b * 2.2 * flareMultiplier)
      } else if (wave > 0.33) {
        r = Math.min(1, baseColor.r * 1.4 * flareMultiplier)
        g = Math.min(1, baseColor.g * 1.4 * flareMultiplier)
        b = Math.min(1, baseColor.b * 1.4 * flareMultiplier)
      } else {
        const dim = 0.7 * (1 + flareMultiplier * 0.3)
        r = baseColor.r * dim
        g = baseColor.g * dim
        b = baseColor.b * dim
      }

      const base = i * 3
      colorArr[base] = r;     colorArr[base + 1] = g;     colorArr[base + 2] = b
      colorArr[base + 3] = r; colorArr[base + 4] = g;     colorArr[base + 5] = b
      colorArr[base + 6] = r; colorArr[base + 7] = g;     colorArr[base + 8] = b
    }
    colorAttribute.needsUpdate = true
  })

  if (isSun && sunType) {
    if (sunType.neutron) {
      // Group ref forwarded to OrbitalStar; inner mesh spins; jets stream from poles as particles
      return (
        <group ref={meshRef} position={position}>
          <mesh ref={spinRef} castShadow={false}>
            <icosahedronGeometry ref={initSunGeometry} args={[size, 0]} />
            <meshBasicMaterial vertexColors={true} flatShading={true} />
          </mesh>
          <NeutronJets size={size} />
        </group>
      )
    }
    return (
      <mesh ref={meshRef} position={position} castShadow={false}>
        <icosahedronGeometry ref={initSunGeometry} args={[size, 0]} />
        <meshBasicMaterial vertexColors={true} flatShading={true} />
      </mesh>
    )
  }

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial 
        color={color}
        emissive={'#000000'}
        emissiveIntensity={0}
        flatShading={true}
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  )
})

// Individual asteroid component
const Asteroid = forwardRef(({ position, size, color }, ref) => {
  const internalRef = useRef()
  const meshRef = ref || internalRef
  const rotSpeed = useRef(null)
  if (rotSpeed.current === null) {
    rotSpeed.current = [
      0.3 + Math.random() * 0.4,
      0.2 + Math.random() * 0.3,
      0.1 + Math.random() * 0.2
    ]
  }

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * rotSpeed.current[0]
      meshRef.current.rotation.y += delta * rotSpeed.current[1]
      meshRef.current.rotation.z += delta * rotSpeed.current[2]
    }
  })

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial 
        color={color}
        roughness={0.8}
        metalness={0.2}
        flatShading={true}
      />
    </mesh>
  )
})

// Orbital star component for binary/tertiary systems
function OrbitalStar({ star, barycenter = [0, 0, 0], angleOffset = 0 }) {
  const starRef = useRef()
  const angleRef = useRef(angleOffset)
  
  useFrame((state, delta) => {
    if (starRef.current && star.orbitalRadius > 0) {
      angleRef.current += delta * star.orbitalSpeed
      
      // Orbit around barycenter
      const x = barycenter[0] + Math.cos(angleRef.current) * star.orbitalRadius
      const z = barycenter[2] + Math.sin(angleRef.current) * star.orbitalRadius
      const y = barycenter[1]
      
      starRef.current.position.set(x, y, z)
    }
  })
  
  return (
    <CelestialBody 
      ref={starRef}
      position={star.position} 
      size={star.size} 
      color={star.color} 
      isSun={true}
      sunType={star}
    />
  )
}

// Individual orbiting asteroid component (barycenter-aware)
function OrbitingAsteroid({ radiusX, radiusY, speed, size, color, startAngle = 0, systemType = 'single', barycenter = [0, 0, 0] }) {
  const asteroidRef = useRef()
  const angleRef = useRef(startAngle)
  
  useFrame((state, delta) => {
    angleRef.current += delta * speed
    if (asteroidRef.current) {
      let x, z
      
      if (systemType === 'single') {
        // Traditional single-star orbit with focus offset
        const focusOffset = Math.sqrt(Math.abs(radiusX * radiusX - radiusY * radiusY))
        x = radiusX * Math.cos(angleRef.current) - focusOffset
        z = radiusY * Math.sin(angleRef.current)
      } else {
        // Multi-star system: orbit around barycenter
        x = barycenter[0] + radiusX * Math.cos(angleRef.current)
        z = barycenter[2] + radiusY * Math.sin(angleRef.current)
      }
      
      asteroidRef.current.position.set(x, barycenter[1], z)
    }
  })
  
  return (
    <Asteroid 
      ref={asteroidRef}
      position={[radiusX, 0, 0]}
      size={size}
      color={color}
    />
  )
}

// Asteroid belt component with individual orbiting asteroids (barycenter-aware)
function AsteroidBelt({ radiusX, radiusY, speed = 0.25, count = 50, systemType = 'single', barycenter = [0, 0, 0] }) {
  const dataRef = useRef(null)
  if (dataRef.current === null) {
    const data = []
    for (let i = 0; i < count; i++) {
      const grayShade = 0.3 + Math.random() * 0.3
      const g = Math.floor(grayShade * 255)
      data.push({
        radiusVariation: 0.96 + Math.random() * 0.08,
        speedVariation: 0.8 + Math.random() * 0.4,
        startAngle: Math.random() * Math.PI * 2,
        size: 0.05 + Math.random() * 0.1,
        color: `rgb(${g}, ${g}, ${g})`
      })
    }
    dataRef.current = data
  }

  const asteroids = []
  for (let i = 0; i < count; i++) {
    const d = dataRef.current[i]
    if (!d) continue
    const { radiusVariation, speedVariation, startAngle, size, color } = d

    asteroids.push(
      <OrbitingAsteroid
        key={i}
        radiusX={radiusX * radiusVariation}
        radiusY={radiusY * radiusVariation}
        speed={speed * speedVariation}
        size={size}
        color={color}
        startAngle={startAngle}
        systemType={systemType}
        barycenter={barycenter}
      />
    )
  }
  
  return <>{asteroids}</>
}

// Planet collision and mixing utilities
function mixPlanetProperties(planet1, planet2) {
  const combinedMass = (planet1.size ** 3 + planet2.size ** 3)
  const newSize = Math.min(1.0, Math.cbrt(combinedMass)) // Limit maximum size
  
  // Mix colors by blending RGB values
  const color1 = new THREE.Color(planet1.color)
  const color2 = new THREE.Color(planet2.color)
  const mixedColor = color1.lerp(color2, 0.5)
  
  // Average orbital properties
  const newRadiusX = (planet1.radiusX + planet2.radiusX) / 2
  const newRadiusY = (planet1.radiusY + planet2.radiusY) / 2
  const newSpeed = (planet1.speed + planet2.speed) / 2
  
  // Combine rings and moons
  const newRings = planet1.rings || planet2.rings || null
  const newMoons = [...(planet1.moons || []), ...(planet2.moons || [])].slice(0, 4) // Max 4 moons
  
  return {
    radiusX: newRadiusX,
    radiusY: newRadiusY,
    speed: newSpeed,
    size: newSize,
    color: `#${mixedColor.getHexString()}`,
    rings: newRings,
    moons: newMoons,
    id: `merged_${Date.now()}_${Math.random()}`,
    colliding: false
  }
}

// Collision explosion effect component
function CollisionEffect({ position, onComplete }) {
  const effectRef = useRef()
  const startTime = useRef(null)

  useFrame((state) => {
    if (startTime.current === null) startTime.current = state.clock.getElapsedTime()
    const elapsed = state.clock.getElapsedTime() - startTime.current
    if (effectRef.current) {
      const scale = 1 + elapsed * 3
      const opacity = Math.max(0, 1 - elapsed / 0.8)
      effectRef.current.scale.set(scale, scale, scale)
      effectRef.current.material.opacity = opacity

      if (elapsed > 0.8) {
        onComplete()
      }
    }
  })
  
  return (
    <mesh ref={effectRef} position={position}>
      <sphereGeometry args={[0.5, 8, 6]} />
      <meshBasicMaterial color="#FF4500" transparent opacity={1} />
    </mesh>
  )
}

// Orbiting planet component with collision detection and multi-star support
function OrbitingPlanet({
  radiusX,
  radiusY,
  speed,
  size,
  color,
  rings = null,
  moons = [],
  id,
  colliding = false,
  onCollision,
  onMoonCollision,
  otherPlanets = [],
  systemType = 'single',
  barycenter = [0, 0, 0]
}) {
  const planetRef = useRef()
  const angleRef = useRef(null)
  if (angleRef.current === null) angleRef.current = Math.random() * Math.PI * 2
  const [isColliding, setIsColliding] = useState(colliding)

  useFrame((state, delta) => {
    if (isColliding) return

    angleRef.current += delta * speed
    if (planetRef.current) {
      let x, z
      if (systemType === 'single') {
        const focusOffset = Math.sqrt(Math.abs(radiusX * radiusX - radiusY * radiusY))
        x = radiusX * Math.cos(angleRef.current) - focusOffset
        z = radiusY * Math.sin(angleRef.current)
      } else {
        x = barycenter[0] + radiusX * Math.cos(angleRef.current)
        z = barycenter[2] + radiusY * Math.sin(angleRef.current)
      }

      planetRef.current.position.set(x, barycenter[1], z)
      
      // Check for collisions with other planets
      if (onCollision) {
        otherPlanets.forEach(otherPlanet => {
          if (otherPlanet.id !== id && otherPlanet.ref?.current && !otherPlanet.colliding) {
            const distance = planetRef.current.position.distanceTo(otherPlanet.ref.current.position)
            const collisionDistance = size + otherPlanet.size
            
            if (distance < collisionDistance) {
              setIsColliding(true)
              onCollision(id, otherPlanet.id, planetRef.current.position.clone())
            }
          }
        })
      }
    }
  })

  return (
    <>
      <EllipticalOrbit 
        radiusX={radiusX} 
        radiusY={radiusY} 
        systemType={systemType}
        barycenter={barycenter}
      />
      <CelestialBody 
        ref={planetRef}
        position={[radiusX, 0, 0]} 
        size={size} 
        color={color} 
      />
      
      {/* Planetary rings */}
      {rings && !isColliding && (
        <PlanetaryRings 
          planetRef={planetRef}
          innerRadius={rings.innerRadius}
          outerRadius={rings.outerRadius}
          color={rings.color}
        />
      )}
      
      {/* Planet moons */}
      {!isColliding && moons.map((moon, index) => (
        <PlanetMoon
          key={`${id}_moon_${index}`}
          moonId={`${id}_moon_${index}`}
          parentPlanetId={id}
          planetRef={planetRef}
          distance={moon.distance}
          speed={moon.speed}
          size={moon.size}
          color={moon.color}
          onMoonCollision={onMoonCollision}
          allPlanets={otherPlanets.concat([{ id, size, ref: planetRef, colliding }])}
        />
      ))}
    </>
  )
}


function SolarSystem({ systemType = null, onReady } = {}) {
  const isMobile = useIsMobile()
  const [selectedSystemType, setSelectedSystemType] = useState(systemType)
  const [regenerateKey, setRegenerateKey] = useState(0)
  const [comets, setComets] = useState([])
  const nextCometTime = useRef(null)
  const collisionTimeouts = useRef(new Set())
  const lightRefs = useRef([])

  const initialSystem = useMemo(
    () => generateRandomSolarSystem(selectedSystemType),
    [selectedSystemType, regenerateKey]
  )

  // Auto-fit orthographic zoom — account for planet body, rings, moons, belt; clamp by viewport aspect
  const cameraSettings = useMemo(() => {
    const planetReach = initialSystem.planets.reduce((m, p) => {
      const ring = p.rings?.outerRadius ?? 0
      const moon = (p.moons ?? []).reduce((mm, mn) => Math.max(mm, mn.distance + (mn.size ?? 0)), 0)
      const reach = Math.max(p.radiusX, p.radiusY) + Math.max(p.size ?? 0, ring, moon)
      return Math.max(m, reach)
    }, 0)
    const beltOuter = initialSystem.asteroidBelt
      ? Math.max(initialSystem.asteroidBelt.radiusX, initialSystem.asteroidBelt.radiusY)
      : 0
    // Margin around the system
    const extent = Math.max(planetReach, beltOuter, 10) * 1.35

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720
    const isMobile = vw <= 768
    // Less padding on mobile → system fills more of the viewport.
    const wMul = isMobile ? 2.0 : 3.0
    const hMul = isMobile ? 1.8 : 2.6
    const zoomByWidth = vw / (extent * wMul)
    const zoomByHeight = vh / (extent * hMul)
    const zoom = Math.max(4, Math.min(24, Math.min(zoomByWidth, zoomByHeight)))
    return { position: [20, 15, 20], zoom, extent }
  }, [initialSystem])

  const baseIntensities = useMemo(
    () => initialSystem.stars.map(s => s.intensity * 0.8),
    [initialSystem]
  )

  // Dynamic planets state for collision management
  const [planets, setPlanets] = useState(() =>
    initialSystem.planets.map((planet, index) => ({
      ...planet,
      id: `planet_${index}`,
      colliding: false,
      ref: null
    }))
  )

  const [collisionEffects, setCollisionEffects] = useState([])

  // Update planets when system regenerates; clear pending merge timeouts and blackhole
  useEffect(() => {
    const timeouts = collisionTimeouts.current
    timeouts.forEach(t => clearTimeout(t))
    timeouts.clear()
    setPlanets(initialSystem.planets.map((planet, index) => ({
      ...planet,
      id: `planet_${index}`,
      colliding: false,
      ref: null
    })))
    setCollisionEffects([])
  }, [initialSystem])

  // Cleanup all pending timeouts on unmount
  useEffect(() => {
    const timeouts = collisionTimeouts.current
    return () => {
      timeouts.forEach(t => clearTimeout(t))
      timeouts.clear()
    }
  }, [])

  // Handle planet collisions
  const handleCollision = useCallback((planetId1, planetId2, collisionPosition) => {
    setPlanets(currentPlanets => {
      const planet1 = currentPlanets.find(p => p.id === planetId1)
      const planet2 = currentPlanets.find(p => p.id === planetId2)

      if (!planet1 || !planet2 || planet1.colliding || planet2.colliding) return currentPlanets

      setCollisionEffects(effects => [...effects, {
        id: `collision_${Date.now()}_${Math.random()}`,
        position: collisionPosition,
        timestamp: Date.now()
      }])

      const updatedPlanets = currentPlanets.map(planet => {
        if (planet.id === planetId1 || planet.id === planetId2) {
          return { ...planet, colliding: true }
        }
        return planet
      })

      const timeoutId = setTimeout(() => {
        collisionTimeouts.current.delete(timeoutId)
        setPlanets(latest => {
          const p1 = latest.find(p => p.id === planetId1)
          const p2 = latest.find(p => p.id === planetId2)
          if (!p1 || !p2) return latest
          const mergedPlanet = mixPlanetProperties(p1, p2)
          return latest
            .filter(p => p.id !== planetId1 && p.id !== planetId2)
            .concat([mergedPlanet])
        })
      }, 800)
      collisionTimeouts.current.add(timeoutId)

      return updatedPlanets
    })
  }, [])
  
  // Remove completed collision effects
  const removeCollisionEffect = useCallback((effectId) => {
    setCollisionEffects(effects => effects.filter(e => e.id !== effectId))
  }, [])
  
  // Handle moon collisions with planets
  const handleMoonCollision = useCallback((moonId, parentPlanetId, targetPlanetId, collisionPosition, moonSize) => {
    setPlanets(currentPlanets => {
      const targetPlanet = currentPlanets.find(p => p.id === targetPlanetId)
      const parentPlanet = currentPlanets.find(p => p.id === parentPlanetId)
      
      if (!targetPlanet || !parentPlanet) return currentPlanets
      
      // Create smaller collision effect for moon
      setCollisionEffects(effects => [...effects, {
        id: `moon_collision_${Date.now()}`,
        position: collisionPosition,
        timestamp: Date.now()
      }])
      
      return currentPlanets.map(planet => {
        if (planet.id === targetPlanetId) {
          // Increase target planet mass/size when moon crashes into it
          const moonMass = moonSize ** 3
          const planetMass = planet.size ** 3
          const newMass = planetMass + moonMass
          const newSize = Math.min(1.2, Math.cbrt(newMass)) // Limit max size but allow larger than planet collisions
          
          return {
            ...planet,
            size: newSize
          }
        } else if (planet.id === parentPlanetId) {
          // Remove the crashed moon from the parent planet
          const updatedMoons = planet.moons.filter((moon, index) => {
            const currentMoonId = `${parentPlanetId}_moon_${index}`
            return currentMoonId !== moonId
          })
          
          return {
            ...planet,
            moons: updatedMoons
          }
        }
        return planet
      })
    })
  }, [])
  
  // Comet spawning system — uses scene clock, not Date.now
  const spawnComet = useCallback(() => {
    const angle = Math.random() * Math.PI * 2
    // Scale spawn radii to the visible system extent so comets always cross the viewport
    const ext = cameraSettings.extent
    const startRadius = ext * 2.6
    const endRadius = ext * 2.9
    const yJitter = ext * 0.5

    const startPosition = [
      Math.cos(angle) * startRadius,
      (Math.random() - 0.5) * yJitter,
      Math.sin(angle) * startRadius
    ]

    // Cross the system: opposite side, with a small angular offset so the line
    // doesn't pass exactly through the origin (avoids the comet fading out on top of the sun).
    const offset = (Math.random() - 0.5) * 0.6 + (Math.random() < 0.5 ? -0.4 : 0.4)
    const endAngle = angle + Math.PI + offset
    const endPosition = [
      Math.cos(endAngle) * endRadius,
      (Math.random() - 0.5) * yJitter,
      Math.sin(endAngle) * endRadius
    ]

    setComets(current => [...current, {
      id: `comet_${performance.now()}_${Math.random()}`,
      startPosition,
      endPosition,
      duration: 12 + Math.random() * 8
    }])
  }, [cameraSettings.extent])

  const removeComet = useCallback((cometId) => {
    setComets(current => current.filter(c => c.id !== cometId))
  }, [])

  const checkCometSpawning = useCallback((elapsed) => {
    if (nextCometTime.current === null) {
      nextCometTime.current = elapsed + Math.random() * 30
      return
    }
    if (elapsed >= nextCometTime.current) {
      spawnComet()
      nextCometTime.current = elapsed + 45 + Math.random() * 60
    }
  }, [spawnComet])

  // Memoize per-planet "others" list to avoid new arrays each render
  const otherPlanetsByIndex = useMemo(() => {
    return planets.map((_, idx) => planets.filter((_, i) => i !== idx))
  }, [planets])

  // Expose imperative API for console / external controls
  useEffect(() => {
    if (!onReady) return
    onReady({
      regenerate: () => setRegenerateKey(k => k + 1),
      setSystemType: (type) => {
        const valid = type === null || Object.values(SYSTEM_TYPES).includes(type)
        if (!valid) return false
        setSelectedSystemType(type)
        setRegenerateKey(k => k + 1)
        return true
      },
      spawnComet,
      getSystemType: () => selectedSystemType,
      getPlanetCount: () => planets.length
    })
  }, [onReady, spawnComet, selectedSystemType, planets.length])



  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas
        key={`canvas_${cameraSettings.zoom.toFixed(2)}`}
        orthographic
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.5] : [1, 1.75]}
        camera={{
          position: cameraSettings.position,
          zoom: cameraSettings.zoom,
          near: 0.1,
          far: 1000
        }}
        gl={{
          clearColor: '#000000',
          antialias: !isMobile,
          powerPreference: 'high-performance',
          shadowMap: { enabled: !isMobile, type: THREE.PCFSoftShadowMap }
        }}
      >

        {/* Pause render loop when tab hidden */}
        <VisibilityFrameLoop />

        {/* Subtle decorative background stars */}
        <StarField count={isMobile ? 800 : 1500} radius={300} />

        {/* Nebula (random ~30% chance) */}
        {initialSystem.nebula && (
          <Nebula key={`nebula_${regenerateKey}`} config={initialSystem.nebula} />
        )}

        {/* Periodic comet system check */}
        <CometSpawner onCheck={checkCometSpawning} />
        
        {/* Render active comets */}
        {comets.map(comet => (
          <Comet
            key={comet.id}
            startPosition={comet.startPosition}
            endPosition={comet.endPosition}
            duration={comet.duration}
            onComplete={() => removeComet(comet.id)}
          />
        ))}

        {/* Eclipse detection — dims lights via ref */}
        <EclipseDetector
          stars={initialSystem.stars}
          planets={planets}
          lightRefs={lightRefs}
          baseIntensities={baseIntensities}
        />

        {/* Lighting — point lights per star, ref-tracked for eclipse dimming */}
        <ambientLight intensity={0.15} />
        {initialSystem.stars.map((star, index) => (
          <pointLight
            key={star.id}
            ref={(el) => { lightRefs.current[index] = el }}
            position={star.position}
            intensity={star.intensity * 0.8}
            color={star.color}
            castShadow={index === 0}
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.1}
            shadow-camera-far={150}
            shadow-bias={-0.0005}
            decay={0}
            distance={0}
          />
        ))}
        
        {/* Stars - Single, Binary, or Tertiary */}
        {initialSystem.stars.map((star, index) => {
          if (star.orbitalRadius === 0) {
            // Static star (single system or system center)
            return (
              <CelestialBody 
                key={star.id}
                position={star.position} 
                size={star.size} 
                color={star.color} 
                isSun={true}
                sunType={star}
              />
            )
          } else {
            // Orbital star (binary/tertiary system)
            return (
              <OrbitalStar 
                key={star.id}
                star={star}
                barycenter={[0, 0, 0]}
                angleOffset={index * Math.PI} // Offset stars by 180 degrees for binary
              />
            )
          }
        })}
        
        {/* Dynamic planets with collision detection */}
        {planets.map((planet, idx) => (
          <OrbitingPlanet
            key={planet.id}
            id={planet.id}
            radiusX={planet.radiusX}
            radiusY={planet.radiusY}
            speed={planet.speed}
            size={planet.size}
            color={planet.color}
            rings={planet.rings}
            moons={planet.moons}
            colliding={planet.colliding}
            onCollision={handleCollision}
            onMoonCollision={handleMoonCollision}
            otherPlanets={otherPlanetsByIndex[idx]}
            systemType={initialSystem.systemType}
            barycenter={[0, 0, 0]}
          />
        ))}
        
        {/* Collision effects */}
        {collisionEffects.map((effect) => (
          <CollisionEffect
            key={effect.id}
            position={effect.position}
            onComplete={() => removeCollisionEffect(effect.id)}
          />
        ))}
        
        {/* Randomly generated asteroid belt (if present) */}
        {initialSystem.asteroidBelt && (
          <>
            <EllipticalOrbit 
              radiusX={initialSystem.asteroidBelt.radiusX} 
              radiusY={initialSystem.asteroidBelt.radiusY}
              systemType={initialSystem.systemType}
              barycenter={[0, 0, 0]}
            />
            <AsteroidBelt
              radiusX={initialSystem.asteroidBelt.radiusX}
              radiusY={initialSystem.asteroidBelt.radiusY}
              speed={initialSystem.asteroidBelt.speed}
              count={isMobile ? Math.min(15, initialSystem.asteroidBelt.count) : initialSystem.asteroidBelt.count}
              systemType={initialSystem.systemType}
              barycenter={[0, 0, 0]}
            />
          </>
        )}
        
      </Canvas>
    </div>
  )
}

export default SolarSystem
