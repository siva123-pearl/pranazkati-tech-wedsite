const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const MAX_RAW_FILE_BYTES = 15 * 1024 * 1024; // 15 MB
export const MAX_STORED_PHOTO_LENGTH = 100000;

export function isValidImageSrc(src?: string): boolean {
  if (!src) return false;
  const trimmed = src.trim();
  if (!trimmed || trimmed.length > MAX_STORED_PHOTO_LENGTH) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) return true;
  return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed);
}

function loadImageFromFile(file: File): Promise<{
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  cleanup: () => void;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode the selected image file.'));
    };
    img.src = objectUrl;
  });
}

export async function optimizePortraitImage(
  file: File,
  maxDataUrlChars = 88000,
): Promise<{ dataUrl: string; sizeKb: number }> {
  if (!ALLOWED_IMAGE_MIME.has(file.type.toLowerCase())) {
    throw new Error('Please upload a JPG, PNG, or WebP image file.');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Image file is too large (maximum 15 MB).');
  }

  const loaded = await loadImageFromFile(file);
  try {
    const dimensionTargets = [
      { maxW: 420, maxH: 560 },
      { maxW: 320, maxH: 427 },
      { maxW: 240, maxH: 320 },
    ];
    const formats: Array<{ mime: string; qualities: number[] }> = [
      { mime: 'image/webp', qualities: [0.84, 0.72, 0.58] },
      { mime: 'image/jpeg', qualities: [0.82, 0.7, 0.55] },
    ];

    for (const target of dimensionTargets) {
      const scale = Math.min(1, target.maxW / loaded.width, target.maxH / loaded.height);
      const width = Math.max(1, Math.round(loaded.width * scale));
      const height = Math.max(1, Math.round(loaded.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Browser image processing is unavailable.');
      }

      ctx.fillStyle = '#0E162B';
      ctx.fillRect(0, 0, width, height);
      loaded.draw(ctx, width, height);

      for (const fmt of formats) {
        for (const quality of fmt.qualities) {
          const dataUrl = canvas.toDataURL(fmt.mime, quality);
          if (
            dataUrl.startsWith(`data:${fmt.mime};base64,`) &&
            dataUrl.length <= maxDataUrlChars
          ) {
            return {
              dataUrl,
              sizeKb: Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024)),
            };
          }
        }
      }
    }

    throw new Error(
      'Unable to compress this photo small enough for storage. Please choose a smaller image.',
    );
  } finally {
    loaded.cleanup();
  }
}
