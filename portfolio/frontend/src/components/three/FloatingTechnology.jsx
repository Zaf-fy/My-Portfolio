import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export const FloatingTechnology = () => {
  const mesh1 = useRef();
  const mesh2 = useRef();
  const mesh3 = useRef();
  const mesh4 = useRef();

  useFrame((state, delta) => {
    if (mesh1.current) mesh1.current.rotation.y += delta * 0.4;
    if (mesh2.current) mesh2.current.rotation.x += delta * 0.3;
    if (mesh3.current) mesh3.current.rotation.z += delta * 0.5;
    if (mesh4.current) mesh4.current.rotation.y += delta * 0.2;
  });

  return (
    <group>
      {/* React / Frontend Icosahedron */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={mesh1} position={[-2.5, 1.2, 0]}>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#38bdf8" wireframe />
        </mesh>
      </Float>

      {/* Node.js / Backend Torus */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh ref={mesh2} position={[2.5, -1.0, 0.5]}>
          <torusGeometry args={[0.5, 0.2, 16, 32]} />
          <meshStandardMaterial color="#10b981" roughness={0.3} />
        </mesh>
      </Float>

      {/* MongoDB Atlas Octahedron */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={2}>
        <mesh ref={mesh3} position={[2.2, 1.5, -1]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#6366f1" metalness={0.5} />
        </mesh>
      </Float>

      {/* JavaScript Core Dodecahedron */}
      <Float speed={2.2} rotationIntensity={1} floatIntensity={1.8}>
        <mesh ref={mesh4} position={[-2.2, -1.4, -0.5]}>
          <dodecahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
};
