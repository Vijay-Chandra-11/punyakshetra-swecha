import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Float } from '@react-three/drei'
import { Temple3D } from './Temple3D'
import { Suspense } from 'react'

interface Scene3DProps {
  className?: string
  autoRotate?: boolean
  temples?: number
}

export const Scene3D = ({ className = "", autoRotate = true, temples = 3 }: Scene3DProps) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 5, 0]} intensity={0.8} color="#FFD700" />
        
        <Suspense fallback={null}>
          <Environment preset="sunset" />
          
          {/* Multiple Floating Temples */}
          {Array.from({ length: temples }, (_, i) => (
            <Float
              key={i}
              speed={1 + i * 0.2}
              rotationIntensity={0.3}
              floatIntensity={0.5}
            >
              <Temple3D
                position={[
                  (i - 1) * 4 + Math.sin(i) * 2,
                  Math.cos(i) * 0.5,
                  Math.cos(i * 2) * 3
                ]}
                scale={0.8 + Math.sin(i) * 0.2}
                color={i % 2 === 0 ? "#DAA520" : "#CD853F"}
              />
            </Float>
          ))}
          
          {/* Particles/Orbs */}
          {Array.from({ length: 20 }, (_, i) => (
            <Float
              key={`orb-${i}`}
              speed={2 + i * 0.1}
              rotationIntensity={0.1}
              floatIntensity={2}
            >
              <mesh
                position={[
                  (Math.random() - 0.5) * 20,
                  Math.random() * 10,
                  (Math.random() - 0.5) * 20
                ]}
              >
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshStandardMaterial
                  color="#FFD700"
                  emissive="#FFB000"
                  emissiveIntensity={0.3}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            </Float>
          ))}
        </Suspense>
        
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          autoRotate={autoRotate}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={5}
          maxDistance={15}
        />
      </Canvas>
    </div>
  )
}