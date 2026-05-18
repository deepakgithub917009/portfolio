import { useRef, useMemo, Suspense, lazy } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function GlowOrb({ position, color, speed, distort, scale }) {
  const ref = useRef()
  useFrame(s => {
    if (!ref.current) return
    ref.current.rotation.x = s.clock.elapsedTime * speed * 0.3
    ref.current.rotation.y = s.clock.elapsedTime * speed * 0.5
  })
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.8}>
      <Sphere ref={ref} args={[1,48,48]} scale={scale} position={position}>
        <MeshDistortMaterial
          color={color} distort={distort} speed={2.8}
          roughness={0.1} metalness={0.9}
          emissive={color} emissiveIntensity={0.18}
          transparent opacity={0.82}
        />
      </Sphere>
    </Float>
  )
}

function WireRing({ position, color }) {
  const ref = useRef()
  useFrame(s => {
    if (!ref.current) return
    ref.current.rotation.x = s.clock.elapsedTime * 0.38
    ref.current.rotation.y = s.clock.elapsedTime * 0.55
  })
  return (
    <Float speed={1.8} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[1.5, 0.028, 6, 50]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
    </Float>
  )
}

function Particles() {
  const count = 150
  const pos = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i*3]   = (Math.random()-0.5)*22
      arr[i*3+1] = (Math.random()-0.5)*22
      arr[i*3+2] = (Math.random()-0.5)*22
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame(s => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.028
    ref.current.rotation.x = s.clock.elapsedTime * 0.012
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00e5a0" size={0.04} transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

function HelixRings() {
  const g = useRef()
  useFrame(s => { if (g.current) g.current.rotation.y = s.clock.elapsedTime * 0.22 })
  return (
    <group ref={g} position={[3.2, 0, -2.5]}>
      {Array.from({length:6},(_,i) => ({
        y: (i-2.5)*0.72,
        color: i%2===0 ? '#00e5a0' : '#7c6fff',
        s: 0.55+Math.sin(i*0.85)*0.18,
      })).map((r,i) => (
        <mesh key={i} position={[0,r.y,0]} rotation={[Math.PI/2,0,i*0.42]}>
          <torusGeometry args={[r.s, 0.022, 6, 40]} />
          <meshBasicMaterial color={r.color} transparent opacity={0.48} />
        </mesh>
      ))}
    </group>
  )
}

function CamRig() {
  useFrame(state => {
    state.camera.position.x += (state.mouse.x*0.5 - state.camera.position.x)*0.04
    state.camera.position.y += (state.mouse.y*0.3 - state.camera.position.y)*0.04
    state.camera.lookAt(0,0,0)
  })
  return null
}

export default function Scene3D() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <div style={{ position:'absolute', inset:0, zIndex:0 }}>
      <Canvas 
        camera={{ position:[0,0,6.5], fov:58 }} 
        gl={{ antialias:!isMobile, alpha:true, powerPreference: 'high-performance' }} 
        dpr={isMobile ? 1 : [1, 1.3]}
      >
        <CamRig />
        <ambientLight intensity={0.25} />
        <pointLight position={[5,5,5]}   intensity={0.9}   color="#00e5a0" />
        <pointLight position={[-5,-3,3]} intensity={0.65} color="#7c6fff" />

        <Stars radius={55} depth={28} count={300} factor={2} saturation={0} fade speed={0.4} />
        <Particles />

        <GlowOrb position={[-3.8,1.2,-1]}  color="#00e5a0" speed={1.2} distort={0.42} scale={1.1} />
        <GlowOrb position={[3.6,-1.1,-2]}  color="#7c6fff" speed={0.9} distort={0.33} scale={0.8} />
        <GlowOrb position={[0.5,2.8,-3.5]} color="#ff6b6b" speed={1.6} distort={0.5}  scale={0.5} />

        <WireRing position={[-3.8,1.2,-1]}  color="#00e5a0" />
        <WireRing position={[3.6,-1.1,-2]}  color="#7c6fff" />

        <HelixRings />

        {/* Grid floor */}
        <mesh rotation={[-Math.PI/2,0,0]} position={[0,-3.5,0]}>
          <planeGeometry args={[32,32,24,24]} />
          <meshBasicMaterial color="#00e5a0" wireframe transparent opacity={0.035} />
        </mesh>
      </Canvas>
    </div>
  )
}
