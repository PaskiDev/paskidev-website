import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { useRef, forwardRef } from 'react'
import * as THREE from 'three'

// Elliptical orbit component
function EllipticalOrbit({ radiusX, radiusY }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[radiusX, radiusY, 1]}>
      <ringGeometry args={[0.998, 1.002, 64]} />
      <meshBasicMaterial color="#666666" transparent opacity={0.4} />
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

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[size, 0]} />
      <meshStandardMaterial 
        color={color}
        emissive={isSun ? color : '#000000'}
        emissiveIntensity={isSun ? 0.5 : 0}
      />
    </mesh>
  )
})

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
        camera={{ 
          position: [0, 30, 0], 
          zoom: 30,
          near: 0.1,
          far: 1000
        }}
        gl={{ 
          clearColor: '#000000',
          antialias: true 
        }}
      >
        
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <pointLight position={[0, 0, 0]} intensity={1.5} color="#ffffff" />
        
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
        <OrbitingPlanet radiusX={10} radiusY={6} speed={0.4} size={0.6} color="#feca57" />
        <OrbitingPlanet radiusX={13} radiusY={7.8} speed={0.3} size={0.8} color="#ff9ff3" />
        <OrbitingPlanet radiusX={16} radiusY={9.6} speed={0.2} size={0.7} color="#ff6348" />
        <OrbitingPlanet radiusX={19} radiusY={11.4} speed={0.15} size={0.6} color="#a55eea" />
        <OrbitingPlanet radiusX={22} radiusY={13.2} speed={0.1} size={0.5} color="#26de81" />
        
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
