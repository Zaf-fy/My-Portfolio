import React, { useState, useEffect, useRef } from 'react';
import { HiPlus, HiX, HiPhotograph, HiUpload } from 'react-icons/hi';

export const ScreenshotsUploader = ({ screenshots = [], onFilesSelect, onRemoveScreenshot }) => {
  const [previews, setPreviews] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (Array.isArray(screenshots)) {
      setPreviews(
        screenshots.map((s) => ({
          url: typeof s === 'string' ? s : s?.url || '',
          id: s?._id || s?.publicId || Math.random().toString()
        }))
      );
    }
  }, [screenshots]);

  const handleFiles = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const newFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'));

    if (newFiles.length > 0) {
      const newPreviews = newFiles.map((file) => ({
        url: URL.createObjectURL(file),
        file,
        id: Math.random().toString()
      }));
      setPreviews((prev) => [...prev, ...newPreviews]);
      if (onFilesSelect) onFilesSelect(newFiles);
    }
  };

  const handleFileChange = (e) => {
    handleFiles(e.target.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleRemove = (idx, item) => {
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
    if (onRemoveScreenshot) onRemoveScreenshot(idx, item);
  };

  return (
    <div className="space-y-4">
      <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
        Additional Project Screenshots
      </label>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Grid of Screenshots + Drag-and-Drop Dropzone */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {previews.map((item, idx) => (
          <div key={item.id || idx} className="relative group h-36 rounded-2xl overflow-hidden border border-light-border dark:border-dark-border bg-slate-900 shadow-sm">
            <img src={item.url} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" />
            <button
              type="button"
              onClick={() => handleRemove(idx, item)}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-red-600 transition-colors shadow-md z-10"
              title="Remove Screenshot"
            >
              <HiX className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] text-white font-medium">
              Screenshot {idx + 1}
            </div>
          </div>
        ))}

        {/* Dropzone Card */}
        <div
          onClick={() => fileInputRef.current && fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`h-36 rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center p-4 text-center space-y-2 ${
            isDragging
              ? 'border-accent-primary bg-accent-primary/10 scale-[1.02]'
              : 'border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg hover:border-accent-primary'
          }`}
        >
          <div className="p-2.5 rounded-full bg-accent-primary/10 text-accent-primary">
            <HiPlus className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold text-light-text dark:text-dark-text">
            {isDragging ? 'Drop files here' : 'Add Screenshots'}
          </span>
          <span className="text-[10px] text-light-muted dark:text-dark-muted">
            Drag & Drop or Click
          </span>
        </div>
      </div>
    </div>
  );
};
