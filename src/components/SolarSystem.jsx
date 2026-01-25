import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { useRef, forwardRef } from 'react'
import * as THREE from 'three'

// Elliptical orbit component
function EllipticalOrbit({ radiusX, radiusY }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[radiusX, radiusY, 1]} receiveShadow>
      <ringGeometry args={[0.998, 1.002, 64]} />
      <meshBasicMaterial color="#333333" transparent opacity={0.4} />
    </mesh>
  )
}

// Individual celestial body component
const CelestialBody = forwardRef(({ position, size, color, isSun = false }, ref) => {
  const internalRef = useRef()
  const meshRef = ref || internalRef
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.5
    }
  })

  // Special sun material with animated color texture
  if (isSun) {
    const sunGeometry = useRef()
    const vertexOffsets = useRef([])
    
    useFrame((state) => {
      if (sunGeometry.current) {
        const geometry = sunGeometry.current
        const positionAttribute = geometry.attributes.position
        
        // Initialize color attribute and offsets if needed
        if (!geometry.attributes.color) {
          const colors = new Float32Array(positionAttribute.count * 3)
          geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
          
          // Create random time offsets for each vertex
          vertexOffsets.current = []
          for (let i = 0; i < positionAttribute.count; i++) {
            vertexOffsets.current.push(Math.random() * Math.PI * 2)
          }
        }
        
        const colorAttribute = geometry.attributes.color
        const time = state.clock.elapsedTime
        
        // Animate colors for each vertex
        for (let i = 0; i < positionAttribute.count; i++) {
          // Create a wave function with different phase for each vertex
          const wave = Math.sin(time * 0.8 + vertexOffsets.current[i]) * 0.5 + 0.5
          
          // Interpolate from red (0) to yellow (1)
          const red = 1.0
          const green = 0.1 + wave * 0.9  // From 0.1 (red) to 1.0 (yellow)
          const blue = 0.0
          
          colorAttribute.setXYZ(i, red, green, blue)
        }
        
        colorAttribute.needsUpdate = true
      }
    })
    
    return (
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry ref={sunGeometry} args={[size, 2]} />
        <meshStandardMaterial 
          vertexColors={true}
          emissive="#ff4400"
          emissiveIntensity={2.0}
          roughness={0.1}
          metalness={0.1}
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

// Individual orbiting asteroid component
function OrbitingAsteroid({ radiusX, radiusY, speed, size, color, startAngle = 0 }) {
  const asteroidRef = useRef()
  const angleRef = useRef(startAngle)
  
  useFrame((state, delta) => {
    angleRef.current += delta * speed
    if (asteroidRef.current) {
      const x = radiusX * Math.cos(angleRef.current)
      const z = radiusY * Math.sin(angleRef.current)
      asteroidRef.current.position.set(x, 0, z)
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

// Asteroid belt component with individual orbiting asteroids
function AsteroidBelt({ radiusX, radiusY, speed = 0.25, count = 50 }) {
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
      />
    )
  }
  
  return <>{asteroids}</>
}

// Orbiting planet component with elliptical orbit
function OrbitingPlanet({ radiusX, radiusY, speed, size, color }) {
  const planetRef = useRef()
  const angleRef = useRef(0)
  
  useFrame((state, delta) => {
    angleRef.current += delta * speed
    if (planetRef.current) {
      const x = radiusX * Math.cos(angleRef.current)
      const z = radiusY * Math.sin(angleRef.current)
      planetRef.current.position.set(x, 0, z)
    }
  })

  return (
    <>
      <EllipticalOrbit radiusX={radiusX} radiusY={radiusY} />
      <CelestialBody 
        ref={planetRef}
        position={[radiusX, 0, 0]} 
        size={size} 
        color={color} 
      />
    </>
  )
}

function SolarSystem() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas
        orthographic
        shadows
        camera={{ 
          position: [0, 30, 0], 
          zoom: 15,
          near: 0.1,
          far: 1000
        }}
        gl={{ 
          clearColor: '#000000',
          antialias: true,
          shadowMap: { enabled: true, type: THREE.PCFSoftShadowMap }
        }}
      >
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <pointLight 
          position={[0, 0, 0]} 
          intensity={8} 
          color="#ffaa44" 
          castShadow 
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={0.5}
          shadow-camera-far={100}
          shadow-bias={-0.0001}
          distance={0}
          decay={0}
        />
        
        {/* Sun - at the center */}
        <CelestialBody 
          position={[0, 0, 0]} 
          size={2} 
          color="#ffff00" 
          isSun={true}
        />
        
        {/* Planets with elliptical orbits */}
        <OrbitingPlanet radiusX={4} radiusY={2.4} speed={1} size={0.3} color="#ff3838" />
        <OrbitingPlanet radiusX={6} radiusY={3.6} speed={0.8} size={0.4} color="#00d2d3" />
        <OrbitingPlanet radiusX={8} radiusY={4.8} speed={0.6} size={0.5} color="#2e86de" />
        <OrbitingPlanet radiusX={9} radiusY={5.4} speed={0.4} size={0.6} color="#feca57" />
        
        {/* Asteroid Belt - positioned between 4th and 5th planets with larger margins */}
        <EllipticalOrbit radiusX={12} radiusY={7.2} />
        <AsteroidBelt radiusX={12} radiusY={7.2} count={80} />
        
        <OrbitingPlanet radiusX={15} radiusY={9} speed={0.3} size={0.8} color="#ff9ff3" />
        <OrbitingPlanet radiusX={18} radiusY={10.8} speed={0.2} size={0.7} color="#ff6348" />
        <OrbitingPlanet radiusX={21} radiusY={12.6} speed={0.15} size={0.6} color="#a55eea" />
        <OrbitingPlanet radiusX={24} radiusY={14.4} speed={0.1} size={0.5} color="#26de81" />
        
        {/* Camera controls focusing on the sun */}
        <OrbitControls 
          target={[0, 0, 0]}
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          minDistance={5}
          maxDistance={50}
        />
      </Canvas>
    </div>
  )
}

export default SolarSystem
