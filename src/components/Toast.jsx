import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-50 bg-[#0e2c1a] border border-[#00e676] text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
      <CheckCircle2 className="w-6 h-6 text-[#00e676]" />
      <span className="font-body font-semibold text-sm">{message}</span>
    </div>
  );
}
