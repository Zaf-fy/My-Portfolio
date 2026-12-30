import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_ASTRAL_BACKGROUNDS, ASTRAL_SECTION_KEYS, ASTRAL_SECTION_LABELS } from '../../constants/astralBackgroundDefaults';
import { astralBackgroundService } from '../../services/astralBackgroundService';
import { fetchAdminProfile } from '../services/adminApi';
import { getResolvedAstralCharacterImage } from '../../homeTemplates/AstralHome/AstralCharacter';
import { AstralBackgroundCard } from '../components/astral/AstralBackgroundCard';
import { AstralBackgroundLibrary } from '../components/astral/AstralBackgroundLibrary';
import { AstralHeroPortraitComposer } from '../components/astral/AstralHeroPortraitComposer';
import { AstralCharacter } from '../../homeTemplates/AstralHome/AstralCharacter';
import { HiExternalLink, HiSave, HiRefresh, HiSparkles, HiPhotograph, HiExclamation, HiCloud, HiBadgeCheck, HiDesktopComputer, HiDeviceMobile, HiTrash } from 'react-icons/hi';
import toast from 'react-hot-toast';

/**
 * Normalisation Utility: Ensures all fields have strict type conformity.
 */
const normaliseAstralSettings = (source = {}) => {
  const norm = {
    ...DEFAULT_ASTRAL_BACKGROUNDS,
    ...(source || {}),
    cloudTransitionEnabled: source?.cloudTransitionEnabled !== false && source?.astralCloudTransitionEnabled !== false,
    astralCloudTransitionEnabled: source?.cloudTransitionEnabled !== false && source?.astralCloudTransitionEnabled !== false,
    regionArrivalEnabled: source?.regionArrivalEnabled !== false && source?.astralRegionArrivalEnabled !== false,
    astralRegionArrivalEnabled: source?.regionArrivalEnabled !== false && source?.astralRegionArrivalEnabled !== false,
    astralHeroPortalEnabled: source?.astralHeroPortalEnabled === true,
    astralHeroPortalFrameUrl: String(source?.astralHeroPortalFrameUrl ?? '/assets/astral-hero-portal-frame.png'),
    astralHeroPortalFramePublicId: String(source?.astralHeroPortalFramePublicId ?? 'astral_portal_preset'),
    astralHeroPortalFrameName: String(source?.astralHeroPortalFrameName ?? 'Celestial Violet Ring'),
    astralHeroPortalScale: Number(source?.astralHeroPortalScale ?? 1.20),
    astralHeroPortalX: Number(source?.astralHeroPortalX ?? 50),
    astralHeroPortalY: Number(source?.astralHeroPortalY ?? 46),
    astralHeroPortalOpacity: Number(source?.astralHeroPortalOpacity ?? 1),
    astralHeroPortalRotation: Number(source?.astralHeroPortalRotation ?? 0),
    astralHeroPortalBlendMode: source?.astralHeroPortalBlendMode === 'screen' ? 'screen' : 'normal',
    astralHeroPortalGlowEnabled: source?.astralHeroPortalGlowEnabled !== false,
    astralHeroCharacterScale: Number(source?.astralHeroCharacterScale ?? 1.12),
    astralHeroCharacterX: Number(source?.astralHeroCharacterX ?? 50),
    astralHeroCharacterY: Number(source?.astralHeroCharacterY ?? 50),

    // Composite Portrait Fields
    astralHeroCompositeEnabled: source?.astralHeroCompositeEnabled === true,
    astralHeroCompositeImageUrl: String(source?.astralHeroCompositeImageUrl ?? ''),
    astralHeroCompositeImagePublicId: String(source?.astralHeroCompositeImagePublicId ?? ''),
    astralHeroCompositeImageWidth: Number(source?.astralHeroCompositeImageWidth ?? 1600),
    astralHeroCompositeImageHeight: Number(source?.astralHeroCompositeImageHeight ?? 1600),
    astralHeroCompositeGeneratedAt: source?.astralHeroCompositeGeneratedAt || null,
    astralHeroComposerCanvasWidth: Number(source?.astralHeroComposerCanvasWidth ?? 1600),
    astralHeroComposerCanvasHeight: Number(source?.astralHeroComposerCanvasHeight ?? 1600),
    astralHeroComposerPortalX: Number(source?.astralHeroComposerPortalX ?? 800),
    astralHeroComposerPortalY: Number(source?.astralHeroComposerPortalY ?? 720),
    astralHeroComposerPortalScale: Number(source?.astralHeroComposerPortalScale ?? 1.0),
    astralHeroComposerPortalRotation: Number(source?.astralHeroComposerPortalRotation ?? 0),
    astralHeroComposerPortalOpacity: Number(source?.astralHeroComposerPortalOpacity ?? 1.0),
    astralHeroComposerCharacterX: Number(source?.astralHeroComposerCharacterX ?? 800),
    astralHeroComposerCharacterY: Number(source?.astralHeroComposerCharacterY ?? 920),
    astralHeroComposerCharacterScale: Number(source?.astralHeroComposerCharacterScale ?? 1.0)
  };

  ASTRAL_SECTION_KEYS.forEach((sec) => {
    const secData = source?.[sec] || DEFAULT_ASTRAL_BACKGROUNDS[sec] || {};
    norm[sec] = {
      enabled: secData.enabled !== false,
      desktopImageUrl: secData.desktopImageUrl || '',
      mobileImageUrl: secData.mobileImageUrl || '',
      overlayOpacity: Number(secData.overlayOpacity ?? 0.45),
      overlayColour: secData.overlayColour || '#050515',
      brightness: Number(secData.brightness ?? 0.85),
      saturation: Number(secData.saturation ?? 1.15),
      blur: Number(secData.blur ?? 0),
      parallaxStrength: Number(secData.parallaxStrength ?? 10),
      animationType: secData.animationType || 'stars-float',
      animationSpeed: secData.animationSpeed || 'normal',
      imageFit: secData.imageFit || 'cover'
    };
  });

  return norm;
};

/**
 * Persisted Fields Selector: Extract only persisted data for deterministic deep equality comparison.
 */
const getPersistedAstralFields = (settings) => {
  const norm = normaliseAstralSettings(settings);
  const fields = {
    cloudTransitionEnabled: norm.cloudTransitionEnabled,
    regionArrivalEnabled: norm.regionArrivalEnabled,
    astralHeroPortalEnabled: norm.astralHeroPortalEnabled,
    astralHeroPortalFrameUrl: norm.astralHeroPortalFrameUrl,
    astralHeroPortalFramePublicId: norm.astralHeroPortalFramePublicId,
    astralHeroPortalFrameName: norm.astralHeroPortalFrameName,
    astralHeroPortalScale: norm.astralHeroPortalScale,
    astralHeroPortalX: norm.astralHeroPortalX,
    astralHeroPortalY: norm.astralHeroPortalY,
    astralHeroPortalOpacity: norm.astralHeroPortalOpacity,
    astralHeroPortalRotation: norm.astralHeroPortalRotation,
    astralHeroPortalBlendMode: norm.astralHeroPortalBlendMode,
    astralHeroPortalGlowEnabled: norm.astralHeroPortalGlowEnabled,
    astralHeroCharacterScale: norm.astralHeroCharacterScale,
    astralHeroCharacterX: norm.astralHeroCharacterX,
    astralHeroCharacterY: norm.astralHeroCharacterY,

    // Composite Portrait Persisted Fields
    astralHeroCompositeEnabled: norm.astralHeroCompositeEnabled,
    astralHeroCompositeImageUrl: norm.astralHeroCompositeImageUrl,
    astralHeroCompositeImagePublicId: norm.astralHeroCompositeImagePublicId,
    astralHeroComposerPortalX: norm.astralHeroComposerPortalX,
    astralHeroComposerPortalY: norm.astralHeroComposerPortalY,
    astralHeroComposerPortalScale: norm.astralHeroComposerPortalScale,
    astralHeroComposerPortalRotation: norm.astralHeroComposerPortalRotation,
    astralHeroComposerPortalOpacity: norm.astralHeroComposerPortalOpacity,
    astralHeroComposerCharacterX: norm.astralHeroComposerCharacterX,
    astralHeroComposerCharacterY: norm.astralHeroComposerCharacterY,
    astralHeroComposerCharacterScale: norm.astralHeroComposerCharacterScale
  };

  ASTRAL_SECTION_KEYS.forEach((key) => {
    fields[key] = norm[key];
  });

  return fields;
};

const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export const AstralBackgroundManagerPage = () => {
  const navigate = useNavigate();

  // Profile Document State
  const [profile, setProfile] = useState(null);

  // Single Form Source of Truth
  const [form, setForm] = useState(() => normaliseAstralSettings(DEFAULT_ASTRAL_BACKGROUNDS));

  // Saved Server Snapshot
  const [savedSnapshot, setSavedSnapshot] = useState(() => normaliseAstralSettings(DEFAULT_ASTRAL_BACKGROUNDS));

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [libraryOpen, setLibraryOpen] = useState(false);
  const [activeSectionForLibrary, setActiveSectionForLibrary] = useState(null);
  const [previewMode, setPreviewMode] = useState('desktop');

  const broadcastChannelRef = useRef(null);
  const profileChannelRef = useRef(null);
  const requestInFlightRef = useRef(false);

  // Calculate unsaved changes dynamically using deterministic selector comparison
  const hasUnsavedChanges = useMemo(() => {
    const currentPersisted = getPersistedAstralFields(form);
    const savedPersisted = getPersistedAstralFields(savedSnapshot);
    return !deepEqual(currentPersisted, savedPersisted);
  }, [form, savedSnapshot]);

  // Setup BroadcastChannels for real-time cross-tab synchronization
  useEffect(() => {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel('astral-settings');
      broadcastChannelRef.current = channel;

      channel.onmessage = (event) => {
        if (event.data?.type === 'ASTRAL_SETTINGS_SAVED' && event.data?.settings) {
          const freshNormalized = normaliseAstralSettings(event.data.settings);
          setSavedSnapshot(freshNormalized);
          setForm(freshNormalized);
          toast.success('Settings synchronized from another open tab!');
        }
      };

      const profChannel = new BroadcastChannel('portfolio-profile');
      profileChannelRef.current = profChannel;
      profChannel.onmessage = (event) => {
        if (event.data?.type === 'ASTRAL_CHARACTER_UPDATED') {
          fetchData();
          toast.success('Refreshed Astral character source from Profile!');
        }
      };

      return () => {
        channel.close();
        profChannel.close();
      };
    }
  }, []);

  // Fetch initial background settings, profile record, & library assets
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    if (requestInFlightRef.current) return;
    requestInFlightRef.current = true;
    setLoading(true);

    try {
      const [bgRes, assetsRes, profileRes] = await Promise.all([
        astralBackgroundService.getAstralBackgrounds().catch((err) => {
          console.warn('Astral backgrounds GET failed:', err.message);
          return null;
        }),
        astralBackgroundService.listBackgroundAssets().catch((err) => {
          console.warn('Astral background assets GET failed:', err.message);
          return { success: true, data: [] };
        }),
        fetchAdminProfile().catch((err) => {
          console.warn('Admin profile GET failed:', err.message);
          return null;
        })
      ]);

      if (bgRes?.success && bgRes?.data) {
        const normalised = normaliseAstralSettings(bgRes.data);
        setSavedSnapshot(normalised);
        setForm(normalised);
      } else if (!bgRes) {
        toast.error('Could not load Astral background settings.', { id: 'astral-bg-load-error' });
      }

      if (profileRes?.success && profileRes?.data) {
        setProfile(profileRes.data);
      }

      if (assetsRes?.success && Array.isArray(assetsRes?.data)) {
        setAssets(assetsRes.data);
      }
    } catch (err) {
      console.error('Failed to fetch Astral backgrounds & profile data:', err);
      toast.error('Could not load Astral background settings.', { id: 'astral-bg-load-error' });
    } finally {
      setLoading(false);
      requestInFlightRef.current = false;
    }
  };

  // Resolved Profile Astral Character Image URL (strictly from profile, never static screenshot)
  const rawAstralUrl =
    profile?.astralCharacterImage?.url ||
    (typeof profile?.astralCharacterImage === 'string' ? profile.astralCharacterImage : '') ||
    profile?.profileImage?.url ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '');

  const astralCharacterSourceUrl = (rawAstralUrl && !rawAstralUrl.includes('astral-character.jpg')) ? rawAstralUrl : '';

  const updateSectionConfig = (sectionKey, newConfig) => {
    setForm((prev) => ({
      ...prev,
      [sectionKey]: newConfig
    }));
  };

  const handleToggleCloudTransition = () => {
    setForm((prev) => ({
      ...prev,
      cloudTransitionEnabled: !prev.cloudTransitionEnabled,
      astralCloudTransitionEnabled: !prev.cloudTransitionEnabled
    }));
  };

  const handleToggleRegionArrival = () => {
    setForm((prev) => ({
      ...prev,
      regionArrivalEnabled: !prev.regionArrivalEnabled,
      astralRegionArrivalEnabled: !prev.regionArrivalEnabled
    }));
  };

  const updatePortalSetting = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  // Broadcast settings change to other open browser tabs
  const broadcastSavedSettings = (freshNormalized) => {
    if (broadcastChannelRef.current) {
      broadcastChannelRef.current.postMessage({
        type: 'ASTRAL_SETTINGS_SAVED',
        updatedAt: Date.now(),
        settings: freshNormalized
      });
    }
  };

  // Save All Settings
  const handleSaveAll = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const normalisedForm = normaliseAstralSettings(form);

      const res = await astralBackgroundService.updateAstralBackgrounds(
        normalisedForm,
        normalisedForm.cloudTransitionEnabled,
        normalisedForm.regionArrivalEnabled
      );

      if (res?.success && res?.data) {
        const savedNormalized = normaliseAstralSettings(res.data);

        // Verification guard
        if (savedNormalized.astralHeroPortalEnabled !== normalisedForm.astralHeroPortalEnabled) {
          toast.error('Hero Portal setting could not be saved. Server returned a different enabled state.');
          return;
        }

        setSavedSnapshot(savedNormalized);
        setForm(savedNormalized);
        broadcastSavedSettings(savedNormalized);
        toast.success('Astral settings & Hero Portal frame saved successfully!');
      } else {
        toast.error('Server failed to confirm settings update.');
      }
    } catch (err) {
      toast.error('Failed to save Astral background settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveComposite = async (formData) => {
    setSaving(true);
    try {
      const res = await astralBackgroundService.uploadHeroComposite(formData);
      if (res?.success && res?.data) {
        const savedNormalized = normaliseAstralSettings(res.data);

        if (!savedNormalized.astralHeroCompositeImageUrl) {
          throw new Error('Server saved settings without a composite image URL.');
        }

        setSavedSnapshot(savedNormalized);
        setForm(savedNormalized);
        broadcastSavedSettings(savedNormalized);
        return savedNormalized;
      } else {
        throw new Error(res?.message || 'Server failed to confirm composite upload.');
      }
    } catch (err) {
      console.error('handleSaveComposite error:', err);
      throw err; // Re-throw so caller displays single toast!
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSection = async (sectionKey) => {
    if (saving) return;
    try {
      const res = await astralBackgroundService.updateSectionBackground(sectionKey, form[sectionKey]);
      if (res?.success) {
        toast.success(`Saved background for ${ASTRAL_SECTION_LABELS[sectionKey]?.name || sectionKey}!`);
        const updatedSnapshot = normaliseAstralSettings({
          ...savedSnapshot,
          [sectionKey]: form[sectionKey]
        });
        setSavedSnapshot(updatedSnapshot);
        broadcastSavedSettings(updatedSnapshot);
      }
    } catch (err) {
      toast.error(`Failed to save ${sectionKey} background.`);
    }
  };

  const handleResetUnsaved = () => {
    if (!window.confirm('Discard all unsaved changes and restore last saved state?')) return;
    setForm(structuredClone(savedSnapshot));
    toast.success('Unsaved changes reset.');
  };

  const handleResetPortal = () => {
    const defaultPortal = {
      astralHeroPortalEnabled: true,
      astralHeroPortalFrameUrl: '/assets/astral-hero-portal-frame.png',
      astralHeroPortalFramePublicId: 'astral_portal_preset',
      astralHeroPortalFrameName: 'Celestial Violet Ring',
      astralHeroPortalScale: 1.20,
      astralHeroPortalX: 50,
      astralHeroPortalY: 46,
      astralHeroPortalOpacity: 1,
      astralHeroPortalRotation: 0,
      astralHeroPortalBlendMode: 'normal',
      astralHeroPortalGlowEnabled: true,
      astralHeroCharacterScale: 1.12,
      astralHeroCharacterX: 50,
      astralHeroCharacterY: 50
    };
    setForm((prev) => ({
      ...prev,
      ...defaultPortal
    }));
    toast.success('Hero portal configuration reset to defaults. Click Save to apply.');
  };

  const handleResetSection = (sectionKey) => {
    setForm((prev) => ({
      ...prev,
      [sectionKey]: DEFAULT_ASTRAL_BACKGROUNDS[sectionKey]
    }));
    toast.success(`Reset ${ASTRAL_SECTION_LABELS[sectionKey]?.name || sectionKey} to default configuration.`);
  };

  const handleRestoreDefaults = () => {
    if (!window.confirm('Restore default recommended background mapping for all sections?')) return;
    setForm(normaliseAstralSettings(DEFAULT_ASTRAL_BACKGROUNDS));
    toast.success('Default background mapping restored. Press "Save All Changes" to publish.');
  };

  const handleOpenLibrary = (sectionKey) => {
    setActiveSectionForLibrary(sectionKey);
    setLibraryOpen(true);
  };

  const handleSelectAsset = (url, publicId, assetObj) => {
    if (activeSectionForLibrary === 'portal') {
      updatePortalSetting('astralHeroPortalFrameUrl', url);
      updatePortalSetting('astralHeroPortalFramePublicId', publicId || '');
      updatePortalSetting('astralHeroPortalFrameName', assetObj?.name || 'Custom Portal Frame');
      setLibraryOpen(false);
      toast.success('Assigned portal frame image!');
      return;
    }

    if (!activeSectionForLibrary) return;
    updateSectionConfig(activeSectionForLibrary, {
      ...form[activeSectionForLibrary],
      desktopImageUrl: url,
      desktopImagePublicId: publicId || ''
    });
    setLibraryOpen(false);
    toast.success(`Assigned background image to ${ASTRAL_SECTION_LABELS[activeSectionForLibrary]?.name}!`);
  };

  const handleUploadAsset = async (formData) => {
    const res = await astralBackgroundService.uploadBackgroundAsset(formData);
    if (res?.success && res?.data) {
      setAssets((prev) => [res.data, ...prev]);
    }
  };

  const handleDeleteAsset = async (id) => {
    try {
      const res = await astralBackgroundService.deleteBackgroundAsset(id);
      if (res?.success) {
        setAssets((prev) => prev.filter((a) => a._id !== id));
        toast.success('Background asset deleted.');
      }
    } catch (err) {
      toast.error('Failed to delete asset.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-amber-400 font-mono">
          <HiSparkles className="w-6 h-6 animate-spin" />
          <span>Loading Astral Background Manager & Profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 sm:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-900/60 border border-amber-500/40 text-amber-300 font-mono text-xs uppercase font-bold tracking-widest">
              Template Settings
            </span>
            {hasUnsavedChanges && (
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs font-bold flex items-center gap-1 border border-amber-500/40 animate-pulse">
                <HiExclamation className="w-4 h-4" />
                <span>Unsaved Changes</span>
              </span>
            )}
          </div>
          <h1 className="text-3xl font-display font-extrabold text-slate-100 mt-2">Astral Background Manager</h1>
          <p className="text-sm text-slate-400 mt-1">
            Upload and configure section-specific fantasy backgrounds, hero portal frames, composite portraits, and transition effects for the Astral Realm portfolio.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/preview/homepage/astral')}
            className="py-2.5 px-4 rounded-xl bg-purple-900/70 hover:bg-purple-900 text-amber-300 font-bold text-xs transition-colors flex items-center gap-2 border border-amber-500/40 shadow-lg shadow-purple-950/60 cursor-pointer"
          >
            <HiExternalLink className="w-4 h-4 text-amber-400" />
            <span>Preview Astral Template</span>
          </button>

          <button
            type="button"
            onClick={handleRestoreDefaults}
            disabled={saving}
            className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs transition-colors flex items-center gap-2 border border-slate-800 cursor-pointer disabled:opacity-50"
          >
            <HiRefresh className="w-4 h-4" />
            <span>Restore Default Mapping</span>
          </button>

          {hasUnsavedChanges && (
            <button
              type="button"
              onClick={handleResetUnsaved}
              disabled={saving}
              className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors flex items-center gap-2 border border-slate-700 cursor-pointer disabled:opacity-50"
            >
              <HiRefresh className="w-4 h-4" />
              <span>Reset Unsaved Changes</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="py-2.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-2 shadow-xl shadow-amber-500/20 disabled:opacity-50 cursor-pointer"
          >
            <HiSave className="w-4 h-4" />
            <span>{saving ? 'Saving Changes...' : 'Save All Changes'}</span>
          </button>
        </div>
      </div>

      {/* Astral Hero Portrait Composer Feature Card (Consumes Canonical Profile Character Source) */}
      <AstralHeroPortraitComposer
        form={form}
        characterSourceUrl={astralCharacterSourceUrl}
        profile={profile}
        onUpdateSetting={updatePortalSetting}
        onSaveComposite={handleSaveComposite}
        onRefreshProfile={fetchData}
        saving={saving}
      />

      {/* Hero Portal Design Card Block */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-500/40 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-900/60 text-amber-400 border border-amber-500/30">
              <HiSparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-purple-900/60 text-amber-300 border border-amber-500/30 uppercase font-bold tracking-wider">
                  Magical Feature
                </span>
              </div>
              <h3 className="text-xl font-display font-bold text-slate-100 mt-1">Hero Portal Design</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Upload and configure the magical portal frame displayed around the Astral Hero character.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResetPortal}
              disabled={saving}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors disabled:opacity-50"
            >
              Reset Portal Settings
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-md disabled:opacity-50 cursor-pointer"
            >
              <HiSave className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Portal Settings'}</span>
            </button>
          </div>
        </div>

        {/* Top Enable Switch & Image Assignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-5">
            {/* Enable Switch */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-100">Enable Custom Hero Portal</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${form.astralHeroPortalEnabled === true ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                    {form.astralHeroPortalEnabled === true ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Render custom celestial ring artwork around the character. If disabled or missing, falls back to default CSS ring.
                </p>
              </div>

              <button
                type="button"
                onClick={() => updatePortalSetting('astralHeroPortalEnabled', form.astralHeroPortalEnabled !== true)}
                className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  form.astralHeroPortalEnabled === true ? 'bg-amber-500' : 'bg-slate-700'
                }`}
                role="switch"
                aria-checked={form.astralHeroPortalEnabled === true}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                    form.astralHeroPortalEnabled === true ? 'translate-x-7 bg-slate-950' : 'translate-x-0 bg-slate-300'
                  }`}
                />
              </button>
            </div>

            {/* Portal Frame Image Controls */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wide">Portal Frame Image</span>
                {form.astralHeroPortalFrameUrl && (
                  <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                    {form.astralHeroPortalFrameName || 'astral-hero-portal-frame.png'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-slate-900 border border-purple-500/30 p-1 flex items-center justify-center overflow-hidden shrink-0">
                  {form.astralHeroPortalFrameUrl ? (
                    <img
                      src={form.astralHeroPortalFrameUrl}
                      alt="Portal Frame"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <HiPhotograph className="w-8 h-8 text-slate-600" />
                  )}
                </div>

                <div className="flex flex-wrap gap-2 flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSectionForLibrary('portal');
                      setLibraryOpen(true);
                    }}
                    className="py-2 px-3 rounded-xl bg-purple-900/60 hover:bg-purple-900 text-amber-300 font-bold text-xs border border-amber-500/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <HiPhotograph className="w-4 h-4 text-amber-400" />
                    <span>Choose From Library</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      updatePortalSetting('astralHeroPortalFrameUrl', '/assets/astral-hero-portal-frame.png');
                      updatePortalSetting('astralHeroPortalFrameName', 'astral-hero-portal-frame.png');
                    }}
                    className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <HiRefresh className="w-4 h-4" />
                    <span>Use Preset Ring</span>
                  </button>

                  {form.astralHeroPortalFrameUrl && (
                    <button
                      type="button"
                      onClick={() => updatePortalSetting('astralHeroPortalFrameUrl', '')}
                      className="py-2 px-3 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 font-semibold text-xs border border-rose-500/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <HiTrash className="w-4 h-4" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Blend Mode & Opaque Image Warning */}
              <div className="space-y-2 pt-2 border-t border-slate-900">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-200">Portal Blend Mode</label>
                  <select
                    value={form.astralHeroPortalBlendMode}
                    onChange={(e) => updatePortalSetting('astralHeroPortalBlendMode', e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 font-mono text-xs focus:border-amber-400 focus:outline-none"
                  >
                    <option value="normal">Normal (Alpha Transparent)</option>
                    <option value="screen">Screen (Compatibility Mode for Dark Backgrounds)</option>
                  </select>
                </div>
                <p className="text-[11px] text-slate-400">
                  Use <strong>Normal</strong> for transparent PNG/WebP files. Select <strong>Screen</strong> if your portal image has a black background.
                </p>
              </div>

              {/* Glow Breathing Animation */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                <span className="text-xs font-bold text-slate-200">Enable Portal Glow Animation</span>
                <button
                  type="button"
                  onClick={() => updatePortalSetting('astralHeroPortalGlowEnabled', form.astralHeroPortalGlowEnabled !== true)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    form.astralHeroPortalGlowEnabled === true ? 'bg-amber-500' : 'bg-slate-700'
                  }`}
                  role="switch"
                  aria-checked={form.astralHeroPortalGlowEnabled === true}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                      form.astralHeroPortalGlowEnabled === true ? 'translate-x-5 bg-slate-950' : 'translate-x-0 bg-slate-300'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Sliders Grid */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wide block border-b border-slate-900 pb-2">
                Portal Frame Transform Controls
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Portal Scale */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Portal Scale</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroPortalScale}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.70"
                    max="1.50"
                    step="0.01"
                    value={form.astralHeroPortalScale}
                    onChange={(e) => updatePortalSetting('astralHeroPortalScale', parseFloat(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Portal Opacity */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Portal Opacity</span>
                    <span className="text-amber-400 font-bold">{Math.round(form.astralHeroPortalOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.20"
                    max="1.00"
                    step="0.01"
                    value={form.astralHeroPortalOpacity}
                    onChange={(e) => updatePortalSetting('astralHeroPortalOpacity', parseFloat(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Portal Position X */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Portal Position X</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroPortalX}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={form.astralHeroPortalX}
                    onChange={(e) => updatePortalSetting('astralHeroPortalX', parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Portal Position Y */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Portal Position Y</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroPortalY}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={form.astralHeroPortalY}
                    onChange={(e) => updatePortalSetting('astralHeroPortalY', parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Portal Rotation Offset */}
                <div className="space-y-1 col-span-full">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Portal Rotation Offset</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroPortalRotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="-20"
                    max="20"
                    step="1"
                    value={form.astralHeroPortalRotation}
                    onChange={(e) => updatePortalSetting('astralHeroPortalRotation', parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Character Controls */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wide block border-b border-slate-900 pb-2">
                Character Cutout Transform Controls
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {/* Character Scale */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Scale</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroCharacterScale}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.70"
                    max="1.60"
                    step="0.01"
                    value={form.astralHeroCharacterScale}
                    onChange={(e) => updatePortalSetting('astralHeroCharacterScale', parseFloat(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Character Position X */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Position X</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroCharacterX}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={form.astralHeroCharacterX}
                    onChange={(e) => updatePortalSetting('astralHeroCharacterX', parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>

                {/* Character Position Y */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-slate-300">
                    <span>Position Y</span>
                    <span className="text-amber-400 font-bold">{form.astralHeroCharacterY}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={form.astralHeroCharacterY}
                    onChange={(e) => updatePortalSetting('astralHeroCharacterY', parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 bg-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Preview Column */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-amber-300 font-mono flex items-center gap-1.5">
                  <HiBadgeCheck className="w-4 h-4 text-emerald-400" />
                  <span>Live Hero Portal Preview</span>
                </span>

                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('desktop')}
                    className={`p-1.5 rounded text-xs transition-colors ${previewMode === 'desktop' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                    title="Desktop Preview"
                  >
                    <HiDesktopComputer className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('mobile')}
                    className={`p-1.5 rounded text-xs transition-colors ${previewMode === 'mobile' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                    title="Mobile Preview"
                  >
                    <HiDeviceMobile className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Preview Canvas Container */}
              <div className={`mx-auto transition-all duration-300 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden ${
                previewMode === 'mobile' ? 'max-w-[340px]' : 'w-full'
              }`}>
                <AstralCharacter
                  profile={profile || {}}
                  size="hero"
                  portalSettings={form}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Library Trigger Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 border border-purple-800/50 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-900/60 text-amber-400 border border-amber-500/30">
            <HiPhotograph className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-100">Reusable Background Media Library</h3>
            <p className="text-xs text-slate-400">View, upload, and reuse persistent fantasy images across any section.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveSectionForLibrary('hero');
            setLibraryOpen(true);
          }}
          className="py-2.5 px-4 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-amber-300 font-bold text-xs border border-amber-500/40 transition-colors shadow-md cursor-pointer"
        >
          Open Background Library ({assets.length} Assets)
        </button>
      </div>

      {/* 8 Background Section Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ASTRAL_SECTION_KEYS.map((key) => (
          <AstralBackgroundCard
            key={key}
            sectionKey={key}
            sectionName={ASTRAL_SECTION_LABELS[key]?.name || key}
            sectionDescription={ASTRAL_SECTION_LABELS[key]?.description || ''}
            config={form[key] || DEFAULT_ASTRAL_BACKGROUNDS[key]}
            onChange={updateSectionConfig}
            onSaveSection={handleSaveSection}
            onResetSection={handleResetSection}
            onOpenLibrary={handleOpenLibrary}
          />
        ))}
      </div>

      {/* Section Transition Effect Settings Block (Celestial Cloud Veil) */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-500/30 shadow-2xl space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-xl bg-purple-900/60 text-amber-400 border border-amber-500/30">
            <HiCloud className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-purple-900/60 text-amber-300 border border-amber-500/30 uppercase font-bold tracking-wider">
                Section Transition Effect
              </span>
            </div>
            <h3 className="text-xl font-display font-bold text-slate-100 mt-1">Celestial Cloud Veil</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              A violet-blue cloud overlay briefly hides the boundary between Astral sections and reveals the next fantasy scene.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-100">Enable Celestial Cloud Veil</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${form.cloudTransitionEnabled === true ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                {form.cloudTransitionEnabled === true ? 'ENABLED' : 'DISABLED'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {form.cloudTransitionEnabled === true
                ? 'Subtle cloud transitions are active between major Astral sections.'
                : 'Sections change normally without cloud transitions.'}
            </p>
          </div>

          {/* Toggle Control */}
          <button
            type="button"
            onClick={handleToggleCloudTransition}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              form.cloudTransitionEnabled === true ? 'bg-amber-500' : 'bg-slate-700'
            }`}
            role="switch"
            aria-checked={form.cloudTransitionEnabled === true}
            aria-label="Enable Celestial Cloud Veil"
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                form.cloudTransitionEnabled === true ? 'translate-x-7 bg-slate-950' : 'translate-x-0 bg-slate-300'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Region Arrival Animation Settings Block (Astral Region Arrival) */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-500/30 shadow-2xl space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-xl bg-purple-900/60 text-amber-400 border border-amber-500/30">
            <HiSparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-purple-900/60 text-amber-300 border border-amber-500/30 uppercase font-bold tracking-wider">
                Region Arrival Animation
              </span>
            </div>
            <h3 className="text-xl font-display font-bold text-slate-100 mt-1">Astral Region Arrival</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Animate Astral section titles, primary visuals and interface panels as each fantasy region becomes active.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-100">Enable Astral Region Arrival</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${form.regionArrivalEnabled === true ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
                {form.regionArrivalEnabled === true ? 'ENABLED' : 'DISABLED'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {form.regionArrivalEnabled === true
                ? 'Animate Astral section titles, primary visuals and interface panels as each fantasy region becomes active.'
                : 'Section content appears normally and immediately without arrival entrance animations.'}
            </p>
          </div>

          {/* Toggle Control */}
          <button
            type="button"
            onClick={handleToggleRegionArrival}
            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              form.regionArrivalEnabled === true ? 'bg-amber-500' : 'bg-slate-700'
            }`}
            role="switch"
            aria-checked={form.regionArrivalEnabled === true}
            aria-label="Enable Astral Region Arrival"
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                form.regionArrivalEnabled === true ? 'translate-x-7 bg-slate-950' : 'translate-x-0 bg-slate-300'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reusable Background Library Modal */}
      {libraryOpen && (
        <AstralBackgroundLibrary
          assets={assets}
          astralBackgrounds={form}
          onSelectAsset={handleSelectAsset}
          onUploadAsset={handleUploadAsset}
          onDeleteAsset={handleDeleteAsset}
          onClose={() => setLibraryOpen(false)}
        />
      )}
    </div>
  );
};

export default AstralBackgroundManagerPage;
