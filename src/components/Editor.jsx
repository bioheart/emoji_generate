import React, { useState, useCallback } from 'react';
import { EmojiCanvas } from './EmojiCanvas';
import { ArrowLeft, Download, Settings, Sliders, Image as ImageIcon, Palette, Type, Smile } from 'lucide-react';
import { EMOJI_CATEGORIES } from '../utils/emojiList';

export function Editor({ image, onReset }) {
  const [gridSize, setGridSize] = useState(64);
  const [status, setStatus] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [mode, setMode] = useState('EMOJI'); // 'EMOJI' | 'ASCII'
  const [category, setCategory] = useState('All');
  const [asciiMode, setAsciiMode] = useState('COLOR'); // 'COLOR' | 'BW'

  const handleDownload = useCallback(() => {
    if (downloadUrl) {
      const link = document.createElement('a');
      link.download = `mosaic-${mode.toLowerCase()}.png`;
      link.href = downloadUrl;
      link.click();
    }
  }, [downloadUrl, mode]);

  return (
    <div className="w-full h-[calc(100vh-200px)] animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        
        {/* Left Panel: Controls */}
        <div className="lg:col-span-3 flex flex-col gap-6 bg-zinc-900/50 backdrop-blur-md rounded-2xl border border-zinc-800 p-6 h-full overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-4">
            <Settings className="w-5 h-5 text-pink-500" />
            <h2 className="text-lg font-semibold text-zinc-200">Controls</h2>
          </div>

          <div className="space-y-6 flex-1">
            {/* Mode Selection */}
            <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50">
                <label className="text-sm font-medium text-zinc-300 mb-3 block">Rendering Mode</label>
                <div className="grid grid-cols-3 gap-2">
                    <button 
                        onClick={() => setMode('EMOJI')}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'EMOJI' ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/20' : 'bg-zinc-700 text-zinc-400 hover:bg-zinc-600'}`}
                    >
                        <Smile className="w-4 h-4" /> Emoji
                    </button>
                    <button 
                         onClick={() => setMode('ASCII')}
                         className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'ASCII' ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20' : 'bg-zinc-700 text-zinc-400 hover:bg-zinc-600'}`}
                    >
                        <Type className="w-4 h-4" /> ASCII
                    </button>
                    <button 
                         onClick={() => setMode('PIXEL')}
                         className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'PIXEL' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-zinc-700 text-zinc-400 hover:bg-zinc-600'}`}
                    >
                        <div className="w-3 h-3 grid grid-cols-2 gap-[1px]">
                          <div className="bg-current opacity-70"></div>
                          <div className="bg-current opacity-90"></div>
                          <div className="bg-current opacity-50"></div>
                          <div className="bg-current opacity-80"></div>
                        </div>
                        Pixel
                    </button>
                </div>
            </div>

            {/* ASCII Color Selection */}
            {mode === 'ASCII' && (
                <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50 animate-in fade-in slide-in-from-top-2">
                    <label className="text-sm font-medium text-zinc-300 mb-3 block">ASCII Style</label>
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={() => setAsciiMode('COLOR')}
                            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${asciiMode === 'COLOR' ? 'border-violet-500 bg-violet-500/10 text-violet-400' : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:border-zinc-600'}`}
                        >
                            Color
                        </button>
                        <button 
                            onClick={() => setAsciiMode('BW')}
                            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${asciiMode === 'BW' ? 'border-zinc-200 bg-zinc-200/10 text-zinc-200' : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:border-zinc-600'}`}
                        >
                            Black & White
                        </button>
                    </div>
                </div>
            )}

            {/* Category Selection (Only for Emoji Mode) */}
            {mode === 'EMOJI' && (
                <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50 animate-in fade-in slide-in-from-top-2">
                    <label className="text-sm font-medium text-zinc-300 mb-3 block">Emoji Set</label>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.keys(EMOJI_CATEGORIES).map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${category === cat ? 'border-pink-500 bg-pink-500/10 text-pink-400' : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:border-zinc-600'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Density Control */}
            <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50">
              <div className="flex items-center gap-2 mb-3">
                <Sliders className="w-4 h-4 text-zinc-400" />
                <label className="text-sm font-medium text-zinc-300">Density</label>
                <span className="ml-auto text-xs font-mono text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded-full">{gridSize}px</span>
              </div>
              <input 
                type="range" 
                min="32" 
                max="128" 
                step="4" 
                value={gridSize}
                onChange={(e) => setGridSize(Number(e.target.value))}
                className="w-full accent-pink-500 h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            {/* Status Indicator */}
            <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/50 min-h-[60px] flex items-center justify-center">
              {status ? (
                <div className="flex flex-col items-center gap-2 text-pink-400">
                  <span className="text-xs font-medium animate-pulse">{status}</span>
                </div>
              ) : (
                <div className="text-zinc-500 text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Ready
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-zinc-800">
             <button 
              onClick={handleDownload}
              disabled={!downloadUrl || status !== ''}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl shadow-lg shadow-pink-500/20 transition-all hover:scale-[1.02] active:scale-95"
            >
              <Download className="w-5 h-5" />
              <span>Download</span>
            </button>

            <button 
              onClick={onReset}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl transition-colors border border-zinc-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>New Image</span>
            </button>
          </div>
        </div>

        {/* Center Panel: Original Image */}
        <div className="lg:col-span-4 flex flex-col gap-4">
           <div className="bg-zinc-900/50 backdrop-blur-md rounded-xl border border-zinc-800 p-3 flex items-center justify-center">
              <span className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Original
              </span>
           </div>
           
           <div className="flex-1 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 p-4 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <img 
                src={image} 
                alt="Original" 
                className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]" 
              />
           </div>
        </div>

        {/* Right Panel: Generated Result */}
        <div className="lg:col-span-5 flex flex-col gap-4">
           <div className="bg-zinc-900/50 backdrop-blur-md rounded-xl border border-zinc-800 p-3 flex items-center justify-center">
              <span className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                <Palette className="w-4 h-4" /> Result
              </span>
           </div>

           <div className="flex-1 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 p-1 flex items-center justify-center relative overflow-hidden">
              <EmojiCanvas 
                imageUrl={image} 
                gridSize={gridSize} 
                setStatus={setStatus}
                onDownloadReady={setDownloadUrl}
                mode={mode}
                category={category}
                asciiMode={asciiMode}
              />
           </div>
        </div>

      </div>
    </div>
  );
}
