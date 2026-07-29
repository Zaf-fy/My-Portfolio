import React, { useState } from 'react';
import { HiDocumentText, HiUpload, HiCheckCircle } from 'react-icons/hi';

export const FileUploader = ({ label = 'Upload Resume PDF', currentUrl, fileName, onFileSelect }) => {
  const [selectedName, setSelectedName] = useState(fileName || '');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
        {label}
      </label>

      <div className="flex items-center gap-3">
        <label className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-dark-text font-semibold text-xs hover:border-accent-primary transition-colors cursor-pointer active:scale-95">
          <HiUpload className="w-4 h-4 text-accent-primary" />
          Choose Document File
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
        </label>

        {selectedName && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <HiCheckCircle className="w-4 h-4" />
            {selectedName}
          </span>
        )}

        {!selectedName && currentUrl && (
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-accent-primary hover:underline font-semibold"
          >
            View Existing Resume
          </a>
        )}
      </div>
    </div>
  );
};
