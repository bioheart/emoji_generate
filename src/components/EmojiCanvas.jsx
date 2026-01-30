import React, { useEffect, useRef, useState } from 'react';
import { buildEmojiColorMap, findClosestEmoji, getAsciiChar } from '../utils/emojiEngine';
import { EMOJI_CATEGORIES, ASCII_CHARS } from '../utils/emojiList';

const CANVAS_SCALE = 2;

export function EmojiCanvas({ 
  imageUrl, 
  gridSize = 64, 
  onDownloadReady, 
  setStatus,
  mode = 'EMOJI', // 'EMOJI' | 'ASCII' | 'PIXEL'
  category = 'All', // key of EMOJI_CATEGORIES
  asciiMode = 'COLOR' // 'COLOR' | 'BW'
}) {
  const canvasRef = useRef(null);
  const [colorMap, setColorMap] = useState(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Initialize/Update Color Map when category changes
  useEffect(() => {
    if (mode === 'ASCII' || mode === 'PIXEL') {
      setIsMapReady(true);
      return;
    }

    setIsMapReady(false);
    const selectedEmojis = EMOJI_CATEGORIES[category] || EMOJI_CATEGORIES.All;
    
    setStatus(`Loading ${category} emojis...`);
    
    // Small timeout to allow UI to update
    setTimeout(() => {
        buildEmojiColorMap(selectedEmojis).then(map => {
        setColorMap(map);
        setIsMapReady(true);
        setStatus('');
        console.log('Emoji Color Map Built', map.length);
        });
    }, 10);
  }, [category, mode, setStatus]);

  // Process Image
  useEffect(() => {
    if (!imageUrl || !canvasRef.current) return;
    if (mode === 'EMOJI' && !isMapReady) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const image = new Image();
    
    // Enable cors if needed for external images, though usually we use dataURL here
    image.crossOrigin = "Anonymous";

    image.onload = () => {
      setStatus('Processing...');
      
      const aspectRatio = image.width / image.height;
      const cols = gridSize;
      const rows = Math.round(gridSize / aspectRatio);
      
      const emojiSize = 16;
      canvas.width = cols * emojiSize * CANVAS_SCALE;
      canvas.height = rows * emojiSize * CANVAS_SCALE;
      
      ctx.scale(CANVAS_SCALE, CANVAS_SCALE);
      
      const offCanvas = document.createElement('canvas');
      offCanvas.width = cols;
      offCanvas.height = rows;
      const offCtx = offCanvas.getContext('2d');
      offCtx.drawImage(image, 0, 0, cols, rows);
      
      const imgData = offCtx.getImageData(0, 0, cols, rows).data;
      
      // Font setup
      if (mode === 'ASCII') {
        ctx.font = `bold ${emojiSize}px monospace`;
      } else {
        ctx.font = `${emojiSize}px sans-serif`;
      }
      
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Clear background
      ctx.fillStyle = '#09090b'; 
      ctx.fillRect(0, 0, cols * emojiSize, rows * emojiSize);
      
      requestAnimationFrame(() => {
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const index = (y * cols + x) * 4;
            const r = imgData[index];
            const g = imgData[index + 1];
            const b = imgData[index + 2];
            const a = imgData[index + 3];

            if (a < 20) continue;

            const color = { r, g, b };
            let charToDraw = '';
            
            if (mode === 'ASCII') {
              charToDraw = getAsciiChar(color, ASCII_CHARS);
              if (asciiMode === 'BW') {
                 ctx.fillStyle = '#FFFFFF';
              } else {
                 ctx.fillStyle = `rgb(${r},${g},${b})`;
              }
            } else if (mode === 'PIXEL') {
                ctx.fillStyle = `rgb(${r},${g},${b})`;
                // Draw rectangle slightly larger to avoid gaps or exact size
                ctx.fillRect(x * emojiSize, y * emojiSize, emojiSize + 0.5, emojiSize + 0.5);
                continue; // Skip text drawing
            } else {
              charToDraw = findClosestEmoji(color, colorMap);
              ctx.fillStyle = '#FFFFFF'; // Emoji color is inherent, fillStyle doesn't affect it usually unless it's a text emoji
            }
            
            const posX = x * emojiSize + emojiSize / 2;
            const posY = y * emojiSize + emojiSize / 2;
            
            ctx.fillText(charToDraw, posX, posY);
          }
        }
        setStatus('');
        if (onDownloadReady) onDownloadReady(canvas.toDataURL('image/png'));
      });
    };
    
    image.src = imageUrl;

  }, [imageUrl, gridSize, colorMap, isMapReady, mode, category, asciiMode, setStatus, onDownloadReady]);

  return (
    <div className="w-full flex justify-center overflow-auto rounded-lg shadow-2xl bg-zinc-900/50 backdrop-blur-lg border border-zinc-800 p-4">
       <canvas 
        ref={canvasRef} 
        style={{ maxWidth: '100%', height: 'auto', maxHeight: '80vh' }}
      />
    </div>
  );
}
