
/**
 * Calculates the average color of an emoji by rendering it to a canvas.
 * @param {string} emoji 
 * @param {CanvasRenderingContext2D} ctx 
 * @returns {{r: number, g: number, b: number}}
 */
function getEmojiColor(emoji, ctx) {
  ctx.clearRect(0, 0, 30, 30);
  ctx.font = '24px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 15, 15);
  
  const imageData = ctx.getImageData(0, 0, 30, 30).data;
  let r = 0, g = 0, b = 0, count = 0;
  
  for (let i = 0; i < imageData.length; i += 4) {
    const alpha = imageData[i + 3];
    if (alpha > 10) { 
      r += imageData[i];
      g += imageData[i + 1];
      b += imageData[i + 2];
      count++;
    }
  }
  
  if (count === 0) return { r: 0, g: 0, b: 0 };
  return { r: Math.round(r / count), g: Math.round(g / count), b: Math.round(b / count) };
}

/**
 * Precomputes color map for a specific list of emojis.
 * @param {string[]} emojiList
 * @returns {Promise<Array<{emoji: string, color: {r: number, g: number, b: number}}>>}
 */
export async function buildEmojiColorMap(emojiList) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 30;
    canvas.height = 30;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    
    // Process in chunks to avoid blocking UI if list is huge
    const colorMap = emojiList.map(emoji => ({
      emoji,
      color: getEmojiColor(emoji, ctx)
    }));
    
    resolve(colorMap);
  });
}

/**
 * Finds the closest matching emoji for a given color.
 * @param {{r: number, g: number, b: number}} targetColor 
 * @param {Array<{emoji: string, color: {r: number, g: number, b: number}}>} colorMap 
 * @returns {string}
 */
export function findClosestEmoji(targetColor, colorMap) {
  let minDistance = Infinity;
  let closestEmoji = ' '; // Default

  // Optimization: If valid colorMap is empty, return space
  if (!colorMap || colorMap.length === 0) return closestEmoji;

  for (const item of colorMap) {
    const { color } = item;
    // Weighted Euclidean distance (red perception is different from blue)
    // Simple Euclidean is usually "good enough" for emojis but let's stick to simple for speed
    const distance = 
      (color.r - targetColor.r) ** 2 + 
      (color.g - targetColor.g) ** 2 + 
      (color.b - targetColor.b) ** 2;
    
    if (distance < minDistance) {
      minDistance = distance;
      closestEmoji = item.emoji;
    }
  }
  return closestEmoji;
}

/**
 * Returns an ASCII character based on brightness.
 * @param {{r: number, g: number, b: number}} color 
 * @param {string} chars - String of characters ordered by density (darkest to lightest or vice versa)
 * @returns {string}
 */
export function getAsciiChar(color, chars = '@%#*+=-:. ') {
  // Calculate relative luminance
  const luminance = 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
  // Map 0-255 to index 0-(chars.length-1)
  // Assuming chars are ordered 'Darkest' -> 'Lightest'.
  // If pixel is white (255), we want empty space (last char).
  // If pixel is black (0), we want dense char (first char).
  const index = Math.floor((luminance / 255) * (chars.length - 1));
  return chars[index];
}
