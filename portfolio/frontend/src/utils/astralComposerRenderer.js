/**
 * Astral Hero Portrait Composer Shared Renderer & Utilities
 * Ensures 100% pixel-perfect identity between Admin Interactive Preview,
 * Local Export Canvas, Generated Result, and Public Homepage.
 */

export const PORTAL_BASE_DIAMETER = 1180;
export const CHARACTER_BASE_HEIGHT = 1100;
export const CANVAS_SIZE = 1600;

const alphaBoundsCache = new Map();

/**
 * Calculates non-transparent pixel bounding box of an HTMLImageElement.
 * Strips transparent source padding so scale controls reflect visible size.
 */
export function getAlphaBounds(image) {
  if (!image || !image.naturalWidth || !image.naturalHeight) {
    return { sourceX: 0, sourceY: 0, sourceWidth: 1, sourceHeight: 1 };
  }

  const cacheKey = `${image.src}_${image.naturalWidth}x${image.naturalHeight}`;
  if (alphaBoundsCache.has(cacheKey)) {
    return alphaBoundsCache.get(cacheKey);
  }

  try {
    const cvs = document.createElement('canvas');
    const w = image.naturalWidth;
    const h = image.naturalHeight;
    cvs.width = w;
    cvs.height = h;
    const ctx = cvs.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(image, 0, 0);

    const imgData = ctx.getImageData(0, 0, w, h).data;
    let minX = w;
    let minY = h;
    let maxX = 0;
    let maxY = 0;
    let found = false;

    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const alpha = imgData[(y * w + x) * 4 + 3];
        if (alpha > 12) {
          found = true;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (!found) {
      const fallback = { sourceX: 0, sourceY: 0, sourceWidth: w, sourceHeight: h };
      alphaBoundsCache.set(cacheKey, fallback);
      return fallback;
    }

    // Refine bounds with 1px step around detected edges
    minX = Math.max(0, minX - 2);
    minY = Math.max(0, minY - 2);
    maxX = Math.min(w - 1, maxX + 2);
    maxY = Math.min(h - 1, maxY + 2);

    const bounds = {
      sourceX: minX,
      sourceY: minY,
      sourceWidth: Math.max(1, maxX - minX + 1),
      sourceHeight: Math.max(1, maxY - minY + 1)
    };

    alphaBoundsCache.set(cacheKey, bounds);
    return bounds;
  } catch (err) {
    console.warn('Alpha bounds extraction failed, using full image frame:', err.message);
    const fallback = {
      sourceX: 0,
      sourceY: 0,
      sourceWidth: image.naturalWidth,
      sourceHeight: image.naturalHeight
    };
    alphaBoundsCache.set(cacheKey, fallback);
    return fallback;
  }
}

/**
 * Draws Portal Ring Frame layer onto 2D canvas context.
 */
export function drawPortalLayer({ context, image, bounds, composition }) {
  if (!image || !bounds) return;

  const portalScale = Number(composition.portalScale ?? 1.0);
  const portalX = Number(composition.portalX ?? 800);
  const portalY = Number(composition.portalY ?? 770);
  const portalRotation = Number(composition.portalRotation ?? 0);
  const portalOpacity = Number(composition.portalOpacity ?? 1.0);

  const diameter = PORTAL_BASE_DIAMETER * portalScale;

  context.save();
  context.globalAlpha = Math.max(0, Math.min(1, portalOpacity));
  context.translate(portalX, portalY);
  context.rotate((portalRotation * Math.PI) / 180);

  context.drawImage(
    image,
    bounds.sourceX,
    bounds.sourceY,
    bounds.sourceWidth,
    bounds.sourceHeight,
    -diameter / 2,
    -diameter / 2,
    diameter,
    diameter
  );

  context.restore();
}

/**
 * Draws Character Cutout layer onto 2D canvas context.
 */
export function drawCharacterLayer({ context, image, bounds, composition }) {
  if (!image || !bounds) return;

  const characterScale = Number(composition.characterScale ?? 1.0);
  const characterX = Number(composition.characterX ?? 800);
  const characterY = Number(composition.characterY ?? 880);

  const visibleAspectRatio = bounds.sourceWidth / bounds.sourceHeight;
  const height = CHARACTER_BASE_HEIGHT * characterScale;
  const width = height * visibleAspectRatio;

  context.save();
  context.translate(characterX, characterY);

  context.drawImage(
    image,
    bounds.sourceX,
    bounds.sourceY,
    bounds.sourceWidth,
    bounds.sourceHeight,
    -width / 2,
    -height / 2,
    width,
    height
  );

  context.restore();
}

/**
 * Draws interactive editing guides & handles (Admin Composer Canvas only).
 */
export function drawEditingGuides({ context, activeLayer, portalBounds, characterBounds, composition }) {
  context.save();
  context.lineWidth = 3;
  context.strokeStyle = '#f59e0b'; // Amber-400
  context.fillStyle = '#f59e0b';

  if (activeLayer === 'portal' && portalBounds) {
    const portalScale = Number(composition.portalScale ?? 1.0);
    const portalX = Number(composition.portalX ?? 800);
    const portalY = Number(composition.portalY ?? 770);
    const diameter = PORTAL_BASE_DIAMETER * portalScale;
    const r = diameter / 2;

    context.save();
    context.translate(portalX, portalY);
    context.setLineDash([8, 6]);

    // Circular selection boundary
    context.beginPath();
    context.arc(0, 0, r, 0, Math.PI * 2);
    context.stroke();

    // Four corner resize handles
    context.setLineDash([]);
    const handleSize = 14;
    const corners = [
      { x: -r, y: -r },
      { x: r, y: -r },
      { x: -r, y: r },
      { x: r, y: r }
    ];

    corners.forEach((c) => {
      context.fillRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
      context.strokeRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
    });

    context.restore();
  }

  if (activeLayer === 'character' && characterBounds) {
    const characterScale = Number(composition.characterScale ?? 1.0);
    const characterX = Number(composition.characterX ?? 800);
    const characterY = Number(composition.characterY ?? 880);

    const visibleAspectRatio = characterBounds.sourceWidth / characterBounds.sourceHeight;
    const height = CHARACTER_BASE_HEIGHT * characterScale;
    const width = height * visibleAspectRatio;

    const left = -width / 2;
    const top = -height / 2;

    context.save();
    context.translate(characterX, characterY);
    context.setLineDash([8, 6]);

    // Bounding Box
    context.strokeRect(left, top, width, height);

    // Four corner handles
    context.setLineDash([]);
    const handleSize = 14;
    const corners = [
      { x: left, y: top },
      { x: left + width, y: top },
      { x: left, y: top + height },
      { x: left + width, y: top + height }
    ];

    corners.forEach((c) => {
      context.fillRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
      context.strokeRect(c.x - handleSize / 2, c.y - handleSize / 2, handleSize, handleSize);
    });

    context.restore();
  }

  context.restore();
}

/**
 * Universal Shared Renderer:
 * Renders the exact 1600 x 1600 composite scene on any HTMLCanvasElement or OffscreenCanvas.
 */
export function renderAstralCompositeScene({
  canvas,
  portalImage,
  characterImage,
  portalBounds,
  characterBounds,
  composition,
  showGuides = false,
  activeLayer = 'character'
}) {
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Clear transparent 1600 x 1600 canvas
  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // 2. Draw Portal Ring Frame (Layer Order: Behind Character)
  if (portalImage && portalBounds) {
    drawPortalLayer({
      context: ctx,
      image: portalImage,
      bounds: portalBounds,
      composition: composition.portal || composition
    });
  }

  // 3. Draw Character Cutout (Layer Order: In front of Portal Ring)
  if (characterImage && characterBounds) {
    drawCharacterLayer({
      context: ctx,
      image: characterImage,
      bounds: characterBounds,
      composition: composition.character || composition
    });
  }

  // 4. Optionally draw editing guides (Admin Preview Canvas only)
  if (showGuides) {
    drawEditingGuides({
      context: ctx,
      activeLayer,
      portalBounds,
      characterBounds,
      composition: {
        portalScale: composition.portal?.scale ?? composition.portalScale,
        portalX: composition.portal?.x ?? composition.portalX,
        portalY: composition.portal?.y ?? composition.portalY,
        characterScale: composition.character?.scale ?? composition.characterScale,
        characterX: composition.character?.x ?? composition.characterX,
        characterY: composition.character?.y ?? composition.characterY
      }
    });
  }
}
