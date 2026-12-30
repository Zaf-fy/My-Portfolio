import React, { useState, useEffect, useRef } from 'react';
import { HiPhotograph, HiX, HiUpload, HiRefresh } from 'react-icons/hi';

export const ImageUploader = ({ label = 'Upload Image', currentUrl, onFileSelect, onRemove, fitMode = 'contain' }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(currentUrl || '');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!selectedFile) {
      setPreview(currentUrl || '');
    }
  }, [currentUrl, selectedFile]);

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const blobUrl = URL.createObjectURL(file);
      setSelectedFile(file);
      setPreview(blobUrl);
      if (onFileSelect) onFileSelect(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleFile(file);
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
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleContainerClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSelectedFile(null);
    setPreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (onFileSelect) onFileSelect(null);
    if (onRemove) onRemove();
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
        {label}
      </label>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        onClick={handleContainerClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative w-full h-56 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
          isDragging
            ? 'border-accent-primary bg-accent-primary/10 scale-[1.01]'
            : 'border-dashed border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent-primary'
        }`}
      >
        {preview ? (
          <div className="relative w-full h-full group bg-slate-900/90 flex items-center justify-center p-4">
            <img
              src={preview}
              alt="Preview"
              className={`${
                fitMode === 'cover'
                  ? 'w-full h-full object-cover'
                  : 'max-w-full max-h-full object-contain'
              } object-center rounded-lg shadow-sm transition-transform duration-500 group-hover:scale-105`}
            />
            {/* Hover Overlay to Replace Image */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2 p-4 text-center z-10">
              <div className="p-3 rounded-full bg-accent-primary text-white shadow-lg">
                <HiRefresh className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold">Click or Drag & Drop to Replace Image</span>
              <span className="text-xs text-slate-300">Supports PNG, JPG, WebP up to 10MB</span>
            </div>

            {/* Clear Button */}
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-3 right-3 p-2.5 rounded-full bg-black/80 text-white hover:bg-red-600 transition-colors shadow-lg z-20"
              title="Remove Image"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center space-y-3">
            <div className="p-4 rounded-full bg-accent-primary/10 text-accent-primary group-hover:scale-110 transition-transform">
              <HiUpload className="w-8 h-8" />
            </div>
            <div>
              <span className="text-sm font-bold text-light-text dark:text-dark-text block">
                {isDragging ? 'Drop your image file here' : 'Click or Drag & Drop cover image here'}
              </span>
              <span className="text-xs text-light-muted dark:text-dark-muted mt-1 block">
                PNG, JPG, WebP or GIF up to 10MB
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
