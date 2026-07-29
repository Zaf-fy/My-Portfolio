/**
 * Person Segmentation & Foreground Extraction Module
 * Extracts the human profile (head, hair, face, neck, shoulders, clothing) while removing the background.
 */
export function segmentProfilePerson(ctx, width, height) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  // 1. Estimate background RGB from border pixels
  let bgR = 0, bgG = 0, bgB = 0, bgSamples = 0;
  const samplePx = (x, y) => {
    const idx = (y * width + x) * 4;
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
    bgSamples++;
  };

  for (let x = 0; x < width; x += 8) {
    samplePx(x, 0);
    samplePx(x, height - 1);
  }
  for (let y = 0; y < height; y += 8) {
    samplePx(0, y);
    samplePx(width - 1, y);
  }
  bgR /= bgSamples;
  bgG /= bgSamples;
  bgB /= bgSamples;

  // 2. Initial mask based on Euclidean color distance from estimated background
  const mask = new Uint8Array(width * height);
  let tolerance = 46;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const a = data[idx + 3];
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);
      if (a > 30 && dist > tolerance) {
        mask[y * width + x] = 1;
      }
    }
  }

  // 3. 3x3 Majority Neighborhood Filter Cleanup
  const cleanedMask = new Uint8Array(width * height);
  let minX = width, maxX = 0, minY = height, maxY = 0;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let neighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          neighbors += mask[(y + dy) * width + (x + dx)];
        }
      }
      if (neighbors >= 4) {
        cleanedMask[y * width + x] = 1;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Fallback bounding box if needed
  if (minX >= maxX || minY >= maxY) {
    minX = Math.floor(width * 0.1);
    maxX = Math.floor(width * 0.9);
    minY = Math.floor(height * 0.05);
    maxY = Math.floor(height * 0.95);
  }

  return {
    cleanedMask,
    pixelData: data,
    bounds: { minX, maxX, minY, maxY },
    width,
    height
  };
}
