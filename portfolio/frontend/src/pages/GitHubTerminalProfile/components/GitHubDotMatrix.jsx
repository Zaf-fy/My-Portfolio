import React, { useRef, useEffect, useState } from 'react';

export const GitHubDotMatrix = ({ avatarUrl }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [activeLabel, setActiveLabel] = useState('CYBER_STREAM_SCAN');
  const [loading, setLoading] = useState(true);

  const stateRef = useRef({
    stage: -1, // -1: MATRIX_SCAN_ENTRANCE, 0: PORTRAIT, 1: CODE, 2: REACT, 3: NODE_JS, 4: MONGODB, 5: GITHUB, 6: EXPRESS, 7: SYSTEM
    holdTimer: 0,
    morphProgress: 0,
    isMorphing: false,
    dots: [],
    targets: {
      portrait: [],
      code: [],
      react: [],
      node: [],
      mongodb: [],
      github: [],
      express: [],
      system: []
    }
  });

  const animFrameRef = useRef(null);

  useEffect(() => {
    if (!avatarUrl || !containerRef.current || !canvasRef.current) return;

    let isCancelled = false;
    setLoading(true);

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = avatarUrl;

    const processTargets = () => {
      if (isCancelled) return;

      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);

      if (width === 0 || height === 0) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const safePadding = 2;
      const drawW = width - safePadding * 2;
      const drawH = height - safePadding * 2;

      // --------------------------------------------------
      // 1. ULTRA-HIGH DEFINITION 180-COL MICRO-DOT MATRIX (CRYSTAL CLEAR PNG LOOK)
      // --------------------------------------------------
      const sampleSize = 1200;
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = sampleSize;
      sampleCanvas.height = sampleSize;
      const sampleCtx = sampleCanvas.getContext('2d');

      const imgAspect = img.width / img.height;
      let sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (imgAspect > 1) {
        sw = img.height;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width;
        sy = (img.height - sh) / 2;
      }
      sampleCtx.drawImage(img, sx, sy, sw, sh, 0, 0, sampleSize, sampleSize);

      // 180-column micro-dot matrix for crystal clear photo detail
      const gridCols = 180;
      const gridRows = Math.floor(gridCols * (drawH / drawW));
      const stepX = drawW / gridCols;
      const stepY = drawH / gridRows;
      const sampleStep = sampleSize / gridCols;

      const imgData = sampleCtx.getImageData(0, 0, sampleSize, sampleSize);
      const data = imgData.data;

      const portraitTargets = [];

      for (let y = 0; y < gridRows; y++) {
        for (let x = 0; x < gridCols; x++) {
          const px = Math.floor(x * sampleStep + sampleStep / 2);
          const py = Math.floor((y / gridRows) * sampleSize + sampleStep / 2);
          const idx = (py * sampleSize + px) * 4;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 10) continue;

          // Micro dot radius with slight overlap to prevent light-background grid mesh lines
          const microRadius = (stepX / 2) * 1.32;

          portraitTargets.push({
            x: safePadding + x * stepX + stepX / 2,
            y: safePadding + y * stepY + stepY / 2,
            r,
            g,
            b,
            radius: microRadius,
            row: y,
            col: x
          });
        }
      }

      const targetCount = portraitTargets.length;

      // Fast Target Normalizer for Symbols
      const createSymbolTargets = (rawPoints, colorRGB) => {
        const result = [];
        const pLen = rawPoints.length;
        if (pLen === 0) return portraitTargets;

        for (let i = 0; i < targetCount; i++) {
          const pt = rawPoints[i % pLen];
          result.push({
            x: safePadding + (pt.x / 100) * drawW,
            y: safePadding + (pt.y / 100) * drawH,
            r: colorRGB.r,
            g: colorRGB.g,
            b: colorRGB.b,
            radius: (stepX / 2) * 1.4
          });
        }
        return result;
      };

      // 2. CODE TARGET (</>)
      const ptsCode = [];
      for (let t = 0; t <= 1; t += 0.01) {
        ptsCode.push({ x: 30 - t * 18, y: 35 + t * 15 });
        ptsCode.push({ x: 12 + t * 18, y: 50 + t * 15 });
        ptsCode.push({ x: 58 - t * 16, y: 25 + t * 50 });
        ptsCode.push({ x: 70 + t * 18, y: 35 + t * 15 });
        ptsCode.push({ x: 88 - t * 18, y: 50 + t * 15 });
      }

      // 3. REACT TARGET (Atom)
      const ptsReact = [];
      for (let a = 0; a < Math.PI * 2; a += 0.02) {
        ptsReact.push({ x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 14 });
        const x2 = Math.cos(a) * 36, y2 = Math.sin(a) * 14;
        const rad60 = Math.PI / 3;
        ptsReact.push({ x: 50 + (x2 * Math.cos(rad60) - y2 * Math.sin(rad60)), y: 50 + (x2 * Math.sin(rad60) + y2 * Math.cos(rad60)) });
        const rad120 = (Math.PI * 2) / 3;
        ptsReact.push({ x: 50 + (x2 * Math.cos(rad120) - y2 * Math.sin(rad120)), y: 50 + (x2 * Math.sin(rad120) + y2 * Math.cos(rad120)) });
      }

      // 4. NODE_JS TARGET (Hexagon)
      const ptsNode = [];
      for (let i = 0; i < 6; i++) {
        const a1 = (Math.PI / 3) * i - Math.PI / 6;
        const a2 = (Math.PI / 3) * (i + 1) - Math.PI / 6;
        const x1 = 50 + Math.cos(a1) * 35, y1 = 50 + Math.sin(a1) * 35;
        const x2 = 50 + Math.cos(a2) * 35, y2 = 50 + Math.sin(a2) * 35;
        for (let t = 0; t <= 1; t += 0.015) {
          ptsNode.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
        }
      }

      // 5. MONGODB TARGET (Database Cylinder)
      const ptsMongo = [];
      for (let a = 0; a < Math.PI * 2; a += 0.03) {
        ptsMongo.push({ x: 50 + Math.cos(a) * 30, y: 25 + Math.sin(a) * 8 });
        if (a <= Math.PI) {
          ptsMongo.push({ x: 50 + Math.cos(a) * 30, y: 50 + Math.sin(a) * 8 });
          ptsMongo.push({ x: 50 + Math.cos(a) * 30, y: 75 + Math.sin(a) * 8 });
        }
      }
      for (let t = 0; t <= 1; t += 0.015) {
        ptsMongo.push({ x: 20, y: 25 + t * 50 });
        ptsMongo.push({ x: 80, y: 25 + t * 50 });
      }

      // 6. GITHUB TARGET (Octocat Badge)
      const ptsGithub = [];
      for (let a = 0; a < Math.PI * 2; a += 0.015) {
        ptsGithub.push({ x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 36 });
      }
      for (let a = 0; a < Math.PI * 2; a += 0.06) {
        ptsGithub.push({ x: 50 + Math.cos(a) * 10, y: 35 + Math.sin(a) * 10 });
        ptsGithub.push({ x: 38 + Math.cos(a) * 7, y: 64 + Math.sin(a) * 7 });
        ptsGithub.push({ x: 62 + Math.cos(a) * 7, y: 64 + Math.sin(a) * 7 });
      }

      // 7. EXPRESS TARGET (Lightning Bolt)
      const ptsExpress = [];
      const bolt = [
        { x: 55, y: 20 }, { x: 35, y: 52 }, { x: 52, y: 52 },
        { x: 45, y: 80 }, { x: 70, y: 46 }, { x: 52, y: 46 }, { x: 55, y: 20 }
      ];
      for (let i = 0; i < bolt.length - 1; i++) {
        const p1 = bolt[i], p2 = bolt[i + 1];
        for (let t = 0; t <= 1; t += 0.015) {
          ptsExpress.push({ x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t });
        }
      }

      // 8. SYSTEM TARGET (Core Rings)
      const ptsSystem = [];
      for (let a = 0; a < Math.PI * 2; a += 0.03) {
        ptsSystem.push({ x: 35 + Math.cos(a) * 16, y: 46 + Math.sin(a) * 16 });
        ptsSystem.push({ x: 65 + Math.cos(a) * 16, y: 46 + Math.sin(a) * 16 });
        ptsSystem.push({ x: 50 + Math.cos(a) * 14, y: 64 + Math.sin(a) * 14 });
      }

      stateRef.current.targets = {
        portrait: portraitTargets,
        code: createSymbolTargets(ptsCode, { r: 168, g: 85, b: 247 }),
        react: createSymbolTargets(ptsReact, { r: 34, g: 211, b: 238 }),
        node: createSymbolTargets(ptsNode, { r: 34, g: 197, b: 94 }),
        mongodb: createSymbolTargets(ptsMongo, { r: 16, g: 185, b: 129 }),
        github: createSymbolTargets(ptsGithub, { r: 215, g: 131, b: 255 }),
        express: createSymbolTargets(ptsExpress, { r: 244, g: 114, b: 182 }),
        system: createSymbolTargets(ptsSystem, { r: 192, g: 132, b: 252 })
      };

      stateRef.current.dots = portraitTargets.map((pt) => ({ ...pt }));
      stateRef.current.stage = -1; // Cyber Digital Vortex Wave Entrance
      stateRef.current.holdTimer = 0;
      stateRef.current.isMorphing = false;
      stateRef.current.morphProgress = 0;

      setActiveLabel('CYBER_STREAM_SCAN');
      setLoading(false);
    };

    img.onload = processTargets;

    const resizeObserver = new ResizeObserver(() => {
      if (img.complete && img.naturalWidth > 0) processTargets();
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();

    const renderLoop = (now) => {
      if (isCancelled) return;

      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const s = stateRef.current;
      const rect = container.getBoundingClientRect();

      ctx.fillStyle = '#040718';
      ctx.fillRect(0, 0, rect.width, rect.height);

      // --------------------------------------------------
      // DIGITAL MATRIX WAVE SCAN ENTRANCE (Stage -1)
      // --------------------------------------------------
      if (s.stage === -1) {
        s.morphProgress += delta / 1.6; // 1.6s cyber scan line wave entrance
        const t = Math.min(1, s.morphProgress);

        const portraitList = s.targets.portrait;
        const len = portraitList.length;

        for (let i = 0; i < len; i++) {
          const pt = portraitList[i];
          const rowDelay = (pt.row / 180) * 0.45;
          const localT = Math.max(0, Math.min(1, (t - rowDelay) / 0.55));

          if (localT > 0) {
            // Spiral vortex swirl animation into place
            const swirlAngle = (1 - localT) * Math.PI * 3;
            const swirlDist = (1 - localT) * 120;
            const curX = pt.x + Math.cos(swirlAngle + pt.col * 0.05) * swirlDist;
            const curY = pt.y + Math.sin(swirlAngle + pt.row * 0.05) * swirlDist;

            ctx.fillStyle = `rgb(${pt.r},${pt.g},${pt.b})`;
            ctx.globalAlpha = Math.min(1.0, localT * 1.2);
            ctx.beginPath();
            ctx.arc(curX, curY, Math.max(0.6, pt.radius * localT), 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (t >= 1) {
          s.stage = 0;
          s.holdTimer = 0;
          s.isMorphing = false;
          s.morphProgress = 0;
          s.dots = portraitList.map((pt) => ({ ...pt }));
          setActiveLabel('PORTRAIT');
        }
      } else {
        // --------------------------------------------------
        // CONTINUOUS 60FPS SWIRL MORPHING & HOLD LOOP
        // --------------------------------------------------
        const stageKeys = ['portrait', 'code', 'react', 'node', 'mongodb', 'github', 'express', 'system'];
        const currentTargetList = s.targets[stageKeys[s.stage]];

        if (!s.isMorphing) {
          s.holdTimer += delta;
          const holdDuration = s.stage === 0 ? 5.0 : 2.5;

          if (s.holdTimer >= holdDuration) {
            s.isMorphing = true;
            s.morphProgress = 0;
          } else {
            const dots = s.dots;
            const len = dots.length;
            for (let i = 0; i < len; i++) {
              const target = currentTargetList[i] || dots[i];

              ctx.fillStyle = `rgb(${target.r},${target.g},${target.b})`;
              ctx.globalAlpha = 1.0;
              ctx.beginPath();
              ctx.arc(target.x, target.y, Math.max(0.6, target.radius), 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else {
          // Organic Fluid Swirl Morphing (easeInOutQuart)
          s.morphProgress += delta / 1.25;
          const t = Math.min(1, s.morphProgress);
          const easeT = t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

          const nextStage = (s.stage + 1) % stageKeys.length;
          const nextTargetList = s.targets[stageKeys[nextStage]];

          const dots = s.dots;
          const len = dots.length;
          const swirlMag = Math.sin(t * Math.PI) * 16;

          for (let i = 0; i < len; i++) {
            const fromPt = currentTargetList[i] || dots[i];
            const toPt = nextTargetList[i] || fromPt;

            // Fluid Swirl Dispersion Offset
            const angle = Math.atan2(toPt.y - fromPt.y, toPt.x - fromPt.x) + (i % 2 === 0 ? 1 : -1) * (1 - Math.abs(t - 0.5) * 2);
            const swirlX = Math.cos(angle) * swirlMag;
            const swirlY = Math.sin(angle) * swirlMag;

            const curX = fromPt.x + (toPt.x - fromPt.x) * easeT + swirlX;
            const curY = fromPt.y + (toPt.y - fromPt.y) * easeT + swirlY;
            const curRadius = fromPt.radius + (toPt.radius - fromPt.radius) * easeT;

            const curR = Math.round(fromPt.r + (toPt.r - fromPt.r) * easeT);
            const curG = Math.round(fromPt.g + (toPt.g - fromPt.g) * easeT);
            const curB = Math.round(fromPt.b + (toPt.b - fromPt.b) * easeT);

            ctx.fillStyle = `rgb(${curR},${curG},${curB})`;
            ctx.globalAlpha = 0.96;
            ctx.beginPath();
            ctx.arc(curX, curY, Math.max(0.6, curRadius), 0, Math.PI * 2);
            ctx.fill();

            dots[i].x = curX;
            dots[i].y = curY;
            dots[i].r = curR;
            dots[i].g = curG;
            dots[i].b = curB;
            dots[i].radius = curRadius;
          }

          if (t >= 1) {
            s.isMorphing = false;
            s.holdTimer = 0;
            s.stage = nextStage;
            const labels = ['PORTRAIT', 'CODE', 'REACT', 'NODE_JS', 'MONGODB', 'GITHUB', 'EXPRESS', 'SYSTEM'];
            setActiveLabel(labels[s.stage]);
          }
        }
      }

      ctx.globalAlpha = 1.0;

      if (document.visibilityState !== 'hidden') {
        animFrameRef.current = requestAnimationFrame(renderLoop);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        lastTime = performance.now();
        animFrameRef.current = requestAnimationFrame(renderLoop);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animFrameRef.current = requestAnimationFrame(renderLoop);

    return () => {
      isCancelled = true;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
    };
  }, [avatarUrl]);

  return (
    <div
      ref={containerRef}
      className="terminal-profile-visual relative w-full aspect-square max-w-[350px] rounded-2xl overflow-hidden bg-[#040718] border border-purple-500/40 shadow-xl shadow-purple-500/10 flex items-center justify-center mx-auto"
    >
      {/* Dynamic Header Overlay Label */}
      <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded bg-slate-950/85 border border-purple-500/30 text-[9px] font-mono text-purple-300 pointer-events-none">
        VISUAL_MAP :: <span className="text-cyan-400 font-bold">{activeLabel}</span>
      </div>

      {loading && (
        <div className="text-[10px] font-mono text-purple-400 animate-pulse">
          INITIALIZING_180P_CRYSTAL_CLEAR_STREAM...
        </div>
      )}

      {/* 2D Canvas for Micro-Dot Rendering */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block rounded-2xl" />
    </div>
  );
};
