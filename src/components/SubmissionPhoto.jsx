import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import * as api from '../lib/api';

// Фото из хранилища: в Supabase нужна временная ссылка, поэтому загружаем адрес асинхронно.
export default function SubmissionPhoto({ path, className = '' }) {
  const [src, setSrc] = useState(path?.startsWith('data:') ? path : null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!path || path.startsWith('data:')) return;
    let active = true;
    api.photoUrl(path)
      .then((url) => active && setSrc(url))
      .catch(() => active && setFailed(true));
    return () => { active = false; };
  }, [path]);

  if (failed) {
    return (
      <div className={`bg-paper flex items-center justify-center text-ink/65 ${className}`}>
        <ImageOff className="w-6 h-6" />
      </div>
    );
  }
  if (!src) return <div className={`bg-paper animate-pulse ${className}`} />;
  return (
    <a href={src} target="_blank" rel="noreferrer">
      <img src={src} alt="" loading="lazy" className={`object-cover bg-sand ${className}`} />
    </a>
  );
}
