import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Cone, Cylinder } from '@react-three/drei'
import * as THREE from 'three'

interface Temple3DProps {
  position?: [number, number, number]
  scale?: number
  color?: string
}

export const Temple3D = ({ position = [0, 0, 0], scale = 1, color = "#DAA520" }: Temple3DProps) => {
  const templeRef = useRef<THREE.Group>(null!)
  
  useFrame((state) => {
    if (templeRef.current) {
      templeRef.current.rotation.y += 0.003
      templeRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={templeRef} position={position} scale={scale}>
      {/* Temple Base */}
      <Box args={[2, 0.3, 2]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </Box>
      
      {/* Temple Pillars */}
      {[-0.6, -0.2, 0.2, 0.6].map((x, i) => (
        <Cylinder key={i} args={[0.08, 0.08, 1.2]} position={[x, 0.1, -0.8]}>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
        </Cylinder>
      ))}
      
      {[-0.6, -0.2, 0.2, 0.6].map((x, i) => (
        <Cylinder key={i + 4} args={[0.08, 0.08, 1.2]} position={[x, 0.1, 0.8]}>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
        </Cylinder>
      ))}

      {/* Side Pillars */}
      {[-0.6, 0.6].map((z, i) => (
        <Cylinder key={i + 8} args={[0.08, 0.08, 1.2]} position={[-0.8, 0.1, z]}>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
        </Cylinder>
      ))}
      
      {[-0.6, 0.6].map((z, i) => (
        <Cylinder key={i + 10} args={[0.08, 0.08, 1.2]} position={[0.8, 0.1, z]}>
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
        </Cylinder>
      ))}

      {/* Temple Roof */}
      <Box args={[2.2, 0.2, 2.2]} position={[0, 0.8, 0]}>
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </Box>

      {/* Temple Dome */}
      <Cone args={[0.8, 1]} position={[0, 1.4, 0]} rotation={[0, 0, 0]}>
        <meshStandardMaterial color="#CD853F" roughness={0.3} metalness={0.5} />
      </Cone>

      {/* Sacred Flame */}
      <Cone args={[0.1, 0.3]} position={[0, 2, 0]} rotation={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#FF4500" 
          emissive="#FF2500"
          emissiveIntensity={0.5}
        />
      </Cone>

      {/* Inner Sanctum */}
      <Box args={[1.2, 0.8, 1.2]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#8B4513" roughness={0.6} metalness={0.2} />
      </Box>
    </group>
  )
}