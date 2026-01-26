/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useRef, forwardRef, useMemo, useState, useCallback, useEffect } from 'react'
import * as THREE from 'three'

// Star system types
const SYSTEM_TYPES = {
  SINGLE: 'single',
  BINARY: 'binary', 
  TERTIARY: 'tertiary'
}

// Small flickering background star
const Star3D = ({ position, color, size = 0.002 }) => {
  const starRef = useRef()
  const timeOffset = useRef(Math.random() * 100)
  
  useFrame((state) => {
    if (starRef.current) {
      const time = state.clock.getElapsedTime() + timeOffset.current
      const flicker = Math.sin(time * (0.05 + Math.random() * 0.1)) * 0.5 + 0.5
      starRef.current.material.opacity = 0.1 + flicker * 0.4
    }
  })
  
  return (
    <mesh ref={starRef} position={position}>
      <sphereGeometry args={[size, 3, 3]} />
      <meshBasicMaterial 
        color={color}
        opacity={0.3}
        transparent={true}
      />
    </mesh>
  )
}


// Comet spawner helper component
const CometSpawner = ({ onCheck }) => {
  useFrame(() => {
    onCheck()
  })
  return null
}

// Particle trail component for comet
const CometParticle = ({ position, velocity, life, maxLife }) => {
  const particleRef = useRef()
  
  useFrame((state, delta) => {
    if (particleRef.current) {
      // Update particle position based on velocity
      particleRef.current.position.x += velocity[0] * delta
      particleRef.current.position.y += velocity[1] * delta
      particleRef.current.position.z += velocity[2] * delta
      
      // Fade out based on life remaining
      const alpha = life / maxLife
      particleRef.current.material.opacity = alpha * 0.8
      
      // Scale down as particle ages
      const scale = 0.3 + (alpha * 0.7)
      particleRef.current.scale.set(scale, scale, scale)
    }
  })
  
  return (
    <mesh ref={particleRef} position={position}>
      <sphereGeometry args={[0.01, 4, 4]} />
      <meshBasicMaterial color={'#87CEEB'} transparent opacity={0.8} />
    </mesh>
  )
}

// Enhanced comet component with particle trail
const Comet = ({ startPosition, endPosition, duration, onComplete }) => {
  const cometRef = useRef()
  const startTime = useRef(null)
  const [particles, setParticles] = useState([])
  const particleCounter = useRef(0)
  const lastParticleTime = useRef(0)
  
  useFrame((state, delta) => {
    if (!startTime.current) {
      startTime.current = state.clock.getElapsedTime()
    }
    
    const elapsed = state.clock.getElapsedTime() - startTime.current
    const progress = Math.min(elapsed / duration, 1)
    
    if (cometRef.current) {
      // Interpolate position from start to end
      const x = startPosition[0] + (endPosition[0] - startPosition[0]) * progress
      const y = startPosition[1] + (endPosition[1] - startPosition[1]) * progress
      const z = startPosition[2] + (endPosition[2] - startPosition[2]) * progress
      
      const currentPos = [x, y, z]
      cometRef.current.position.set(x, y, z)
      
      // Calculate velocity direction (opposite to movement for trailing effect)
      const velocity = [
        (startPosition[0] - endPosition[0]) * 0.5 + (Math.random() - 0.5) * 0.3,
        (startPosition[1] - endPosition[1]) * 0.5 + (Math.random() - 0.5) * 0.3,
        (startPosition[2] - endPosition[2]) * 0.5 + (Math.random() - 0.5) * 0.3
      ]
      
      // Spawn new particles every 0.05 seconds
      if (state.clock.getElapsedTime() - lastParticleTime.current > 0.05) {
        const newParticle = {
          id: particleCounter.current++,
          position: [
            x + (Math.random() - 0.5) * 0.1,
            y + (Math.random() - 0.5) * 0.1,
            z + (Math.random() - 0.5) * 0.1
          ],
          velocity,
          life: 2.0, // 2 seconds life
          maxLife: 2.0,
          birthTime: state.clock.getElapsedTime()
        }
        
        setParticles(prev => [...prev, newParticle])
        lastParticleTime.current = state.clock.getElapsedTime()
      }
      
      // Update particle life and remove dead ones
      setParticles(prev => prev.map(p => ({
        ...p,
        life: p.maxLife - (state.clock.getElapsedTime() - p.birthTime)
      })).filter(p => p.life > 0))
      
      // Fade out comet head as it approaches the end
      const alpha = progress < 0.8 ? 1 : (1 - progress) / 0.2
      cometRef.current.material.opacity = alpha
      
      // Remove comet when complete
      if (progress >= 1 && onComplete) {
        onComplete()
      }
    }
  })
  
  return (
    <group>
      {/* Comet head with enhanced glow */}
      <mesh ref={cometRef}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial color={'#FFFFFF'} transparent opacity={1} />
      </mesh>
      {/* Inner bright core */}
      <mesh position={cometRef.current?.position || [0, 0, 0]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshBasicMaterial color={'#87CEEB'} transparent opacity={0.8} />
      </mesh>
      
      {/* Particle trail */}
      {particles.map(particle => (
        <CometParticle
          key={particle.id}
          position={particle.position}
          velocity={particle.velocity}
          life={particle.life}
          maxLife={particle.maxLife}
        />
      ))}
    </group>
  )
}

// Eclipse detection and effect system
const EclipseDetector = ({ stars, planets, onEclipse }) => {
  useFrame(() => {
    stars.forEach((star, starIndex) => {
      planets.forEach((planet) => {
        if (planet.ref?.current) {
          const starPos = new THREE.Vector3(...star.position)
          const planetPos = planet.ref.current.position
          const cameraPos = new THREE.Vector3(20, 15, 20)
          
          // Check if planet is between camera and star (eclipse condition)
          const starToCam = cameraPos.clone().sub(starPos).normalize()
          const starToPlanet = planetPos.clone().sub(starPos).normalize()
          
          const alignment = starToCam.dot(starToPlanet)
          const distance = planetPos.distanceTo(starPos)
          const planetSize = planet.size
          
          // Eclipse occurs when planet is roughly aligned between star and camera
          if (alignment > 0.95 && distance > 5 && distance < 30) {
            const eclipseStrength = Math.max(0, (alignment - 0.95) / 0.05) * (planetSize / 2)
            onEclipse(starIndex, eclipseStrength)
          }
        }
      })
    })
  })
  return null
}

// Custom Star Field component
const StarField = ({ count = 5000, radius = 200 }) => {
  const stars = useMemo(() => {
    const starColors = [
      '#FFFFFF', // White
      '#FFFFCC', // Warm white
      '#FFE4B5', // Light yellow
      '#87CEEB', // Sky blue
      '#FFA07A', // Light salmon
      '#FFB6C1', // Light pink
      '#E6E6FA', // Lavender
      '#F0E68C', // Khaki
      '#DDA0DD', // Plum
      '#98FB98'  // Pale green
    ]
    
    const starArray = []
    for (let i = 0; i < count; i++) {
      // Generate random spherical coordinates
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = radius * (0.5 + Math.random() * 0.5) // Vary distance
      
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      
      const size = 0.08 + Math.random() * 0.12 // Random size between 0.08 and 0.20 (even larger for visible faces)
      const color = starColors[Math.floor(Math.random() * starColors.length)]
      
      starArray.push({
        id: i,
        position: [x, y, z],
        color,
        size
      })
    }
    return starArray
  }, [count, radius])
  
  return (
    <>
      {stars.map(star => (
        <Star3D
          key={star.id}
          position={star.position}
          color={star.color}
          size={star.size}
        />
      ))}
    </>
  )
}

// Calculate safe star sizes to prevent collapse
function calculateSafeSizes(systemType, separation = 8) {
  const maxTotalSize = separation * 0.3 // Maximum 30% of separation distance
  
  switch (systemType) {
    case SYSTEM_TYPES.BINARY:
      // Binary: two stars of similar or different sizes
      const primaryRatio = 0.6 + Math.random() * 0.3 // 60-90% for primary
      const primary = maxTotalSize * primaryRatio
      const secondary = maxTotalSize * (1 - primaryRatio)
      return [Math.max(1.2, primary), Math.max(0.8, secondary)]
      
    case SYSTEM_TYPES.TERTIARY:
      // Tertiary: three stars with controlled sizes
      const sizes = [0.4, 0.35, 0.25].map(ratio => maxTotalSize * ratio)
      return sizes.map(size => Math.max(0.6, size))
      
    default: // SINGLE
      return [2] // Default single star size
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
    { color: '#FFFF00', type: 'Yellow Dwarf', intensity: 12 }, // Our Sun type
    { color: '#FFD700', type: 'Golden Star', intensity: 14 }, // Bright golden
    { color: '#FFA500', type: 'Orange Giant', intensity: 16 }, // Orange star
    { color: '#FF4500', type: 'Red Giant', intensity: 10 }, // Red giant
    { color: '#FF6347', type: 'Red Dwarf', intensity: 8 }, // Small red star
    { color: '#87CEEB', type: 'Blue Giant', intensity: 20 }, // Hot blue star
    { color: '#FFFFFF', type: 'White Dwarf', intensity: 18 }, // White hot star
    { color: '#FFE4B5', type: 'Cream Star', intensity: 12 }, // Warm cream colored
    { color: '#FF69B4', type: 'Pink Giant', intensity: 15 }, // Exotic pink star
    { color: '#9370DB', type: 'Purple Star', intensity: 13 }  // Mystical purple star
  ]
  
  // Generate star system configuration
  let stars = []
  const starSeparation = 8 // Distance between binary/tertiary stars
  const starSizes = calculateSafeSizes(systemType, starSeparation)
  
  switch (systemType) {
    case SYSTEM_TYPES.BINARY:
      stars = [
        {
          ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
          size: starSizes[0],
          position: [-starSeparation/2, 0, 0],
          orbitalRadius: starSeparation/2,
          orbitalSpeed: 0.15,
          id: 'star_primary'
        },
        {
          ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
          size: starSizes[1],
          position: [starSeparation/2, 0, 0],
          orbitalRadius: starSeparation/2,
          orbitalSpeed: 0.15,
          id: 'star_secondary'
        }
      ]
      break
      
    case SYSTEM_TYPES.TERTIARY:
      // Stable hierarchical triple: close binary + distant third star
      const binaryDistance = 4
      const tertiaryDistance = 12
      stars = [
        {
          ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
          size: starSizes[0],
          position: [-binaryDistance/2, 0, 0],
          orbitalRadius: binaryDistance/2,
          orbitalSpeed: 0.2,
          id: 'star_primary'
        },
        {
          ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
          size: starSizes[1],
          position: [binaryDistance/2, 0, 0],
          orbitalRadius: binaryDistance/2,
          orbitalSpeed: 0.2,
          id: 'star_secondary'
        },
        {
          ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
          size: starSizes[2],
          position: [0, 0, tertiaryDistance],
          orbitalRadius: tertiaryDistance,
          orbitalSpeed: 0.15,
          id: 'star_tertiary'
        }
      ]
      break
      
    default: // SINGLE
      stars = [{
        ...sunTypes[Math.floor(Math.random() * sunTypes.length)],
        size: starSizes[0],
        position: [0, 0, 0],
        orbitalRadius: 0,
        orbitalSpeed: 0,
        id: 'star_primary'
      }]
  }
  
  // Calculate system center and minimum planet distance based on star configuration
  let systemRadius = systemType === SYSTEM_TYPES.SINGLE ? 0 : 
                    systemType === SYSTEM_TYPES.BINARY ? starSeparation :
                    Math.max(starSeparation, 12) // For tertiary
  
  // Ensure planets start at safe distances: 
  // - Single: Traditional 4-6 units from star
  // - Binary: Beyond both stars' influence zones
  // - Tertiary: Beyond the entire hierarchical system
  const minSafeDistance = systemType === SYSTEM_TYPES.SINGLE ? 4 : 
                         systemType === SYSTEM_TYPES.BINARY ? starSeparation * 1.5 :
                         16 // For tertiary, stay well clear of the entire system
  
  let currentRadius = Math.max(minSafeDistance, systemRadius + 3) + Math.random() * 2
  const planetOrbits = [] // Store planet orbital data for collision detection
  
  for (let i = 0; i < planetCount; i++) {
    // Safe spacing between planets
    const radiusX = currentRadius + 1.5 + Math.random() * 2 // 1.5-3.5 unit gaps
    const eccentricity = 0.1 + Math.random() * 0.3 // 0.1-0.4 eccentricity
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
      count: 40 + Math.floor(Math.random() * 60) // 40-100 asteroids
    }
  }
  
  return {
    planets,
    asteroidBelt,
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
  
  useFrame(() => {
    if (ringsRef.current && planetRef.current) {
      ringsRef.current.position.copy(planetRef.current.position)
      ringsRef.current.rotation.x = -Math.PI / 2 + Math.sin(Date.now() * 0.0005) * 0.1 // Slight wobble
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
  const angleRef = useRef(Math.random() * Math.PI * 2)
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
            const distance = moonRef.current.position.distanceTo(planet.ref.current.position)
            const collisionDistance = size + planet.size
            
            if (distance < collisionDistance) {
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

// Individual celestial body component
const CelestialBody = forwardRef(({ position, size, color, isSun = false, sunType = null }, ref) => {
  const internalRef = useRef()
  const meshRef = ref || internalRef
  const sunGeometry = useRef()
  const vertexOffsets = useRef([])
  const flareRef = useRef({ active: false, intensity: 1.0, nextFlare: Math.random() * 20 })
  
  // Initialize random offsets and vertex colors for sun animation
  useFrame(() => {
    if (isSun && sunType && sunGeometry.current && vertexOffsets.current.length === 0) {
      const geometry = sunGeometry.current
      const positionAttribute = geometry.attributes.position
      
      if (positionAttribute && positionAttribute.count > 0) {
        vertexOffsets.current = Array.from({ length: positionAttribute.count }, () => Math.random() * Math.PI * 2)
        
        // Always initialize vertex colors for suns
        const colors = []
        const baseColor = new THREE.Color(sunType.color)
        
        // Initialize all vertices with base color
        for (let i = 0; i < positionAttribute.count; i++) {
          colors.push(baseColor.r, baseColor.g, baseColor.b)
        }
        
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
        geometry.attributes.color.needsUpdate = true
      }
    }
  })
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.5
    }
  })
  
  useFrame((state) => {
    if (isSun && meshRef.current && sunGeometry.current && sunType) {
      const geometry = sunGeometry.current
      const time = state.clock.getElapsedTime() * 2
      
      // Solar flare event system
      if (time > flareRef.current.nextFlare) {
        flareRef.current.active = true
        flareRef.current.intensity = 1.0
        flareRef.current.nextFlare = time + 15 + Math.random() * 25 // Next flare in 15-40 seconds
      }
      
      // Update flare intensity (fade out over 3 seconds)
      if (flareRef.current.active) {
        flareRef.current.intensity -= 0.008 // Fade out
        if (flareRef.current.intensity <= 0) {
          flareRef.current.active = false
          flareRef.current.intensity = 1.0
        }
      }
      
      // Get position and color attributes
      const positionAttribute = geometry.attributes.position
      const colorAttribute = geometry.attributes.color
      
      if (positionAttribute && colorAttribute) {
        // Get base color components
        const baseColor = new THREE.Color(sunType.color)
        
        // Define brighter color variations for triangular faces with flare effects
        const getColorVariation = (baseColor, wave, sunType) => {
          // Apply solar flare intensity multiplier
          const flareMultiplier = flareRef.current.active ? (1.0 + flareRef.current.intensity * 1.5) : 1.0
          
          // Create dramatic bright color differences
          if (wave > 0.66) {
            // Bright level - very amplified color with flare boost
            return { 
              r: Math.min(1.0, baseColor.r * 2.2 * flareMultiplier), 
              g: Math.min(1.0, baseColor.g * 2.2 * flareMultiplier), 
              b: Math.min(1.0, baseColor.b * 2.2 * flareMultiplier) 
            }
          } else if (wave > 0.33) {
            // Medium level - amplified base color with flare boost
            return { 
              r: Math.min(1.0, baseColor.r * 1.4 * flareMultiplier), 
              g: Math.min(1.0, baseColor.g * 1.4 * flareMultiplier), 
              b: Math.min(1.0, baseColor.b * 1.4 * flareMultiplier) 
            }
          } else {
            // Dark level - still bright but dimmer, less flare effect
            return { 
              r: baseColor.r * 0.7 * (1.0 + flareMultiplier * 0.3), 
              g: baseColor.g * 0.7 * (1.0 + flareMultiplier * 0.3), 
              b: baseColor.b * 0.7 * (1.0 + flareMultiplier * 0.3) 
            }
          }
        }
        
        // Animate colors for triangular faces (3 vertices per face)
        for (let i = 0; i < positionAttribute.count; i += 3) {
          // Create multiple wave functions for more complex animation
          const faceIndex = Math.floor(i / 3)
          const primaryWave = Math.sin(time * 0.8 + vertexOffsets.current[faceIndex % vertexOffsets.current.length]) * 0.5 + 0.5
          const secondaryWave = Math.cos(time * 1.2 + vertexOffsets.current[faceIndex % vertexOffsets.current.length] * 0.7) * 0.3 + 0.7
          const combinedWave = (primaryWave + secondaryWave * 0.3) / 1.3
          
          const colorVar = getColorVariation(baseColor, combinedWave, sunType)
          
          // Apply the same color to all 3 vertices of this triangular face
          for (let j = 0; j < 3; j++) {
            colorAttribute.setXYZ(i + j, colorVar.r, colorVar.g, colorVar.b)
          }
        }
        
        colorAttribute.needsUpdate = true
      }
    }
  })
  
  if (isSun && sunType) {
    return (
      <mesh ref={meshRef} position={position} castShadow={false}>
        <icosahedronGeometry ref={sunGeometry} args={[size, 0]} />
        <meshBasicMaterial 
          vertexColors={true}
          flatShading={true}
        />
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

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * (0.3 + Math.random() * 0.4)
      meshRef.current.rotation.y += delta * (0.2 + Math.random() * 0.3)
      meshRef.current.rotation.z += delta * (0.1 + Math.random() * 0.2)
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
  const asteroids = []
  
  for (let i = 0; i < count; i++) {
    const radiusVariation = 0.96 + Math.random() * 0.08 // 96% to 104% of base radius
    const speedVariation = 0.8 + Math.random() * 0.4 // Speed variation
    const startAngle = Math.random() * Math.PI * 2 // Random starting position
    const size = 0.05 + Math.random() * 0.1 // Random size between 0.05 and 0.15
    const grayShade = 0.3 + Math.random() * 0.3 // Gray variation
    const color = `rgb(${Math.floor(grayShade * 255)}, ${Math.floor(grayShade * 255)}, ${Math.floor(grayShade * 255)})`
    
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
  const startTime = useRef(Date.now())
  
  useFrame(() => {
    const elapsed = (Date.now() - startTime.current) / 1000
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
  const angleRef = useRef(Math.random() * Math.PI * 2) // Random starting angle
  const [isColliding, setIsColliding] = useState(colliding)
  
  useFrame((state, delta) => {
    if (isColliding) return // Don't move if colliding
    
    angleRef.current += delta * speed
    if (planetRef.current) {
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


function SolarSystem({ systemType = null } = {}) {
  const [selectedSystemType, setSelectedSystemType] = useState(systemType)
  const [regenerateKey, setRegenerateKey] = useState(0)
  const [comets, setComets] = useState([])
  const [eclipseEffects, setEclipseEffects] = useState({})
  const nextCometTime = useRef(Math.random() * 30) // First comet in 0-30 seconds
  
  // Generate initial random solar system
  const initialSystem = useMemo(() => generateRandomSolarSystem(selectedSystemType), [selectedSystemType, regenerateKey])
  
  // Dynamic planets state for collision management
  const [planets, setPlanets] = useState(() => 
    initialSystem.planets.map((planet, index) => ({
      ...planet,
      id: `planet_${index}`,
      colliding: false,
      ref: null
    }))
  )
  
  // Update planets when system regenerates
  useEffect(() => {
    setPlanets(initialSystem.planets.map((planet, index) => ({
      ...planet,
      id: `planet_${index}`,
      colliding: false,
      ref: null
    })))
    setCollisionEffects([]) // Clear collision effects on regenerate
  }, [initialSystem])
  
  const [collisionEffects, setCollisionEffects] = useState([])
  
  // Calculate camera target based on system extent and type
  const cameraTarget = useMemo(() => {
    if (planets.length === 0) return [0, 0, 0]
    const maxRadius = Math.max(...planets.map(p => p.radiusX))
    const systemCenter = initialSystem.systemType === 'single' ? [0, 0, 0] : [0, 0, 0]
    return [systemCenter[0] - (maxRadius * 0.1), systemCenter[1], systemCenter[2]]
  }, [planets, initialSystem.systemType])
  
  // Handle planet collisions
  const handleCollision = useCallback((planetId1, planetId2, collisionPosition) => {
    setPlanets(currentPlanets => {
      const planet1 = currentPlanets.find(p => p.id === planetId1)
      const planet2 = currentPlanets.find(p => p.id === planetId2)
      
      if (!planet1 || !planet2 || planet1.colliding || planet2.colliding) return currentPlanets
      
      // Create collision effect
      setCollisionEffects(effects => [...effects, {
        id: `collision_${Date.now()}`,
        position: collisionPosition,
        timestamp: Date.now()
      }])
      
      // Mark planets as colliding
      const updatedPlanets = currentPlanets.map(planet => {
        if (planet.id === planetId1 || planet.id === planetId2) {
          return { ...planet, colliding: true }
        }
        return planet
      })
      
      // Create merged planet after delay
      setTimeout(() => {
        setPlanets(currentPlanets => {
          const currentPlanet1 = currentPlanets.find(p => p.id === planetId1)
          const currentPlanet2 = currentPlanets.find(p => p.id === planetId2)
          
          if (!currentPlanet1 || !currentPlanet2) return currentPlanets
          
          const mergedPlanet = mixPlanetProperties(currentPlanet1, currentPlanet2)
          
          // Remove colliding planets and add merged planet
          return currentPlanets
            .filter(p => p.id !== planetId1 && p.id !== planetId2)
            .concat([mergedPlanet])
        })
      }, 800) // Delay to show collision effect
      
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
  
  // Handle system type change
  const handleSystemTypeChange = (newType) => {
    setSelectedSystemType(newType)
    setRegenerateKey(prev => prev + 1)
  }
  
  // Handle regenerate system
  const regenerateSystem = () => {
    setRegenerateKey(prev => prev + 1)
  }
  
  // Comet spawning system
  const spawnComet = useCallback(() => {
    const angle = Math.random() * Math.PI * 2
    const startRadius = 80
    const endRadius = 100
    
    const startPosition = [
      Math.cos(angle) * startRadius,
      (Math.random() - 0.5) * 20,
      Math.sin(angle) * startRadius
    ]
    
    const endAngle = angle + Math.PI + (Math.random() - 0.5) * 0.8
    const endPosition = [
      Math.cos(endAngle) * endRadius,
      (Math.random() - 0.5) * 20,
      Math.sin(endAngle) * endRadius
    ]
    
    const newComet = {
      id: `comet_${Date.now()}_${Math.random()}`,
      startPosition,
      endPosition,
      duration: 12 + Math.random() * 8 // 12-20 seconds to cross
    }
    
    setComets(current => [...current, newComet])
    nextCometTime.current = Date.now() / 1000 + 45 + Math.random() * 60 // Next comet in 45-105 seconds
  }, [])
  
  // Remove completed comet
  const removeComet = useCallback((cometId) => {
    setComets(current => current.filter(c => c.id !== cometId))
  }, [])
  
  // Check for comet spawning
  const checkCometSpawning = useCallback(() => {
    const currentTime = Date.now() / 1000
    if (currentTime >= nextCometTime.current) {
      spawnComet()
    }
  }, [spawnComet])
  
  // Handle eclipse events
  const handleEclipse = useCallback((starIndex, eclipseStrength) => {
    setEclipseEffects(current => ({
      ...current,
      [starIndex]: Math.max(current[starIndex] || 0, eclipseStrength)
    }))
    
    // Fade eclipse effect over time
    setTimeout(() => {
      setEclipseEffects(current => ({
        ...current,
        [starIndex]: Math.max(0, (current[starIndex] || 0) - 0.1)
      }))
    }, 100)
  }, [])
  

  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas
        orthographic
        shadows
        camera={{ 
          position: [20, 15, 20], 
          zoom: 22,
          near: 0.1,
          far: 1000
        }}
        gl={{ 
          clearColor: '#000000',
          antialias: true,
          shadowMap: { enabled: true, type: THREE.PCFSoftShadowMap }
        }}
      >
        
        {/* Subtle decorative background stars */}
        <StarField count={3000} radius={300} />
        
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
        
        {/* Eclipse detection system */}
        <EclipseDetector 
          stars={initialSystem.stars} 
          planets={planets} 
          onEclipse={handleEclipse} 
        />
        
        {/* Lighting - Multiple point lights for multiple stars */}
        <ambientLight intensity={0.15} />
        {initialSystem.stars.map((star, index) => (
          <pointLight 
            key={star.id}
            position={star.position} 
            intensity={star.intensity * 0.8} // Reduce individual intensity for multiple stars
            color={star.color}
            castShadow={index === 0} // Only primary star casts shadows for performance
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
        {planets.map((planet) => (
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
            otherPlanets={planets.filter(p => p.id !== planet.id)}
            systemType={initialSystem.systemType}
            barycenter={[0, 0, 0]} // System barycenter at origin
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
              count={initialSystem.asteroidBelt.count}
              systemType={initialSystem.systemType}
              barycenter={[0, 0, 0]}
            />
          </>
        )}
        
        {/* Camera controls focusing on the visual center of the random system */}
        <OrbitControls 
          target={cameraTarget}
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          minDistance={15}
          maxDistance={80}
          zoomSpeed={0.5}
        />
      </Canvas>
    </div>
  )
}

export default SolarSystem
