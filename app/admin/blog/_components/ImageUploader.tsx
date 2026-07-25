'use client';

import { useState, useCallback, useRef } from 'react';
import { Upload, X, Loader2, ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploader({ value, onChange }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedPath, setUploadedPath] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = useCallback(async (file: File) => {
    setError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.error) {
        setError(result.error);
      } else {
        onChange(result.url);
        setUploadedPath(result.path);
      }
    } catch (err) {
      setError('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  }, [onChange]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      uploadFile(files[0]);
    }
  }, [uploadFile]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      uploadFile(files[0]);
    }
  }, [uploadFile]);

  const handleRemove = useCallback(async () => {
    if (uploadedPath) {
      try {
        await fetch('/api/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: uploadedPath }),
        });
      } catch (err) {
        // Ignore delete errors
      }
    }
    onChange('');
    setUploadedPath(null);
  }, [uploadedPath, onChange]);

  // Show image preview if URL exists
  if (value) {
    return (
      <div className="relative aspect-video rounded-lg overflow-hidden bg-stone-100 group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={value}
          alt="Uploaded preview"
          className="w-full h-full object-cover"
        />
        {/* Remove button */}
        <button
          type="button"
          onClick={handleRemove}
          className="absolute top-2 right-2 p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          title="Remove image"
        >
          <X className="w-4 h-4" />
        </button>
        {/* Hidden input to store the URL */}
        <input type="hidden" name="image_url" value={value} />
      </div>
    );
  }

  // Show upload area
  return (
    <div>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative aspect-video rounded-lg border-2 border-dashed cursor-pointer
          flex flex-col items-center justify-center gap-3 transition-colors
          ${isDragging
            ? 'border-amber-500 bg-amber-50'
            : 'border-slate-300 bg-slate-50 hover:border-amber-400 hover:bg-amber-50/50'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {isUploading ? (
          <>
            <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
            <p className="text-sm text-slate-600">Uploading...</p>
          </>
        ) : (
          <>
            <div className="p-3 bg-amber-100 rounded-full">
              {isDragging ? (
                <ImageIcon className="w-6 h-6 text-amber-600" />
              ) : (
                <Upload className="w-6 h-6 text-amber-600" />
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-slate-700">
                {isDragging ? 'Drop image here' : 'Click or drag image to upload'}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                JPEG, PNG, GIF or WebP (max 5MB)
              </p>
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 mt-2">{error}</p>
      )}
    </div>
  );
}
