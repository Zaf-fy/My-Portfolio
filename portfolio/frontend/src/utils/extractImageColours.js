/**
 * Extract colors from an Astral character image and blend with base Astral palette.
 * Palette blend ratio: 70% Astral Base + 30% Extracted Image Colors.
 */

const colorCache = new Map();

export const extractImageColours = (imageUrl) => {
  return new Promise((resolve) => {
    if (!imageUrl) {
      return resolve(getDefaultAstralPalette());
    }

    if (colorCache.has(imageUrl)) {
      return resolve(colorCache.get(imageUrl));
    }

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 50;
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(img, 0, 0, size, size);

        const imgData = ctx.getImageData(0, 0, size, size).data;
        let rSum = 0, gSum = 0, bSum = 0, count = 0;

        for (let i = 0; i < imgData.length; i += 4) {
          const a = imgData[i + 3];
          if (a > 50) { // Filter out transparent pixels
            rSum += imgData[i];
            gSum += imgData[i + 1];
            bSum += imgData[i + 2];
            count++;
          }
        }

        if (count === 0) return resolve(getDefaultAstralPalette());

        const rAvg = Math.round(rSum / count);
        const gAvg = Math.round(gSum / count);
        const bAvg = Math.round(bSum / count);

        // Blend 70% Astral Base Palette + 30% Image Derived
        const palette = {
          primary: blendHex('#7c3aed', rgbToHex(rAvg, gAvg, bAvg), 0.7),
          secondary: blendHex('#3b82f6', rgbToHex(rAvg, gAvg, bAvg), 0.7),
          accent: blendHex('#f59e0b', rgbToHex(rAvg, gAvg, bAvg), 0.8),
          glow: `rgba(${Math.min(rAvg + 60, 255)}, ${Math.min(gAvg + 40, 255)}, 255, 0.4)`,
          shadow: 'rgba(11, 15, 25, 0.8)',
          textHighlight: '#fef08a'
        };

        colorCache.set(imageUrl, palette);
        resolve(palette);
      } catch (e) {
        resolve(getDefaultAstralPalette());
      }
    };

    img.onerror = () => {
      resolve(getDefaultAstralPalette());
    };
  });
};

function getDefaultAstralPalette() {
  return {
    primary: '#7c3aed',
    secondary: '#3b82f6',
    accent: '#f59e0b',
    glow: 'rgba(168, 85, 247, 0.4)',
    shadow: 'rgba(11, 15, 25, 0.8)',
    textHighlight: '#fef08a'
  };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function blendHex(baseHex, derivedHex, baseWeight) {
  const b = hexToRgb(baseHex);
  const d = hexToRgb(derivedHex);
  if (!b || !d) return baseHex;
  const w = baseWeight;
  const r = Math.round(b.r * w + d.r * (1 - w));
  const g = Math.round(b.g * w + d.g * (1 - w));
  const bl = Math.round(b.b * w + d.b * (1 - w));
  return rgbToHex(r, g, bl);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return null;
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16)
  };
}
