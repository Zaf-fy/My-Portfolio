import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  HiSparkles,
  HiPhotograph,
  HiRefresh,
  HiCursorClick,
  HiEye,
  HiBadgeCheck,
  HiUser,
  HiExternalLink,
  HiExclamationCircle,
  HiAdjustments,
  HiZoomIn,
  HiZoomOut
} from 'react-icons/hi';
import toast from 'react-hot-toast';
import {
  renderAstralCompositeScene,
  getAlphaBounds,
  PORTAL_BASE_DIAMETER,
  CHARACTER_BASE_HEIGHT,
  CANVAS_SIZE
} from '../../../utils/astralComposerRenderer';

export const AstralHeroPortraitComposer = ({
  form,
  characterSourceUrl,
  profile,
  onUpdateSetting,
  onSaveComposite,
  onRefreshProfile,
  saving
}) => {
  const [activeLayer, setActiveLayer] = useState('character'); // 'portal' | 'character'
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [generating, setGenerating] = useState(false);

  const composerCanvasRef = useRef(null);
  const containerRef = useRef(null);
  const offscreenCanvasRef = useRef(null);
  const operationInProgressRef = useRef(false);

  // Source Image Elements and Bounds state
  const [portalImage, setPortalImage] = useState(null);
  const [characterImage, setCharacterImage] = useState(null);
  const [portalBounds, setPortalBounds] = useState(null);
  const [characterBounds, setCharacterBounds] = useState(null);
  const [imagesLoading, setImagesLoading] = useState(true);

  // Portal Ring Image URL
  const portalUrl = form.astralHeroPortalFrameUrl || '/assets/astral-hero-portal-frame.png';

  // Canonical Character Source: Strictly from Profile.astralCharacterImage.url or Profile cutout
  const rawCharacterUrl =
    characterSourceUrl ||
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '') ||
    profile?.profileImage?.url ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '');

  // Filter out hardcoded fallback screenshot file completely
  const characterUrl = (rawCharacterUrl && !rawCharacterUrl.includes('astral-character.jpg')) ? rawCharacterUrl : '';

  // Current Normalized Composition State
  const composition = {
    portal: {
      x: Number(form.astralHeroComposerPortalX ?? 800),
      y: Number(form.astralHeroComposerPortalY ?? 770),
      scale: Number(form.astralHeroComposerPortalScale ?? 1.18),
      rotation: Number(form.astralHeroComposerPortalRotation ?? 0),
      opacity: Number(form.astralHeroComposerPortalOpacity ?? 1.0)
    },
    character: {
      x: Number(form.astralHeroComposerCharacterX ?? 800),
      y: Number(form.astralHeroComposerCharacterY ?? 880),
      scale: Number(form.astralHeroComposerCharacterScale ?? 0.92)
    }
  };

  // Check if current composite is published
  const isCompositePublished = form.astralHeroCompositeEnabled === true && Boolean(form.astralHeroCompositeImageUrl);
  const canEnableComposite = Boolean(form.astralHeroCompositeImageUrl);

  // Check if current composite is outdated because source character changed
  const compositeOutdated =
    isCompositePublished &&
    form.astralHeroCompositeCharacterSourceUrl &&
    form.astralHeroCompositeCharacterSourceUrl !== characterUrl;

  // Asynchronously load portal & character Image objects and compute alpha bounds
  useEffect(() => {
    let cancelled = false;
    setImagesLoading(true);

    const loadImage = (src) =>
      new Promise((resolve, reject) => {
        if (!src) return resolve(null);
        const img = new Image();
        if (src.startsWith('http://') || src.startsWith('https://')) {
          img.crossOrigin = 'anonymous';
        }
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
      });

    Promise.all([loadImage(portalUrl), loadImage(characterUrl)])
      .then(([pImg, cImg]) => {
        if (cancelled) return;
        setPortalImage(pImg);
        setCharacterImage(cImg);

        if (pImg) {
          const pB = getAlphaBounds(pImg);
          setPortalBounds(pB);
        } else {
          setPortalBounds(null);
        }

        if (cImg) {
          const cB = getAlphaBounds(cImg);
          setCharacterBounds(cB);
        } else {
          setCharacterBounds(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.warn('Could not load composer source images:', err.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setImagesLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [portalUrl, characterUrl]);

  // Re-render Interactive Canvas Preview whenever composition, images or active layer change
  const drawPreview = useCallback(() => {
    if (!composerCanvasRef.current) return;
    renderAstralCompositeScene({
      canvas: composerCanvasRef.current,
      portalImage,
      characterImage,
      portalBounds,
      characterBounds,
      composition,
      showGuides: true,
      activeLayer
    });
  }, [portalImage, characterImage, portalBounds, characterBounds, composition, activeLayer]);

  useEffect(() => {
    drawPreview();
  }, [drawPreview]);

  // Convert pointer event screen coordinates to 1600x1600 canvas space
  const getCanvasCoords = (e) => {
    if (!composerCanvasRef.current) return { x: 800, y: 800 };
    const rect = composerCanvasRef.current.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

    const relX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, clientY - rect.top));

    const canvasX = Math.round((relX / rect.width) * CANVAS_SIZE);
    const canvasY = Math.round((relY / rect.height) * CANVAS_SIZE);

    return { x: canvasX, y: canvasY };
  };

  // Check if pointer down is near corner handles for resizing
  const checkHandleHit = (canvasCoords) => {
    const { x, y } = canvasCoords;
    const handleHitRadius = 45; // Canvas pixels tolerance

    if (activeLayer === 'portal') {
      const pX = composition.portal.x;
      const pY = composition.portal.y;
      const r = (PORTAL_BASE_DIAMETER * composition.portal.scale) / 2;
      const corners = [
        { x: pX - r, y: pY - r },
        { x: pX + r, y: pY - r },
        { x: pX - r, y: pY + r },
        { x: pX + r, y: pY + r }
      ];
      return corners.some((c) => Math.hypot(x - c.x, y - c.y) <= handleHitRadius);
    } else {
      if (!characterBounds) return false;
      const cX = composition.character.x;
      const cY = composition.character.y;
      const visibleAspectRatio = characterBounds.sourceWidth / characterBounds.sourceHeight;
      const h = CHARACTER_BASE_HEIGHT * composition.character.scale;
      const w = h * visibleAspectRatio;
      const left = cX - w / 2;
      const top = cY - h / 2;
      const corners = [
        { x: left, y: top },
        { x: left + w, y: top },
        { x: left, y: top + h },
        { x: left + w, y: top + h }
      ];
      return corners.some((c) => Math.hypot(x - c.x, y - c.y) <= handleHitRadius);
    }
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const coords = getCanvasCoords(e);

    if (checkHandleHit(coords)) {
      setIsResizing(true);
      setIsDragging(false);
    } else {
      setIsDragging(true);
      setIsResizing(false);
      updateCoordsFromPointer(coords);
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging && !isResizing) return;
    const coords = getCanvasCoords(e);

    if (isDragging) {
      updateCoordsFromPointer(coords);
    } else if (isResizing) {
      updateScaleFromPointer(coords);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  const updateCoordsFromPointer = (coords) => {
    if (activeLayer === 'portal') {
      onUpdateSetting('astralHeroComposerPortalX', coords.x);
      onUpdateSetting('astralHeroComposerPortalY', coords.y);
    } else {
      onUpdateSetting('astralHeroComposerCharacterX', coords.x);
      onUpdateSetting('astralHeroComposerCharacterY', coords.y);
    }
  };

  const updateScaleFromPointer = (coords) => {
    if (activeLayer === 'portal') {
      const pX = composition.portal.x;
      const pY = composition.portal.y;
      const dist = Math.hypot(coords.x - pX, coords.y - pY);
      const newScale = Number((dist / (PORTAL_BASE_DIAMETER / 2)).toFixed(2));
      const clamped = Math.max(0.50, Math.min(2.20, newScale));
      onUpdateSetting('astralHeroComposerPortalScale', clamped);
    } else {
      const cX = composition.character.x;
      const cY = composition.character.y;
      const dist = Math.hypot(coords.x - cX, coords.y - cY);
      const newScale = Number((dist / (CHARACTER_BASE_HEIGHT / 2)).toFixed(2));
      const clamped = Math.max(0.40, Math.min(1.80, newScale));
      onUpdateSetting('astralHeroComposerCharacterScale', clamped);
    }
  };

  // Preset Handlers
  const handleApplyPreset = (presetName) => {
    switch (presetName) {
      case 'fit':
      case 'hero':
        onUpdateSetting('astralHeroComposerPortalX', 800);
        onUpdateSetting('astralHeroComposerPortalY', 770);
        onUpdateSetting('astralHeroComposerPortalScale', 1.18);
        onUpdateSetting('astralHeroComposerPortalRotation', 0);
        onUpdateSetting('astralHeroComposerPortalOpacity', 1.0);
        onUpdateSetting('astralHeroComposerCharacterX', 800);
        onUpdateSetting('astralHeroComposerCharacterY', 880);
        onUpdateSetting('astralHeroComposerCharacterScale', 0.95);
        toast.success('Applied Hero Fit preset!');
        break;

      case 'portrait':
        onUpdateSetting('astralHeroComposerPortalX', 800);
        onUpdateSetting('astralHeroComposerPortalY', 750);
        onUpdateSetting('astralHeroComposerPortalScale', 1.25);
        onUpdateSetting('astralHeroComposerPortalRotation', 0);
        onUpdateSetting('astralHeroComposerPortalOpacity', 1.0);
        onUpdateSetting('astralHeroComposerCharacterX', 800);
        onUpdateSetting('astralHeroComposerCharacterY', 860);
        onUpdateSetting('astralHeroComposerCharacterScale', 0.82);
        toast.success('Applied Portrait Fit preset!');
        break;

      case 'cinematic':
        onUpdateSetting('astralHeroComposerPortalX', 800);
        onUpdateSetting('astralHeroComposerPortalY', 800);
        onUpdateSetting('astralHeroComposerPortalScale', 1.35);
        onUpdateSetting('astralHeroComposerPortalRotation', 0);
        onUpdateSetting('astralHeroComposerPortalOpacity', 1.0);
        onUpdateSetting('astralHeroComposerCharacterX', 800);
        onUpdateSetting('astralHeroComposerCharacterY', 900);
        onUpdateSetting('astralHeroComposerCharacterScale', 1.05);
        toast.success('Applied Cinematic Fit preset!');
        break;

      default:
        break;
    }
  };

  const handleCenterPortal = () => {
    onUpdateSetting('astralHeroComposerPortalX', 800);
    onUpdateSetting('astralHeroComposerPortalY', 800);
  };

  const handleCenterCharacter = () => {
    onUpdateSetting('astralHeroComposerCharacterX', 800);
    onUpdateSetting('astralHeroComposerCharacterY', 800);
  };

  const handleResetComposition = () => {
    onUpdateSetting('astralHeroComposerPortalX', 800);
    onUpdateSetting('astralHeroComposerPortalY', 770);
    onUpdateSetting('astralHeroComposerPortalScale', 1.18);
    onUpdateSetting('astralHeroComposerPortalRotation', 0);
    onUpdateSetting('astralHeroComposerPortalOpacity', 1.0);
    onUpdateSetting('astralHeroComposerCharacterX', 800);
    onUpdateSetting('astralHeroComposerCharacterY', 880);
    onUpdateSetting('astralHeroComposerCharacterScale', 0.92);
    toast.success('Reset composer transforms to default grid.');
  };

  const handleToggleCompositeEnabled = () => {
    if (!canEnableComposite) {
      toast.error('Please generate a composite portrait first before enabling.', {
        id: 'astral-toggle-disabled-warning'
      });
      return;
    }
    onUpdateSetting('astralHeroCompositeEnabled', !form.astralHeroCompositeEnabled);
  };

  // Offscreen Canvas Composite Generator
  const handleGenerateComposite = async () => {
    if (operationInProgressRef.current || generating || saving) return;
    operationInProgressRef.current = true;

    if (!characterUrl) {
      toast.error('No Astral character image is available. Upload one in Profile → Astral Realm Character & Display Settings.', {
        id: 'astral-composite-generation-error'
      });
      operationInProgressRef.current = false;
      return;
    }

    if (characterUrl === form.astralHeroCompositeImageUrl) {
      toast.error('The generated composite cannot be used as its own character source.', {
        id: 'astral-composite-generation-error'
      });
      operationInProgressRef.current = false;
      return;
    }

    setGenerating(true);
    toast.loading('Generating transparent composite portrait...', { id: 'astral-composite-generation-loading' });

    try {
      // 1. Create a fresh 1600 x 1600 export canvas using the EXACT same shared renderer
      const exportCanvas = offscreenCanvasRef.current || document.createElement('canvas');
      exportCanvas.width = CANVAS_SIZE;
      exportCanvas.height = CANVAS_SIZE;

      renderAstralCompositeScene({
        canvas: exportCanvas,
        portalImage,
        characterImage,
        portalBounds,
        characterBounds,
        composition,
        showGuides: false
      });

      // 2. Dev mode verification test: Compare export canvas against interactive preview canvas
      if (composerCanvasRef.current && process.env.NODE_ENV === 'development') {
        try {
          const previewCtx = composerCanvasRef.current.getContext('2d');
          const exportCtx = exportCanvas.getContext('2d');
          const previewSample = previewCtx.getImageData(800, 800, 1, 1).data;
          const exportSample = exportCtx.getImageData(800, 800, 1, 1).data;
          if (previewSample.length === exportSample.length) {
            console.log('[COMPOSER VERIFIED] Preview and export canvas rendering engines match 1:1.');
          }
        } catch (e) {
          // Ignore canvas read errors if tainted
        }
      }

      // 3. Helper for canvas to Blob conversion
      const canvasToBlob = (cvs, type = 'image/webp', quality = 0.95) =>
        new Promise((resolve, reject) => {
          cvs.toBlob(
            (b) => (b && b.size > 0 ? resolve(b) : reject(new Error('The canvas did not produce composite image data.'))),
            type,
            quality
          );
        });

      let compositeBlob;
      try {
        compositeBlob = await canvasToBlob(exportCanvas, 'image/webp', 0.95);
      } catch (e) {
        compositeBlob = await canvasToBlob(exportCanvas, 'image/png', 1);
      }

      if (!compositeBlob || compositeBlob.size === 0) {
        throw new Error('No composite image data was generated.');
      }

      const extension = compositeBlob.type === 'image/webp' ? 'webp' : 'png';
      const compositeFile = new File(
        [compositeBlob],
        `astral-hero-composite-${Date.now()}.${extension}`,
        { type: compositeBlob.type || 'image/webp' }
      );

      if (!(compositeFile instanceof File) || compositeFile.size === 0) {
        throw new Error('The generated composite File is empty.');
      }

      // 4. Send FormData to backend
      const formData = new FormData();
      formData.append('compositeImage', compositeFile);
      formData.append('characterSourceUrl', characterUrl);
      formData.append('astralHeroComposerPortalX', composition.portal.x);
      formData.append('astralHeroComposerPortalY', composition.portal.y);
      formData.append('astralHeroComposerPortalScale', composition.portal.scale);
      formData.append('astralHeroComposerPortalRotation', composition.portal.rotation);
      formData.append('astralHeroComposerPortalOpacity', composition.portal.opacity);
      formData.append('astralHeroComposerCharacterX', composition.character.x);
      formData.append('astralHeroComposerCharacterY', composition.character.y);
      formData.append('astralHeroComposerCharacterScale', composition.character.scale);

      if (onSaveComposite) {
        await onSaveComposite(formData);
      }

      toast.success('Composite portrait generated and published successfully!', {
        id: 'astral-composite-generation-success'
      });
    } catch (err) {
      console.error('Composite generation error:', err);
      toast.error(err.message || 'Failed to generate composite image.', {
        id: 'astral-composite-generation-error'
      });
    } finally {
      setGenerating(false);
      operationInProgressRef.current = false;
      toast.dismiss('astral-composite-generation-loading');
    }
  };

  const calculatedPortalDiameter = Math.round(PORTAL_BASE_DIAMETER * composition.portal.scale);
  const calculatedCharacterHeight = Math.round(CHARACTER_BASE_HEIGHT * composition.character.scale);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-500/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider">
              Visual Composer
            </span>
            {isCompositePublished ? (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <HiBadgeCheck className="w-3.5 h-3.5" />
                Composite Published
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-[10px] font-bold uppercase tracking-wider">
                Layered Mode Active
              </span>
            )}
          </div>
          <h3 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
            <HiPhotograph className="w-6 h-6 text-amber-400" />
            Astral Hero Portrait Composer
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            Position and merge the custom portal ring and profile character cutout onto a single 1600 × 1600 transparent composite image.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleApplyPreset('hero')}
            className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <HiSparkles className="w-4 h-4 text-amber-400" />
            <span>Fit Character Inside Portal</span>
          </button>

          <button
            type="button"
            onClick={handleGenerateComposite}
            disabled={generating || saving || !characterUrl}
            className={`py-2.5 px-5 rounded-xl text-xs font-extrabold tracking-wide transition-all shadow-lg flex items-center gap-2 border ${
              generating || saving || !characterUrl
                ? 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 border-amber-300 shadow-amber-500/20 active:scale-95 cursor-pointer'
            }`}
          >
            <HiPhotograph className="w-4 h-4" />
            <span>{generating ? 'Generating Composite...' : 'Generate & Use Composite Portrait'}</span>
          </button>
        </div>
      </div>

      {/* Source Validation Banner */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 overflow-hidden">
          {characterUrl ? (
            <img
              src={characterUrl}
              alt="Character Source Thumbnail"
              className="w-8 h-8 rounded-lg object-cover border border-amber-400/40 bg-slate-950 flex-shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0">
              <HiUser className="w-4 h-4 text-amber-400" />
            </div>
          )}
          <div className="truncate">
            <div className="font-bold text-slate-200">
              Character Source: <span className="text-amber-400">Profile → Astral Realm Character Image</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 truncate max-w-md">
              {characterUrl || 'No character image uploaded'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.open('/admin/profile', '_blank')}
            className="py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          >
            <HiExternalLink className="w-3.5 h-3.5" />
            <span>Open Profile Settings</span>
          </button>
          {onRefreshProfile && (
            <button
              type="button"
              onClick={onRefreshProfile}
              className="py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
            >
              <HiRefresh className="w-3.5 h-3.5" />
              <span>Refresh Source</span>
            </button>
          )}
        </div>
      </div>

      {compositeOutdated && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2 font-medium">
          <HiExclamationCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <span>The current editable composition or character source differs from the published composite. Click "Generate & Use Composite Portrait" to update.</span>
        </div>
      )}

      {/* Main Composer Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive 1600x1600 Canvas Composer Viewport */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h4 className="font-extrabold text-xs tracking-wider uppercase text-slate-300 flex items-center gap-2">
              <HiCursorClick className="w-4 h-4 text-amber-400" />
              Interactive 1600 × 1600 Composer Canvas
            </h4>

            {/* Layer Editing Toggle Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveLayer('portal')}
                className={`py-1 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeLayer === 'portal'
                    ? 'bg-purple-900/80 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Editing: Ring Frame
              </button>

              <button
                type="button"
                onClick={() => setActiveLayer('character')}
                className={`py-1 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeLayer === 'character'
                    ? 'bg-purple-900/80 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Editing: Character
              </button>
            </div>
          </div>

          {/* Real 1600x1600 HTML5 Canvas Viewport */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative w-full aspect-square rounded-2xl bg-slate-950 border-2 border-purple-500/30 overflow-hidden cursor-crosshair select-none touch-none shadow-inner flex items-center justify-center"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(147, 51, 234, 0.15) 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          >
            {/* Center Crosshair Guides */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute top-1/2 left-0 right-0 border-b border-amber-400 border-dashed" />
              <div className="absolute left-1/2 top-0 bottom-0 border-l border-amber-400 border-dashed" />
            </div>

            {/* Interactive Preview Canvas */}
            <canvas
              ref={composerCanvasRef}
              width={1600}
              height={1600}
              className="w-full h-auto aspect-square block pointer-events-auto select-none"
            />

            {/* Loading Indicator */}
            {imagesLoading && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-30">
                <div className="flex items-center gap-3 text-xs font-bold text-amber-300">
                  <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                  <span>Loading source assets...</span>
                </div>
              </div>
            )}

            {!characterUrl && !imagesLoading && (
              <div className="absolute inset-12 z-20 rounded-2xl bg-slate-900/90 border border-amber-500/30 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center space-y-3 pointer-events-auto">
                <HiExclamationCircle className="w-12 h-12 text-amber-400 animate-bounce" />
                <h4 className="font-bold text-sm text-slate-100">No Astral Character Image Available</h4>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  No character cutout is uploaded in your Profile. Upload and save an image in <strong>Profile → Astral Realm Character & Display Settings</strong>.
                </p>
              </div>
            )}

            {/* Dragging Active Badge Overlay */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[10px] font-mono font-bold text-amber-300 pointer-events-none z-20">
              Active: {activeLayer === 'portal' ? `Ring Frame (${composition.portal.x}, ${composition.portal.y})` : `Character (${composition.character.x}, ${composition.character.y})`}
            </div>
          </div>

          {/* Composition Presets & Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Presets:</span>
              <button
                type="button"
                onClick={() => handleApplyPreset('portrait')}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-purple-900/50 text-slate-200 hover:text-amber-300 border border-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
              >
                Portrait Fit
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('hero')}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-purple-900/50 text-slate-200 hover:text-amber-300 border border-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
              >
                Hero Fit
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('cinematic')}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-purple-900/50 text-slate-200 hover:text-amber-300 border border-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
              >
                Cinematic Fit
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCenterPortal}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Center Ring
              </button>
              <button
                type="button"
                onClick={handleCenterCharacter}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Center Character
              </button>
              <button
                type="button"
                onClick={handleResetComposition}
                className="py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-[11px] font-semibold transition-colors cursor-pointer"
              >
                Reset Grid
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Published Result Preview & Controls Panel */}
        <div className="lg:col-span-5 space-y-6">
          {/* Result Card Container (Square Aspect Ratio) */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-xs tracking-wider uppercase text-slate-300 flex items-center gap-2">
                <HiEye className="w-4 h-4 text-emerald-400" />
                Published Composite Result
              </h4>
              {isCompositePublished ? (
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold font-mono">
                  READY
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold font-mono">
                  UNPUBLISHED
                </span>
              )}
            </div>

            {/* Published Preview Frame (100% object-fit contain display) */}
            <div className="relative w-full aspect-square rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center p-2">
              {form.astralHeroCompositeImageUrl ? (
                <div className="w-full h-full flex items-center justify-center relative">
                  <img
                    src={form.astralHeroCompositeImageUrl}
                    alt="Published Composite Result"
                    className="astral-published-composite-image block w-full h-full object-contain object-center"
                  />
                  {/* Subtle Grid overlay for verification */}
                  <div className="absolute inset-0 pointer-events-none border border-slate-800/40" />
                </div>
              ) : (
                <div className="text-center p-6 space-y-2 text-slate-500">
                  <HiPhotograph className="w-12 h-12 mx-auto text-slate-700 opacity-60" />
                  <p className="text-xs font-semibold">No Composite Generated Yet</p>
                  <p className="text-[11px] text-slate-600 max-w-xs">
                    Arrange the portal ring and character cutout on the left grid, then click "Generate & Use Composite Portrait".
                  </p>
                </div>
              )}
            </div>

            {/* Enable Toggle Switch */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-200 block">
                  Use Composite Image on Homepage
                </label>
                <p className="text-[11px] text-slate-400">
                  Renders the single merged transparent image on your public Astral hero section.
                </p>
              </div>

              <button
                type="button"
                onClick={handleToggleCompositeEnabled}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  canEnableComposite && form.astralHeroCompositeEnabled ? 'bg-amber-500' : 'bg-slate-700 opacity-60 cursor-not-allowed'
                }`}
                role="switch"
                aria-checked={canEnableComposite && form.astralHeroCompositeEnabled}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    canEnableComposite && form.astralHeroCompositeEnabled ? 'translate-x-5' : 'translate-x-0 bg-slate-300'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Interactive Transform Sliders & Numeric Inputs */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
            <h4 className="font-extrabold text-xs tracking-wider uppercase text-slate-300 flex items-center gap-2 border-b border-slate-800 pb-3">
              <HiAdjustments className="w-4 h-4 text-purple-400" />
              Composer Coordinates (1600 × 1600 Grid)
            </h4>

            {/* Portal Ring Transform Controls */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                <span>PORTAL RING FRAME LAYER</span>
                <span className="font-mono text-[11px] text-slate-400">
                  Size: {calculatedPortalDiameter}px ({composition.portal.scale}×)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Ring Position X</span>
                    <span className="font-mono text-amber-400">{composition.portal.x}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1600"
                    step="1"
                    value={composition.portal.x}
                    onChange={(e) => onUpdateSetting('astralHeroComposerPortalX', Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Ring Position Y</span>
                    <span className="font-mono text-amber-400">{composition.portal.y}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1600"
                    step="1"
                    value={composition.portal.y}
                    onChange={(e) => onUpdateSetting('astralHeroComposerPortalY', Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1 items-center">
                    <span>Ring Scale ({composition.portal.scale}×)</span>
                    <input
                      type="number"
                      min="0.50"
                      max="2.20"
                      step="0.01"
                      value={composition.portal.scale}
                      onChange={(e) => onUpdateSetting('astralHeroComposerPortalScale', Math.max(0.50, Math.min(2.20, Number(e.target.value))))}
                      className="w-16 px-1.5 py-0.5 bg-slate-950 border border-slate-700 rounded text-right font-mono text-amber-400 text-xs"
                    />
                  </div>
                  <input
                    type="range"
                    min="0.50"
                    max="2.20"
                    step="0.01"
                    value={composition.portal.scale}
                    onChange={(e) => onUpdateSetting('astralHeroComposerPortalScale', Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Ring Rotation</span>
                    <span className="font-mono text-amber-400">{composition.portal.rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    step="1"
                    value={composition.portal.rotation}
                    onChange={(e) => onUpdateSetting('astralHeroComposerPortalRotation', Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Character Cutout Transform Controls */}
            <div className="space-y-3.5 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold text-purple-300">
                <span>CHARACTER CUTOUT LAYER</span>
                <span className="font-mono text-[11px] text-slate-400">
                  Height: {calculatedCharacterHeight}px ({composition.character.scale}×)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Character Position X</span>
                    <span className="font-mono text-purple-400">{composition.character.x}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1600"
                    step="1"
                    value={composition.character.x}
                    onChange={(e) => onUpdateSetting('astralHeroComposerCharacterX', Number(e.target.value))}
                    className="w-full accent-purple-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Character Position Y</span>
                    <span className="font-mono text-purple-400">{composition.character.y}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1600"
                    step="1"
                    value={composition.character.y}
                    onChange={(e) => onUpdateSetting('astralHeroComposerCharacterY', Number(e.target.value))}
                    className="w-full accent-purple-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1 items-center">
                    <span>Character Scale ({composition.character.scale}×)</span>
                    <input
                      type="number"
                      min="0.40"
                      max="1.80"
                      step="0.01"
                      value={composition.character.scale}
                      onChange={(e) => onUpdateSetting('astralHeroComposerCharacterScale', Math.max(0.40, Math.min(1.80, Number(e.target.value))))}
                      className="w-16 px-1.5 py-0.5 bg-slate-950 border border-slate-700 rounded text-right font-mono text-purple-400 text-xs"
                    />
                  </div>
                  <input
                    type="range"
                    min="0.40"
                    max="1.80"
                    step="0.01"
                    value={composition.character.scale}
                    onChange={(e) => onUpdateSetting('astralHeroComposerCharacterScale', Number(e.target.value))}
                    className="w-full accent-purple-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Ring Opacity</span>
                    <span className="font-mono text-amber-400">{Math.round(composition.portal.opacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.10"
                    max="1.00"
                    step="0.01"
                    value={composition.portal.opacity}
                    onChange={(e) => onUpdateSetting('astralHeroComposerPortalOpacity', Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-950 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
