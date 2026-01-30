import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

export function DropZone({ onImageSelect }) {
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => onImageSelect(event.target.result);
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const handleInputChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => onImageSelect(event.target.result);
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  return (
    <div 
      className="relative group cursor-pointer"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-violet-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
      <label className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-zinc-700 rounded-lg bg-zinc-900/50 hover:bg-zinc-800/50 transition-all backdrop-blur-xl">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Upload className="w-12 h-12 mb-4 text-zinc-400 group-hover:scale-110 transition-transform duration-300 group-hover:text-pink-500" />
          <p className="mb-2 text-sm text-zinc-400">
            <span className="font-semibold text-zinc-200">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-zinc-500">SVG, PNG, JPG or GIF</p>
        </div>
        <input type="file" className="hidden" accept="image/*" onChange={handleInputChange} />
      </label>
    </div>
  );
}
