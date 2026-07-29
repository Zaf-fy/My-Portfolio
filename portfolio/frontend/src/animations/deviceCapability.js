let cachedTier = null;

export const getDevicePerformanceTier = async () => {
  if (cachedTier) return cachedTier;

  if (typeof window === 'undefined') {
    return 'medium';
  }

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    window.innerWidth < 768;

  if (isMobile) {
    cachedTier = 'low';
    return cachedTier;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      cachedTier = 'low';
      return cachedTier;
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase();
      if (
        renderer.includes('swiftshader') ||
        renderer.includes('llvmpipe') ||
        renderer.includes('software') ||
        renderer.includes('basic render')
      ) {
        cachedTier = 'low';
      } else if (
        renderer.includes('intel') ||
        renderer.includes('uhd graphics') ||
        renderer.includes('hd graphics')
      ) {
        cachedTier = 'medium';
      } else {
        cachedTier = 'high';
      }
    } else {
      cachedTier = 'medium';
    }
  } catch (e) {
    cachedTier = 'medium';
  }

  return cachedTier;
};
