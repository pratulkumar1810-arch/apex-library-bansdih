import { useRef, useMemo, useState } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function StarField({ count = 3000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
      const r = Math.random();
      if (r < 0.33) { col[i*3] = 0.42; col[i*3+1] = 0.39; col[i*3+2] = 1; }
      else if (r < 0.66) { col[i*3] = 0; col[i*3+1] = 0.83; col[i*3+2] = 1; }
      else { col[i*3] = 1; col[i*3+1] = 0.84; col[i*3+2] = 0.61; }
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.005;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.003) * 0.05;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial vertexColors size={0.15} sizeAttenuation transparent opacity={0.8} />
    </points>
  );
}

function FloatingPlanet({ position, color, scale, speed }: { position: [number, number, number]; color: string; scale: number; speed: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * speed * 0.1;
      mesh.current.rotation.y = state.clock.elapsedTime * speed * 0.15;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.8}>
      <Sphere ref={mesh} args={[1, 32, 32]} position={position} scale={scale}>
        <MeshDistortMaterial color={color} distort={0.3} speed={2} roughness={0.3} metalness={0.8} transparent opacity={0.6} />
      </Sphere>
    </Float>
  );
}

function NebulaClouds() {
  const clouds = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (clouds.current) clouds.current.rotation.y = state.clock.elapsedTime * 0.01;
  });
  return (
    <group ref={clouds}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[Math.sin(i * 1.3) * 15, Math.cos(i * 0.8) * 10, -20 + i * 5]}>
          <sphereGeometry args={[3 + Math.random() * 2, 16, 16]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#6C63FF' : i % 3 === 1 ? '#00D4FF' : '#7B2FF7'} transparent opacity={0.03} />
        </mesh>
      ))}
    </group>
  );
}

function ShootingStar() {
  const ref = useRef<THREE.Mesh>(null);
  const [startPos] = useState(() => ({ x: -30, y: 15 + Math.random() * 15, z: 10 }));
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.x += delta * 15;
      ref.current.position.y -= delta * 8;
      if (ref.current.position.x > 40) {
        ref.current.position.x = -30;
        ref.current.position.y = 15 + Math.random() * 15;
      }
    }
  });
  return (
    <mesh ref={ref} position={[startPos.x, startPos.y, startPos.z]}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#FFD700" transparent opacity={0.9} />
    </mesh>
  );
}

export function UniverseBackground({ mobile = false }: { mobile?: boolean }) {
  const starCount = mobile ? 1800 : 3000;
  return (
    <div className="universe-background fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas dpr={[1, mobile ? 1.35 : 2]} gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: true }} camera={{ position: [0, 0, 50], fov: 60 }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#6C63FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#00D4FF" />
        <StarField count={starCount} />
        <NebulaClouds />
        <FloatingPlanet position={[12, 8, -15]} color="#6C63FF" scale={1.5} speed={1.2} />
        <FloatingPlanet position={[-15, -5, -20]} color="#00D4FF" scale={0.8} speed={0.8} />
        <FloatingPlanet position={[8, -10, -25]} color="#FF6B9D" scale={0.5} speed={1.5} />
        <FloatingPlanet position={[-8, 12, -30]} color="#FFD700" scale={0.3} speed={2} />
        <ShootingStar />
      </Canvas>
    </div>
  );
}
