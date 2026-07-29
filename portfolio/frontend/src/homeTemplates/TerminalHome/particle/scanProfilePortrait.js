import { segmentProfilePerson } from './segmentProfilePerson';
import { createPortraitPointCloud } from './createPortraitPointCloud';
import { normalisePortraitBounds } from './normalisePortraitBounds';

/**
 * Scans active profile image URL and returns normalised 3D Float32Array particle coordinates.
 */
export function scanProfilePortrait(imgUrl, targetCount, callback) {
  if (!imgUrl) {
    callback(null);
    return;
  }

  const img = new Image();
  img.crossOrigin = 'Anonymous';
  img.src = imgUrl;

  img.onload = () => {
    const size = 384;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Head and Shoulders Cover Crop
    const aspect = img.width / img.height;
    let sw = img.width, sh = img.height, sx = 0, sy = 0;
    if (aspect > 1) {
      sw = img.height;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);

    // Segment & Extract Foreground
    const segmented = segmentProfilePerson(ctx, size, size);
    const rawPoints = createPortraitPointCloud(segmented, targetCount);
    const normalised = normalisePortraitBounds(rawPoints, targetCount);

    callback(normalised);
  };

  img.onerror = () => {
    callback(null);
  };
}
