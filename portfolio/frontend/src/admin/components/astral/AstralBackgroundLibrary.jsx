import React, { useState } from 'react';
import { HiCloudUpload, HiTrash, HiCheck, HiExternalLink, HiX } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const AstralBackgroundLibrary = ({
  assets = [],
  astralBackgrounds = {},
  onSelectAsset,
  onUploadAsset,
  onDeleteAsset,
  onClose
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedAssetForView, setSelectedAssetForView] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error(`The selected image is ${(file.size / (1024 * 1024)).toFixed(1)} MB. Maximum allowed size is 10 MB.`);
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    formData.append('name', file.name.replace(/\.[^/.]+$/, ''));

    setUploading(true);
    setUploadProgress(40);

    try {
      await onUploadAsset(formData);
      setUploadProgress(100);
      toast.success('Background asset uploaded successfully!');
    } catch (err) {
      toast.error('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const getSectionsUsingAsset = (url) => {
    if (!url) return [];
    const used = [];
    Object.entries(astralBackgrounds).forEach(([section, config]) => {
      if (config.desktopImageUrl === url || config.mobileImageUrl === url) {
        used.push(section.toUpperCase());
      }
    });
    return used;
  };

  const handleDelete = (asset) => {
    const usedIn = getSectionsUsingAsset(asset.imageUrl);
    if (usedIn.length > 0) {
      const confirmDelete = window.confirm(
        `This image is currently used by: ${usedIn.join(', ')}. Removing it will clear those section backgrounds. Are you sure?`
      );
      if (!confirmDelete) return;
    } else {
      if (!window.confirm(`Delete background asset "${asset.name}"?`)) return;
    }
    onDeleteAsset(asset._id);
  };

  return (
    <div className="fixed inset-0 z-[150] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div>
            <h3 className="text-xl font-bold text-slate-100">Astral Background Library</h3>
            <p className="text-xs text-slate-400">Select, upload, or manage reusable fantasy background images</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Bar */}
        <div className="p-4 bg-slate-800/40 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer transition-colors shadow-lg shadow-amber-500/20">
            <HiCloudUpload className="w-4 h-4" />
            <span>Upload New Background (Max 10MB)</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
          </label>

          {uploading && (
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-amber-400 animate-pulse">Uploading to cloud storage...</span>
              <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Assets Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 flex-1">
          {assets.length === 0 ? (
            <div className="col-span-full py-16 text-center text-slate-400 space-y-2">
              <p className="text-base font-semibold">No background assets in library yet</p>
              <p className="text-xs">Upload your fantasy images to get started!</p>
            </div>
          ) : (
            assets.map((asset) => {
              const usedSections = getSectionsUsingAsset(asset.imageUrl);
              return (
                <div
                  key={asset._id || asset.imageUrl}
                  className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-500/40 transition-colors group shadow-lg"
                >
                  <div className="relative h-40 bg-slate-900 overflow-hidden">
                    <img
                      src={asset.imageUrl}
                      alt={asset.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {usedSections.length > 0 && (
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-purple-900/90 text-amber-300 text-[10px] font-mono font-bold border border-amber-500/40">
                        Used in: {usedSections.join(', ')}
                      </div>
                    )}
                  </div>

                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-100 truncate">{asset.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{asset.originalFilename || 'Background image'}</p>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono mt-1">
                        <span>{asset.width || 1920} × {asset.height || 1080}</span>
                        <span>•</span>
                        <span>{asset.fileSize ? `${(asset.fileSize / (1024 * 1024)).toFixed(1)} MB` : 'PNG/WebP'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onSelectAsset(asset.imageUrl, asset.publicId)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1 shadow-md"
                      >
                        <HiCheck className="w-4 h-4" />
                        <span>Select Asset</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedAssetForView(asset.imageUrl)}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-slate-100 hover:bg-slate-700 transition-colors"
                        title="View Full Image"
                      >
                        <HiExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(asset)}
                        className="p-2 rounded-xl bg-red-950/60 text-red-400 hover:bg-red-900/80 hover:text-red-200 transition-colors"
                        title="Delete Asset"
                      >
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Full Image Modal */}
      {selectedAssetForView && (
        <div
          className="fixed inset-0 z-[200] bg-slate-950/90 flex items-center justify-center p-4"
          onClick={() => setSelectedAssetForView(null)}
        >
          <img
            src={selectedAssetForView}
            alt="Full Preview"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl border border-slate-700 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
