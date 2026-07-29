import React from 'react';
import { CameraRig } from './CameraRig';
import { SceneLighting } from './SceneLighting';
import { FloatingTechnology } from './FloatingTechnology';
import { ParticleField } from './ParticleField';

export const DeveloperScene = ({ heroStyle = 'developer_workspace', particleDensity = 'medium' }) => {
  return (
    <>
      <SceneLighting />
      <CameraRig>
        <ParticleField density={particleDensity} />

        {heroStyle === 'developer_workspace' && (
          <group position={[0, 0, 0]}>
            <FloatingTechnology />
          </group>
        )}

        {heroStyle === 'technology_orbit' && (
          <group position={[0, 0, 0]}>
            <FloatingTechnology />
          </group>
        )}

        {heroStyle === 'abstract_network' && (
          <group position={[0, 0, 0]}>
            <ParticleField density="high" />
          </group>
        )}

        {heroStyle === 'minimal_geometry' && (
          <group position={[0, 0, 0]}>
            <mesh position={[0, 0, 0]}>
              <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />
              <meshStandardMaterial color="#6366f1" wireframe />
            </mesh>
          </group>
        )}
      </CameraRig>
    </>
  );
};
