/**
 * Creates 3D point cloud coordinates from segmented person mask with edge detection.
 */
export function createPortraitPointCloud(segmented, targetCount) {
  const { cleanedMask, pixelData, bounds, width, height } = segmented;
  const fgWidth = Math.max(1, bounds.maxX - bounds.minX);
  const fgHeight = Math.max(1, bounds.maxY - bounds.minY);

  const rawPoints = [];

  // Sample foreground pixels inside bounding box
  for (let y = bounds.minY; y <= bounds.maxY; y += 2) {
    for (let x = bounds.minX; x <= bounds.maxX; x += 2) {
      if (cleanedMask[y * width + x] === 1) {
        const idx = (y * width + x) * 4;
        const brightness = (pixelData[idx] + pixelData[idx + 1] + pixelData[idx + 2]) / 3;

        // Scale person to [-1.0, 1.0] x [-1.35, 1.35]
        const px = (((x - bounds.minX) / fgWidth) - 0.5) * 2.0;
        const py = -((((y - bounds.minY) / fgHeight) - 0.5) * 2.6); // Invert Y
        const pz = ((brightness / 255) - 0.5) * 0.08;

        rawPoints.push(px, py, pz);
      }
    }
  }

  return rawPoints;
}
