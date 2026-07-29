import React, { useRef, useEffect, useState } from 'react';
import { getActiveProfileImageUrl } from '../../utils/getActiveProfileImageUrl';

export const TerminalProfileVisual = ({ profile }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const activeImageUrl = getActiveProfileImageUrl(profile);

  const [activeLabel, setActiveLabel] = useState('PORTRAIT');
  const [loading, setLoading] = useState(true);

  const stateRef = useRef({
    stage: 0, // 0: PORTRAIT, 1: CODE, 2: REACT
    holdTimer: 0,
    morphProgress: 0,
    isMorphing: false,
    dots: [],
    targets: {
      portrait: [],
      code: [],
      react: []
    }
  });

  const animFrameRef = useRef(null);

  useEffect(() => {
    if (!activeImageUrl || !containerRef.current || !canvasRef.current) return;

    let isCancelled = false;
    setLoading(true);

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = activeImageUrl;

    // Interpolate RGB Colors for morphing transition
    const lerpColor = (colorA, colorB, t) => {
      if (colorA === colorB) return colorA;
      const parseRGB = (str) => {
        if (!str || !str.startsWith('rgb')) return [168, 85, 247];
        const parts = str.match(/\d+/g);
        return parts ? parts.map(Number) : [168, 85, 247];
      };

      const cA = parseRGB(colorA);
      const cB = parseRGB(colorB);

      const r = Math.round(cA[0] + (cB[0] - cA[0]) * t);
      const g = Math.round(cA[1] + (cB[1] - cA[1]) * t);
      const b = Math.round(cA[2] + (cB[2] - cA[2]) * t);

      return `rgb(${r}, ${g}, ${b})`;
    };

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

      const safePadding = 8;
      const drawW = width - safePadding * 2;
      const drawH = height - safePadding * 2;

      // --------------------------------------------------
      // 1. GENERATE PORTRAIT TARGETS (EXACT SOURCE RGB COLORS PRESERVED)
      // --------------------------------------------------
      const sampleSize = 1080;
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

      const gridCols = 76;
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

          if (a < 20) continue;

          // KEEP EXACT SAMPLED SOURCE RGB COLOR FOR PORTRAIT
          const dotColor = `rgb(${r}, ${g}, ${b})`;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const dotRadius = 0.95 + lum * 0.45;

          portraitTargets.push({
            x: safePadding + x * stepX + stepX / 2,
            y: safePadding + y * stepY + stepY / 2,
            color: dotColor,
            r: dotRadius,
            lum
          });
        }
      }

      const targetCount = portraitTargets.length;

      // --------------------------------------------------
      // 2. GENERATE CODE SYMBOL TARGETS (</>) (NEON PURPLE COLOURS ONLY)
      // --------------------------------------------------
      const codeCanvas = document.createElement('canvas');
      codeCanvas.width = 1080;
      codeCanvas.height = 1080;
      const codeCtx = codeCanvas.getContext('2d');

      codeCtx.strokeStyle = '#ffffff';
      codeCtx.lineWidth = 64;
      codeCtx.lineCap = 'round';

      // Left Bracket <
      codeCtx.beginPath();
      codeCtx.moveTo(320, 360); codeCtx.lineTo(120, 540); codeCtx.lineTo(320, 720);
      codeCtx.stroke();
      // Slash /
      codeCtx.beginPath();
      codeCtx.moveTo(630, 280); codeCtx.lineTo(450, 800);
      codeCtx.stroke();
      // Right Bracket >
      codeCtx.beginPath();
      codeCtx.moveTo(760, 360); codeCtx.lineTo(960, 540); codeCtx.lineTo(760, 720);
      codeCtx.stroke();

      const codeData = codeCtx.getImageData(0, 0, 1080, 1080).data;
      const rawCode = [];
      for (let cy = 0; cy < 1080; cy += 14) {
        for (let cx = 0; cx < 1080; cx += 14) {
          const idx = (cy * 1080 + cx) * 4;
          if (codeData[idx] > 180) {
            // Neon Purple Palette for Code Symbol
            const neonPurple = cx < 430 ? 'rgb(168, 85, 247)' : cx < 680 ? 'rgb(215, 131, 255)' : 'rgb(192, 132, 252)';
            rawCode.push({
              x: safePadding + (cx / 1080) * drawW,
              y: safePadding + (cy / 1080) * drawH,
              color: neonPurple,
              r: 1.35,
              lum: 0.85
            });
          }
        }
      }

      // --------------------------------------------------
      // 3. GENERATE REACT ATOM TARGETS (NEON PURPLE COLOURS ONLY)
      // --------------------------------------------------
      const reactCanvas = document.createElement('canvas');
      reactCanvas.width = 1080;
      reactCanvas.height = 1080;
      const reactCtx = reactCanvas.getContext('2d');

      reactCtx.strokeStyle = '#ffffff';
      reactCtx.lineWidth = 36;
      reactCtx.save();
      reactCtx.translate(540, 540);

      for (let angle = 0; angle < Math.PI; angle += Math.PI / 3) {
        reactCtx.save();
        reactCtx.rotate(angle);
        reactCtx.beginPath();
        reactCtx.ellipse(0, 0, 390, 150, 0, 0, Math.PI * 2);
        reactCtx.stroke();
        reactCtx.restore();
      }
      reactCtx.fillStyle = '#ffffff';
      reactCtx.beginPath();
      reactCtx.arc(0, 0, 55, 0, Math.PI * 2);
      reactCtx.fill();
      reactCtx.restore();

      const reactData = reactCtx.getImageData(0, 0, 1080, 1080).data;
      const rawReact = [];
      for (let ry = 0; ry < 1080; ry += 14) {
        for (let rx = 0; rx < 1080; rx += 14) {
          const idx = (ry * 1080 + rx) * 4;
          if (reactData[idx] > 180) {
            // Neon Purple Palette for React Atom Symbol
            const neonPurple = rx < 540 ? 'rgb(215, 131, 255)' : 'rgb(168, 85, 247)';
            rawReact.push({
              x: safePadding + (rx / 1080) * drawW,
              y: safePadding + (ry / 1080) * drawH,
              color: neonPurple,
              r: 1.35,
              lum: 0.85
            });
          }
        }
      }

      // Normalise symbol target counts to match portrait targetCount
      const normalizeTargets = (sourceList) => {
        const result = [];
        const sLen = sourceList.length;
        if (sLen === 0) return portraitTargets;
        for (let i = 0; i < targetCount; i++) {
          const srcItem = sourceList[i % sLen];
          result.push({
            x: srcItem.x + (sLen < targetCount ? Math.sin(i * 11) * 2.2 : 0),
            y: srcItem.y + (sLen < targetCount ? Math.cos(i * 11) * 2.2 : 0),
            color: srcItem.color,
            r: srcItem.r,
            lum: srcItem.lum || 0.85
          });
        }
        return result;
      };

      stateRef.current.targets = {
        portrait: portraitTargets,
        code: normalizeTargets(rawCode),
        react: normalizeTargets(rawReact)
      };

      stateRef.current.dots = portraitTargets.map((pt) => ({ ...pt }));
      stateRef.current.stage = 0;
      stateRef.current.holdTimer = 0;
      stateRef.current.isMorphing = false;
      stateRef.current.morphProgress = 0;

      setActiveLabel('PORTRAIT');
      setLoading(false);
    };

    img.onload = processTargets;

    const resizeObserver = new ResizeObserver(() => {
      if (img.complete && img.naturalWidth > 0) processTargets();
    });
    resizeObserver.observe(container);

    // --------------------------------------------------
    // ANIMATION & DOT-MORPH ENGINE LOOP
    // --------------------------------------------------
    let lastTime = performance.now();

    const renderLoop = (now) => {
      if (isCancelled) return;

      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const s = stateRef.current;
      const rect = container.getBoundingClientRect();

      ctx.fillStyle = '#040718';
      ctx.fillRect(0, 0, rect.width, rect.height);

      const stageNames = ['portrait', 'code', 'react'];
      const currentTargetList = s.targets[stageNames[s.stage]];

      if (!s.isMorphing) {
        s.holdTimer += delta;
        const holdDuration = s.stage === 0 ? 5.0 : 2.0;

        if (s.holdTimer >= holdDuration) {
          s.isMorphing = true;
          s.morphProgress = 0;
        } else {
          const dots = s.dots;
          const len = dots.length;
          for (let i = 0; i < len; i++) {
            const target = currentTargetList[i] || dots[i];
            const pulse = Math.sin(now * 0.002 + i * 0.1) * 0.1;

            ctx.fillStyle = target.color;
            ctx.globalAlpha = 0.9 + pulse * 0.1;
            ctx.beginPath();
            ctx.arc(target.x, target.y, Math.max(0.7, target.r + pulse * 0.15), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        s.morphProgress += delta / 1.3;
        const t = Math.min(1, s.morphProgress);
        const easeT = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        const nextStage = (s.stage + 1) % 3;
        const nextTargetList = s.targets[stageNames[nextStage]];

        const dots = s.dots;
        const len = dots.length;

        for (let i = 0; i < len; i++) {
          const fromPt = currentTargetList[i] || dots[i];
          const toPt = nextTargetList[i] || fromPt;

          const curX = fromPt.x + (toPt.x - fromPt.x) * easeT;
          const curY = fromPt.y + (toPt.y - fromPt.y) * easeT;
          const curR = fromPt.r + (toPt.r - fromPt.r) * easeT;
          const curColor = lerpColor(fromPt.color, toPt.color, easeT);

          const scatter = Math.sin(t * Math.PI) * Math.sin(i * 17) * 2.0;

          ctx.fillStyle = curColor;
          ctx.globalAlpha = 0.9;
          ctx.beginPath();
          ctx.arc(curX + scatter, curY + scatter, Math.max(0.7, curR), 0, Math.PI * 2);
          ctx.fill();

          dots[i].x = curX;
          dots[i].y = curY;
          dots[i].color = curColor;
          dots[i].r = curR;
        }

        if (t >= 1) {
          s.isMorphing = false;
          s.holdTimer = 0;
          s.stage = nextStage;
          const labels = ['PORTRAIT', 'CODE', 'REACT'];
          setActiveLabel(labels[s.stage]);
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
  }, [activeImageUrl]);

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
          SAMPLING_SQUARE_DOT_MATRIX...
        </div>
      )}

      {/* 2D Canvas for Dot Rendering Only */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block rounded-2xl" />
    </div>
  );
};
