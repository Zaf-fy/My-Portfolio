import adminApi from '../admin/services/adminApi';
import api from './api';

export const astralBackgroundService = {
  // Admin: Get all section background configs
  getAstralBackgrounds: async () => {
    return adminApi.get(`/astral-backgrounds?t=${Date.now()}`, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
  },

  // Admin: Save multiple section background configs & transition/portal settings
  updateAstralBackgrounds: async (astralBackgrounds, cloudTransitionEnabled, regionArrivalEnabled) => {
    const isCloudEnabled = cloudTransitionEnabled !== undefined
      ? Boolean(cloudTransitionEnabled)
      : (astralBackgrounds?.cloudTransitionEnabled !== undefined
          ? Boolean(astralBackgrounds.cloudTransitionEnabled)
          : true);

    const isArrivalEnabled = regionArrivalEnabled !== undefined
      ? Boolean(regionArrivalEnabled)
      : (astralBackgrounds?.regionArrivalEnabled !== undefined
          ? Boolean(astralBackgrounds.regionArrivalEnabled)
          : true);

    const payload = {
      astralBackgrounds: {
        ...astralBackgrounds,
        cloudTransitionEnabled: isCloudEnabled,
        regionArrivalEnabled: isArrivalEnabled
      },
      cloudTransitionEnabled: isCloudEnabled,
      astralCloudTransitionEnabled: isCloudEnabled,
      regionArrivalEnabled: isArrivalEnabled,
      astralRegionArrivalEnabled: isArrivalEnabled,

      // Explicit Canonical Hero Portal Fields
      astralHeroPortalEnabled: Boolean(astralBackgrounds?.astralHeroPortalEnabled),
      astralHeroPortalFrameUrl: astralBackgrounds?.astralHeroPortalFrameUrl || '',
      astralHeroPortalFramePublicId: astralBackgrounds?.astralHeroPortalFramePublicId || '',
      astralHeroPortalFrameName: astralBackgrounds?.astralHeroPortalFrameName || '',
      astralHeroPortalScale: Number(astralBackgrounds?.astralHeroPortalScale ?? 1.20),
      astralHeroPortalX: Number(astralBackgrounds?.astralHeroPortalX ?? 50),
      astralHeroPortalY: Number(astralBackgrounds?.astralHeroPortalY ?? 46),
      astralHeroPortalOpacity: Number(astralBackgrounds?.astralHeroPortalOpacity ?? 1),
      astralHeroPortalRotation: Number(astralBackgrounds?.astralHeroPortalRotation ?? 0),
      astralHeroPortalBlendMode: astralBackgrounds?.astralHeroPortalBlendMode === 'screen' ? 'screen' : 'normal',
      astralHeroPortalGlowEnabled: astralBackgrounds?.astralHeroPortalGlowEnabled !== false,
      astralHeroCharacterScale: Number(astralBackgrounds?.astralHeroCharacterScale ?? 1.12),
      astralHeroCharacterX: Number(astralBackgrounds?.astralHeroCharacterX ?? 50),
      astralHeroCharacterY: Number(astralBackgrounds?.astralHeroCharacterY ?? 50),

      // Composite Portrait Fields
      astralHeroCompositeEnabled: Boolean(astralBackgrounds?.astralHeroCompositeEnabled),
      astralHeroCompositeImageUrl: astralBackgrounds?.astralHeroCompositeImageUrl || '',
      astralHeroCompositeImagePublicId: astralBackgrounds?.astralHeroCompositeImagePublicId || '',
      astralHeroCompositeImageWidth: Number(astralBackgrounds?.astralHeroCompositeImageWidth ?? 1600),
      astralHeroCompositeImageHeight: Number(astralBackgrounds?.astralHeroCompositeImageHeight ?? 1600),
      astralHeroComposerCanvasWidth: Number(astralBackgrounds?.astralHeroComposerCanvasWidth ?? 1600),
      astralHeroComposerCanvasHeight: Number(astralBackgrounds?.astralHeroComposerCanvasHeight ?? 1600),
      astralHeroComposerPortalX: Number(astralBackgrounds?.astralHeroComposerPortalX ?? 800),
      astralHeroComposerPortalY: Number(astralBackgrounds?.astralHeroComposerPortalY ?? 720),
      astralHeroComposerPortalScale: Number(astralBackgrounds?.astralHeroComposerPortalScale ?? 1.0),
      astralHeroComposerPortalRotation: Number(astralBackgrounds?.astralHeroComposerPortalRotation ?? 0),
      astralHeroComposerPortalOpacity: Number(astralBackgrounds?.astralHeroComposerPortalOpacity ?? 1.0),
      astralHeroComposerCharacterX: Number(astralBackgrounds?.astralHeroComposerCharacterX ?? 800),
      astralHeroComposerCharacterY: Number(astralBackgrounds?.astralHeroComposerCharacterY ?? 920),
      astralHeroComposerCharacterScale: Number(astralBackgrounds?.astralHeroComposerCharacterScale ?? 1.0)
    };

    return adminApi.patch('/astral-backgrounds', payload);
  },

  // Admin: Upload Generated Hero Composite Image
  uploadHeroComposite: async (compositeData) => {
    let bodyData = compositeData;
    // Do NOT set manual Content-Type header for FormData.
    // Axios automatically sets multipart/form-data with the correct boundary string.
    return adminApi.post('/astral-hero-composite', bodyData);
  },

  // Admin: Save single section background config
  updateSectionBackground: async (section, config) => {
    return adminApi.patch(`/astral-backgrounds/${section}`, config);
  },

  // Admin: List uploaded background assets
  listBackgroundAssets: async () => {
    return adminApi.get(`/astral-background-assets?t=${Date.now()}`, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
  },

  // Admin: Upload new background asset
  uploadBackgroundAsset: async (formData) => {
    return adminApi.post('/astral-background-assets', formData);
  },

  // Admin: Delete a background asset
  deleteBackgroundAsset: async (id) => {
    return adminApi.delete(`/astral-background-assets/${id}`);
  },

  // Public / Preview: Get published background configuration
  getPublicAstralBackgrounds: async () => {
    return api.get(`/public/astral-backgrounds?t=${Date.now()}`);
  }
};

export default astralBackgroundService;
