// Уменьшает фото перед загрузкой: телефоны дают 5–10 МБ, нам хватает ~200–400 КБ.
export async function compressImage(file, maxSide = 1280, quality = 0.8) {
  if (!file || !file.type.startsWith('image/')) throw new Error('not-image');

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('bad-image'));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);

    return await new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('bad-image'))), 'image/jpeg', quality)
    );
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}
