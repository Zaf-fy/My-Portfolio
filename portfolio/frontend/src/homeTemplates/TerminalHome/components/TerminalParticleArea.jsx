import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getActiveProfileImageUrl } from '../../../utils/getActiveProfileImageUrl';
import { scanProfilePortrait } from '../particle/scanProfilePortrait';
import { normalisePortraitBounds } from '../particle/normalisePortraitBounds';

// ----------------------------------------------------
// CODE SYMBOL </ > GENERATOR
// ----------------------------------------------------
function generateCodePoints(targetCount) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Left Angle Bracket <
  ctx.beginPath();
  ctx.moveTo(150, 180);
  ctx.lineTo(70, 256);
  ctx.lineTo(150, 332);
  ctx.stroke();

  // Forward Slash /
  ctx.beginPath();
  ctx.moveTo(290, 150);
  ctx.lineTo(220, 362);
  ctx.stroke();

  // Right Angle Bracket >
  ctx.beginPath();
  ctx.moveTo(362, 180);
  ctx.lineTo(442, 256);
  ctx.lineTo(362, 332);
  ctx.stroke();

  const data = ctx.getImageData(0, 0, 512, 512).data;
  const raw = [];
  for (let y = 0; y < 512; y += 2) {
    for (let x = 0; x < 512; x += 2) {
      const idx = (y * 512 + x) * 4;
      if (data[idx] > 200) {
        const px = ((x / 512) - 0.5) * 2.3;
        const py = -(((y / 512) - 0.5) * 1.6);
        raw.push(px, py, (Math.random() - 0.5) * 0.05);
      }
    }
  }

  return normalisePortraitBounds(raw, targetCount);
}

// ----------------------------------------------------
// REACT ATOM SYMBOL GENERATOR
// ----------------------------------------------------
function generateReactAtomPoints(targetCount) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 14;

  ctx.save();
  ctx.translate(256, 256);

  // 3 Orbit Ellipses
  ctx.beginPath();
  ctx.ellipse(0, 0, 180, 68, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, 0, 180, 68, Math.PI / 3, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, 0, 180, 68, -Math.PI / 3, 0, Math.PI * 2);
  ctx.stroke();

  // Nucleus
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  const data = ctx.getImageData(0, 0, 512, 512).data;
  const raw = [];
  for (let y = 0; y < 512; y += 2) {
    for (let x = 0; x < 512; x += 2) {
      const idx = (y * 512 + x) * 4;
      if (data[idx] > 200) {
        const px = ((x / 512) - 0.5) * 2.2;
        const py = -(((y / 512) - 0.5) * 1.8);
        raw.push(px, py, (Math.random() - 0.5) * 0.05);
      }
    }
  }

  return normalisePortraitBounds(raw, targetCount);
}

// ----------------------------------------------------
// DATABASE CYLINDER GENERATOR
// ----------------------------------------------------
function generateDatabasePoints(targetCount) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';

  // Top Disk
  ctx.beginPath();
  ctx.ellipse(256, 140, 160, 48, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Middle Arc
  ctx.beginPath();
  ctx.ellipse(256, 240, 160, 48, 0, 0, Math.PI);
  ctx.stroke();

  // Bottom Arc
  ctx.beginPath();
  ctx.ellipse(256, 340, 160, 48, 0, 0, Math.PI);
  ctx.stroke();

  // Vertical Edges
  ctx.beginPath();
  ctx.moveTo(96, 140);
  ctx.lineTo(96, 340);
  ctx.moveTo(416, 140);
  ctx.lineTo(416, 340);
  ctx.stroke();

  const data = ctx.getImageData(0, 0, 512, 512).data;
  const raw = [];
  for (let y = 0; y < 512; y += 2) {
    for (let x = 0; x < 512; x += 2) {
      const idx = (y * 512 + x) * 4;
      if (data[idx] > 200) {
        const px = ((x / 512) - 0.5) * 2.1;
        const py = -(((y / 512) - 0.5) * 2.0);
        raw.push(px, py, (Math.random() - 0.5) * 0.05);
      }
    }
  }

  return normalisePortraitBounds(raw, targetCount);
}

// ----------------------------------------------------
// THREE.JS MESH MORPH ENGINE
// ----------------------------------------------------
function ParticleMesh({ profile, particleCount, onShapeChange }) {
  const meshRef = useRef();
  const activeImageUrl = getActiveProfileImageUrl(profile);
  const cacheKey = [activeImageUrl, profile?.updatedAt, particleCount, 'scanner-v3'].join('|');

  const [portraitPoints, setPortraitPoints] = useState(null);

  // Invalidate cache and scan portrait whenever active image URL changes
  useEffect(() => {
    if (!activeImageUrl) return;
    setPortraitPoints(null);
    scanProfilePortrait(activeImageUrl, particleCount, (pts) => {
      setPortraitPoints(pts);
    });
  }, [cacheKey, particleCount]);

  const shapes = useMemo(() => {
    const code = generateCodePoints(particleCount);
    const reactAtom = generateReactAtomPoints(particleCount);
    const database = generateDatabasePoints(particleCount);
    return { code, reactAtom, database };
  }, [particleCount]);

  // SINGLE SOURCE OF TRUTH SEQUENCE: PORTRAIT -> CODE -> REACT -> DATABASE (NO BRAIN)
  const shapeSequence = ['PORTRAIT', 'CODE', 'REACT', 'DATABASE'];

  const shapeData = useMemo(() => [
    portraitPoints || shapes.code,
    shapes.code,
    shapes.reactAtom,
    shapes.database
  ], [portraitPoints, shapes]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = portraitPoints || shapes.code;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    return geo;
  }, [portraitPoints, shapes]);

  const stateRef = useRef({
    currentIndex: 0,
    nextIndex: 1,
    progress: 0,
    holdTime: 0
  });

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const positions = meshRef.current.geometry.attributes.position.array;
    const s = stateRef.current;
    s.holdTime += delta;

    // Portrait hold: 4.0s, other shapes hold: 1.8s
    const holdDuration = s.currentIndex === 0 ? 4.0 : 1.8;

    if (s.holdTime < holdDuration) {
      // HOLD PHASE: Minimal settled noise (0.005 max)
      const currentPts = shapeData[s.currentIndex];
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const floatWave = Math.sin(state.clock.elapsedTime * 1.2 + i * 0.05) * 0.005;
        positions[idx] = currentPts[idx] + floatWave;
        positions[idx + 1] = currentPts[idx + 1] + floatWave;
        positions[idx + 2] = currentPts[idx + 2];
      }
    } else {
      // MORPH PHASE: Smooth quadratic ease + transition scatter
      s.progress += delta * 0.7;
      const t = Math.min(s.progress, 1);
      const easeT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

      const fromPts = shapeData[s.currentIndex];
      const toPts = shapeData[s.nextIndex];
      const scatterNoise = Math.sin(t * Math.PI) * 0.16;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const jitter = Math.sin(i * 17 + state.clock.elapsedTime * 3) * scatterNoise;
        positions[idx] = THREE.MathUtils.lerp(fromPts[idx], toPts[idx], easeT) + jitter;
        positions[idx + 1] = THREE.MathUtils.lerp(fromPts[idx + 1], toPts[idx + 1], easeT) + jitter;
        positions[idx + 2] = THREE.MathUtils.lerp(fromPts[idx + 2], toPts[idx + 2], easeT);
      }

      if (t >= 1) {
        s.holdTime = 0;
        s.progress = 0;
        s.currentIndex = s.nextIndex;
        s.nextIndex = (s.nextIndex + 1) % shapeSequence.length;
        // Update header label ONLY when target buffer actually switches!
        if (onShapeChange) onShapeChange(shapeSequence[s.currentIndex]);
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.035}
        color="#D783FF"
        transparent
        opacity={0.88}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export const TerminalParticleArea = ({ profile, profileImage, name, onShapeChange }) => {
  const [hasError, setHasError] = useState(false);
  const activeImageUrl = getActiveProfileImageUrl(profile) || profileImage;

  // Desktop: 6,500 particles (Tablet: 3,500, Mobile: 1,800)
  const particleCount = typeof window !== 'undefined'
    ? (window.innerWidth < 640 ? 1800 : window.innerWidth < 1024 ? 3500 : 6500)
    : 6500;

  if (hasError || !activeImageUrl) {
    // Neutral fallback silhouette if active image unavailable
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center font-mono text-xs text-purple-400 bg-[#040718]">
        <span className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-xl font-bold mb-2">
          ?
        </span>
        <span className="text-[10px] text-slate-400">PROFILE_IMAGE_UNAVAILABLE</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden bg-[#040718]">
      <Canvas
        orthographic
        camera={{ left: -1.7, right: 1.7, top: 1.7, bottom: -1.7, near: 0.1, far: 10 }}
        onError={() => setHasError(true)}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <ParticleMesh
          profile={profile}
          particleCount={particleCount}
          onShapeChange={onShapeChange}
        />
      </Canvas>
    </div>
  );
};
