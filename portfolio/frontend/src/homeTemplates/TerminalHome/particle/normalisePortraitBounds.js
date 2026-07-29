/**
 * Spatial sorting & deterministic point count normalizer Float32Array.
 */
export function normalisePortraitBounds(rawPoints, targetCount) {
  const count = Math.floor(rawPoints.length / 3);
  if (count === 0) return new Float32Array(targetCount * 3);

  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      x: rawPoints[i * 3],
      y: rawPoints[i * 3 + 1],
      z: rawPoints[i * 3 + 2]
    });
  }

  // Spatial sort by Y top-to-bottom then X left-to-right
  items.sort((a, b) => {
    if (Math.abs(a.y - b.y) > 0.04) return b.y - a.y;
    return a.x - b.x;
  });

  const result = new Float32Array(targetCount * 3);
  const srcLen = items.length;

  for (let i = 0; i < targetCount; i++) {
    const srcIdx = Math.floor((i / targetCount) * srcLen) % srcLen;
    const item = items[srcIdx];
    const jitterX = srcLen < targetCount ? Math.sin(i * 88) * 0.005 : 0;
    const jitterY = srcLen < targetCount ? Math.cos(i * 44) * 0.005 : 0;

    result[i * 3] = item.x + jitterX;
    result[i * 3 + 1] = item.y + jitterY;
    result[i * 3 + 2] = item.z;
  }

  return result;
}
