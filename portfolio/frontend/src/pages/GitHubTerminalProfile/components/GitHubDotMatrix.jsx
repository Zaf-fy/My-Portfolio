import React, { useRef, useEffect, useState } from 'react';

// ==================================================
// CONFIGURATION & CONSTANTS
// ==================================================
const TARGET_KEYS = {
  CODE: 'CODE',
  REACT: 'REACT',
  NODE_JS: 'NODE_JS',
  GITHUB: 'GITHUB',
};

const STAGE_CONFIG = {
  [TARGET_KEYS.CODE]: {
    label: 'VISUAL_MAP :: CODE',
    status: '> identity.jsx_compiled',
  },
  [TARGET_KEYS.REACT]: {
    label: 'VISUAL_MAP :: REACT',
    status: '> react_runtime_active',
  },
  [TARGET_KEYS.NODE_JS]: {
    label: 'VISUAL_MAP :: NODE_JS',
    status: '> node_backend_active',
  },
  [TARGET_KEYS.GITHUB]: {
    label: 'VISUAL_MAP :: GITHUB',
    status: '> github_sync_online',
  },
};

// Animation Timings (ms)
const HOLD_DURATION = 2400;  // Symbol hold duration
const MORPH_DURATION = 1200; // Smooth morph transition duration

// Target Centring Padding & Scale Configuration
const TARGET_PADDING = {
  symbol: { horizontal: 50, vertical: 50, scale: 0.75 },
};

// Visual Offsets to ensure exact geometric centring for asymmetrical shapes
const TARGET_VISUAL_OFFSETS = {
  [TARGET_KEYS.CODE]: { x: 0, y: 0 },
  [TARGET_KEYS.REACT]: { x: 0, y: 0 },
  [TARGET_KEYS.NODE_JS]: { x: 0, y: 0 },
  [TARGET_KEYS.GITHUB]: { x: 0, y: 0 },
};

const isDev = process.env.NODE_ENV !== 'production';

const devLog = (...args) => {
  if (isDev) {
    console.log('[DotMatrix Engine]', ...args);
  }
};

// Math Helpers
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function lerp(start, end, progress) {
  return start + (end - start) * progress;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function deterministicWave(idx) {
  return Math.sin(idx * 12.9898) * 0.5 + Math.cos(idx * 4.1414) * 0.5;
}

const getDeviceParticleCount = (width) => {
  if (width >= 1024) return 1600; // Desktop
  if (width >= 640) return 1100;  // Tablet
  return 700;                     // Mobile
};

// ==================================================
// OFFSCREEN CANVAS SAMPLING UTILITIES
// ==================================================
const createOffscreenCanvas = (w = 512, h = 512) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  return { canvas, ctx, w, h };
};

const samplePixels = (ctx, w, h, step = 6) => {
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const pts = [];

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const idx = (y * w + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      if (a > 25) {
        const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        pts.push({
          x,
          y,
          r,
          g,
          b,
          alpha: a / 255,
          radius: 1.8,
          isEdge: lum > 0.4,
        });
      }
    }
  }
  return pts;
};

// ==================================================
// LOCAL SYMBOL TARGET GENERATORS (512 x 512 Source Size)
// ==================================================

// 1. CODE SYMBOL (</>)
const generateCodeTarget = () => {
  const { ctx, w, h } = createOffscreenCanvas(512, 512);
  ctx.strokeStyle = '#a855f7';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // <
  ctx.beginPath();
  ctx.moveTo(170, 180);
  ctx.lineTo(80, 256);
  ctx.lineTo(170, 332);
  ctx.stroke();

  // /
  ctx.beginPath();
  ctx.moveTo(300, 130);
  ctx.lineTo(212, 382);
  ctx.stroke();

  // >
  ctx.beginPath();
  ctx.moveTo(342, 180);
  ctx.lineTo(432, 256);
  ctx.lineTo(342, 332);
  ctx.stroke();

  return samplePixels(ctx, w, h, 6);
};

// 2. REACT ATOM SYMBOL
const generateReactTarget = () => {
  const { ctx, w, h } = createOffscreenCanvas(512, 512);

  // Center Nucleus
  ctx.fillStyle = '#22d3ee';
  ctx.beginPath();
  ctx.arc(256, 256, 26, 0, Math.PI * 2);
  ctx.fill();

  // 3 Orbits
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 16;

  const orbitAngles = [0, Math.PI / 3, (Math.PI * 2) / 3];
  orbitAngles.forEach((angle) => {
    ctx.save();
    ctx.translate(256, 256);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, 185, 70, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  return samplePixels(ctx, w, h, 6);
};

// 3. NODE.JS SYMBOL (Hexagon + Text)
const generateNodeJsTarget = () => {
  const { ctx, w, h } = createOffscreenCanvas(512, 512);

  // Hexagon
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 20;
  ctx.beginPath();
  const radius = 185;
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const x = 256 + radius * Math.cos(angle);
    const y = 256 + radius * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Text
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 84px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NODE', 256, 256);

  return samplePixels(ctx, w, h, 6);
};

// 4. GITHUB SYMBOL (Git branch mark)
const generateGitHubTarget = () => {
  const { ctx, w, h } = createOffscreenCanvas(512, 512);

  ctx.strokeStyle = '#c084fc';
  ctx.fillStyle = '#c084fc';
  ctx.lineWidth = 22;

  // Trunk
  ctx.beginPath();
  ctx.moveTo(190, 100);
  ctx.lineTo(190, 412);
  ctx.stroke();

  // Branch
  ctx.beginPath();
  ctx.moveTo(190, 280);
  ctx.bezierCurveTo(190, 210, 310, 240, 322, 150);
  ctx.stroke();

  const drawNodeCircle = (cx, cy) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();
  };

  drawNodeCircle(190, 120);
  drawNodeCircle(190, 390);
  drawNodeCircle(322, 150);

  return samplePixels(ctx, w, h, 6);
};

// ==================================================
// CENTRING & NORMALIZATION (Real Non-Empty Bounding Box)
// ==================================================
const normalizeAndCenterTarget = (
  rawPoints,
  viewport,
  particleCount = 1600,
  visualOffset = { x: 0, y: 0 }
) => {
  const vpWidth = viewport.width;
  const vpHeight = viewport.height;
  const paddingConfig = TARGET_PADDING.symbol;

  const horizPadding = paddingConfig.horizontal;
  const vertPadding = paddingConfig.vertical;
  const targetScaleFactor = paddingConfig.scale;

  if (!rawPoints || rawPoints.length === 0) {
    const pts = [];
    const side = Math.ceil(Math.sqrt(particleCount));
    const availW = vpWidth - horizPadding * 2;
    const availH = vpHeight - vertPadding * 2;
    const stepX = availW / side;
    const stepY = availH / side;

    for (let i = 0; i < particleCount; i++) {
      const gx = i % side;
      const gy = Math.floor(i / side);
      pts.push({
        x: horizPadding + gx * stepX + stepX / 2,
        y: vertPadding + gy * stepY + stepY / 2,
        r: 34, g: 211, b: 238, alpha: 0.8, radius: 1.8
      });
    }
    return pts;
  }

  // 1. Real non-empty point bounds
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < rawPoints.length; i++) {
    const pt = rawPoints[i];
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;
  }

  const sourceWidth = Math.max(maxX - minX, 1);
  const sourceHeight = Math.max(maxY - minY, 1);

  // 2. Available target area
  const availableWidth = Math.max(vpWidth - horizPadding * 2, 10);
  const availableHeight = Math.max(vpHeight - vertPadding * 2, 10);

  // 3. Uniform scale factor
  const scale = Math.min(availableWidth / sourceWidth, availableHeight / sourceHeight) * targetScaleFactor;

  // 4. Source center vs Viewport center
  const sourceCenterX = (minX + maxX) / 2;
  const sourceCenterY = (minY + maxY) / 2;
  const viewportCenterX = vpWidth / 2;
  const viewportCenterY = vpHeight / 2;

  // 5. Transform & center every point
  const centeredPoints = [];
  const rawLen = rawPoints.length;

  for (let i = 0; i < particleCount; i++) {
    const pt = rawLen <= particleCount ? rawPoints[i % rawLen] : rawPoints[Math.floor(i * (rawLen / particleCount))];
    const jitterX = rawLen <= particleCount ? deterministicWave(i) * 0.7 : 0;
    const jitterY = rawLen <= particleCount ? deterministicWave(i * 2) * 0.7 : 0;

    const newX = (pt.x - sourceCenterX) * scale + viewportCenterX + (visualOffset.x || 0) + jitterX;
    const newY = (pt.y - sourceCenterY) * scale + viewportCenterY + (visualOffset.y || 0) + jitterY;

    centeredPoints.push({
      x: clamp(newX, 4, vpWidth - 4),
      y: clamp(newY, 4, vpHeight - 4),
      r: pt.r,
      g: pt.g,
      b: pt.b,
      alpha: pt.alpha ?? 1.0,
      radius: clamp((pt.radius || 1.8) * Math.min(scale, 1.2), 0.8, 3.2),
      isEdge: pt.isEdge || false,
    });
  }

  return centeredPoints;
};

// ==================================================
// MAIN COMPONENT
// ==================================================
export const GitHubDotMatrix = ({ forceAnimation = true, debugTargets = false }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [activeLabel, setActiveLabel] = useState(STAGE_CONFIG[TARGET_KEYS.CODE].label);
  const [statusMessage, setStatusMessage] = useState(STAGE_CONFIG[TARGET_KEYS.CODE].status);

  // React StrictMode & Lifecycle Refs
  const mountedRef = useRef(true);
  const initializationIdRef = useRef(0);
  const animationFrameRef = useRef(null);

  // State Machine Refs
  const particlesRef = useRef([]);
  const targetsRef = useRef([]);
  const currentTargetIndexRef = useRef(0);
  const currentPhaseRef = useRef('HOLDING'); // 'HOLDING' or 'MORPHING'
  const phaseStartTimeRef = useRef(0);
  const isPausedRef = useRef(false);
  const pauseStartTimeRef = useRef(0);
  const canvasSizeRef = useRef({ cssW: 340, cssH: 340, dpr: 1 });

  useEffect(() => {
    mountedRef.current = true;
    const initId = ++initializationIdRef.current;
    devLog('Component mounted. Init ID:', initId);

    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Update Dimensions
    const updateDimensions = () => {
      const rect = container.getBoundingClientRect();
      const cssW = Math.floor(rect.width) || container.clientWidth || 340;
      const cssH = Math.floor(rect.height) || container.clientHeight || 340;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvasSizeRef.current = { cssW, cssH, dpr };
      return { cssW, cssH, dpr };
    };

    const { cssW, cssH } = updateDimensions();
    const viewport = { width: cssW, height: cssH };
    const particleCount = getDeviceParticleCount(cssW);
    devLog('Particle count:', particleCount, 'Viewport:', cssW, 'x', cssH);

    // Build the 4 technology symbol targets: CODE, REACT, NODE_JS, GITHUB
    const generateTargets = () => {
      const generators = [
        { id: TARGET_KEYS.CODE, fn: generateCodeTarget },
        { id: TARGET_KEYS.REACT, fn: generateReactTarget },
        { id: TARGET_KEYS.NODE_JS, fn: generateNodeJsTarget },
        { id: TARGET_KEYS.GITHUB, fn: generateGitHubTarget },
      ];

      return generators.map(({ id, fn }) => {
        const rawPts = fn();
        const normPts = normalizeAndCenterTarget(rawPts, viewport, particleCount, TARGET_VISUAL_OFFSETS[id]);
        return {
          id,
          label: STAGE_CONFIG[id].label,
          status: STAGE_CONFIG[id].status,
          points: normPts,
        };
      });
    };

    const symbolTargets = generateTargets();
    targetsRef.current = symbolTargets;
    currentTargetIndexRef.current = 0;

    const initialTarget = symbolTargets[0]; // CODE target
    particlesRef.current = initialTarget.points.map((pt) => ({
      x: pt.x,
      y: pt.y,
      r: pt.r,
      g: pt.g,
      b: pt.b,
      alpha: pt.alpha,
      radius: pt.radius,
      startX: pt.x,
      startY: pt.y,
      startRadius: pt.radius,
      startOpacity: pt.alpha,
      targetX: pt.x,
      targetY: pt.y,
      targetRadius: pt.radius,
      targetOpacity: pt.alpha,
      targetR: pt.r,
      targetG: pt.g,
      targetB: pt.b,
    }));

    currentPhaseRef.current = 'HOLDING';
    phaseStartTimeRef.current = performance.now();
    setActiveLabel(initialTarget.label);
    setStatusMessage(initialTarget.status);

    // ==================================================
    // SINGLE CONTINUOUS RENDER & STATE MACHINE LOOP
    // ==================================================
    const startLoop = () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

      const animate = (timestamp) => {
        if (!mountedRef.current || initId !== initializationIdRef.current) return;

        const { cssW, cssH } = canvasSizeRef.current;
        const reduceMotion = !forceAnimation && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Clear Canvas Frame
        ctx.clearRect(0, 0, cssW, cssH);

        if (reduceMotion) {
          const curTarget = targetsRef.current[currentTargetIndexRef.current] || targetsRef.current[0];
          if (curTarget && curTarget.points) {
            for (let i = 0; i < curTarget.points.length; i++) {
              const pt = curTarget.points[i];
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, Math.max(0.4, pt.radius), 0, Math.PI * 2);
              ctx.fillStyle = `rgb(${pt.r},${pt.g},${pt.b})`;
              ctx.globalAlpha = pt.alpha;
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1.0;
          animationFrameRef.current = requestAnimationFrame(animate);
          return;
        }

        if (isPausedRef.current) {
          animationFrameRef.current = requestAnimationFrame(animate);
          return;
        }

        const elapsed = timestamp - phaseStartTimeRef.current;
        const particles = particlesRef.current;
        const pLen = particles.length;

        // 1. HOLDING PHASE
        if (currentPhaseRef.current === 'HOLDING') {
          // Micro breathing drift
          const driftAngle = timestamp * 0.0015;
          for (let i = 0; i < pLen; i++) {
            const p = particles[i];
            const driftX = Math.sin(driftAngle + i * 0.1) * 0.25;
            const driftY = Math.cos(driftAngle * 0.8 + i * 0.1) * 0.25;

            p.x = p.targetX + driftX;
            p.y = p.targetY + driftY;
            p.r = p.targetR;
            p.g = p.targetG;
            p.b = p.targetB;
            p.radius = p.targetRadius;
            p.alpha = p.targetOpacity;

            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(0.4, p.radius), 0, Math.PI * 2);
            ctx.fillStyle = `rgb(${p.r},${p.g},${p.b})`;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
          }

          if (elapsed >= HOLD_DURATION) {
            const nextIndex = (currentTargetIndexRef.current + 1) % targetsRef.current.length;
            currentTargetIndexRef.current = nextIndex;
            const nextTarget = targetsRef.current[nextIndex];

            devLog('Morphing to target:', nextTarget.id, 'Index:', nextIndex);

            for (let i = 0; i < pLen; i++) {
              const p = particles[i];
              const tPt = nextTarget.points[i] || p;

              p.startX = p.x;
              p.startY = p.y;
              p.startRadius = p.radius;
              p.startOpacity = p.alpha;
              p.startR = p.r;
              p.startG = p.g;
              p.startB = p.b;

              p.targetX = tPt.x;
              p.targetY = tPt.y;
              p.targetRadius = tPt.radius;
              p.targetOpacity = tPt.alpha;
              p.targetR = tPt.r;
              p.targetG = tPt.g;
              p.targetB = tPt.b;
            }

            currentPhaseRef.current = 'MORPHING';
            phaseStartTimeRef.current = timestamp;
            setActiveLabel(nextTarget.label);
            setStatusMessage(nextTarget.status);
          }
        }
        // 2. MORPHING PHASE
        else if (currentPhaseRef.current === 'MORPHING') {
          const progress = clamp(elapsed / MORPH_DURATION, 0, 1);
          const easedT = easeInOutCubic(progress);

          for (let i = 0; i < pLen; i++) {
            const p = particles[i];
            p.x = lerp(p.startX, p.targetX, easedT);
            p.y = lerp(p.startY, p.targetY, easedT);
            p.r = Math.round(lerp(p.startR, p.targetR, easedT));
            p.g = Math.round(lerp(p.startG, p.targetG, easedT));
            p.b = Math.round(lerp(p.startB, p.targetB, easedT));
            p.radius = lerp(p.startRadius, p.targetRadius, easedT);
            p.alpha = lerp(p.startOpacity, p.targetOpacity, easedT);

            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(0.4, p.radius), 0, Math.PI * 2);
            ctx.fillStyle = `rgb(${p.r},${p.g},${p.b})`;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
          }

          if (progress >= 1) {
            const curTarget = targetsRef.current[currentTargetIndexRef.current];
            devLog('Morph completed. Holding target:', curTarget.id);

            for (let i = 0; i < pLen; i++) {
              const p = particles[i];
              p.x = p.targetX;
              p.y = p.targetY;
              p.r = p.targetR;
              p.g = p.targetG;
              p.b = p.targetB;
              p.radius = p.targetRadius;
              p.alpha = p.targetOpacity;
            }

            currentPhaseRef.current = 'HOLDING';
            phaseStartTimeRef.current = timestamp;
          }
        }

        // Development Centring Debug Overlay
        if (debugTargets && isDev) {
          const curTarget = targetsRef.current[currentTargetIndexRef.current];
          ctx.globalAlpha = 1.0;

          // Crosshairs
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cssW / 2, 0); ctx.lineTo(cssW / 2, cssH);
          ctx.moveTo(0, cssH / 2); ctx.lineTo(cssW, cssH / 2);
          ctx.stroke();

          // Target Bounding Box
          if (curTarget && curTarget.points) {
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            curTarget.points.forEach((pt) => {
              if (pt.x < minX) minX = pt.x;
              if (pt.x > maxX) maxX = pt.x;
              if (pt.y < minY) minY = pt.y;
              if (pt.y > maxY) maxY = pt.y;
            });

            ctx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
            ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc((minX + maxX) / 2, (minY + maxY) / 2, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1.0;
        animationFrameRef.current = requestAnimationFrame(animate);
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    startLoop();

    // Event Listeners & Resize Observer
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPausedRef.current = true;
        pauseStartTimeRef.current = performance.now();
      } else {
        if (isPausedRef.current) {
          const pausedDuration = performance.now() - pauseStartTimeRef.current;
          phaseStartTimeRef.current += pausedDuration;
          isPausedRef.current = false;
        }
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!mountedRef.current || initId !== initializationIdRef.current) return;
      const { cssW, cssH } = updateDimensions();
      const viewportNew = { width: cssW, height: cssH };
      const pCountNew = getDeviceParticleCount(cssW);

      if (targetsRef.current.length > 0) {
        targetsRef.current.forEach((target) => {
          target.points = normalizeAndCenterTarget(
            target.points,
            viewportNew,
            pCountNew,
            TARGET_VISUAL_OFFSETS[target.id]
          );
        });
      }
    });

    document.addEventListener('visibilitychange', handleVisibilityChange);
    resizeObserver.observe(container);

    return () => {
      mountedRef.current = false;
      initializationIdRef.current++;

      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
    };
  }, [forceAnimation, debugTargets]);

  return (
    <div
      ref={containerRef}
      className="terminal-profile-visual relative w-full aspect-square max-w-[350px] rounded-2xl overflow-hidden bg-[#040718] border border-purple-500/40 shadow-xl shadow-purple-500/10 flex items-center justify-center mx-auto"
    >
      {/* Visual Header Label */}
      <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded bg-slate-950/85 border border-purple-500/30 text-[9px] font-mono text-purple-300 pointer-events-none backdrop-blur-sm">
        <span className="text-cyan-400 font-bold">{activeLabel}</span>
      </div>

      {/* Terminal Status Message Line */}
      <div className="absolute bottom-2 left-2.5 z-10 px-2 py-0.5 rounded bg-slate-950/85 border border-cyan-500/20 text-[9px] font-mono text-cyan-400/90 pointer-events-none transition-opacity duration-300">
        {statusMessage}
      </div>

      {/* 2D Canvas for Particle Engine Rendering */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block rounded-2xl" />
    </div>
  );
};
