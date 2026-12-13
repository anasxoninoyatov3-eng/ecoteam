import React from 'react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[1100] max-w-md w-[calc(100%-2rem)] sm:w-auto bg-ink text-white px-5 py-3.5 rounded-2xl shadow-xl animate-modalFadeIn">
      <span className="font-body font-medium text-sm">{message}</span>
    </div>
  );
}
