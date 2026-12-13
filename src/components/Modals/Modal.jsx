import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ onClose, children, maxWidth = 'max-w-md' }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" className={`card ${maxWidth} w-full p-6 sm:p-8 relative shadow-xl animate-modalFadeIn max-h-[92vh] overflow-y-auto`}>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-sand flex items-center justify-center text-ink/70 hover:text-ink hover:bg-[#ddd2bd] transition-all z-20"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
