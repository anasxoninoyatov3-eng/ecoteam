import React from 'react';
import { X, Play } from 'lucide-react';

export default function TourModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel p-6 sm:p-8 max-w-3xl w-full border border-white/20 relative shadow-2xl" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 glass-pill px-3 py-1 text-xs font-body text-[#00e676]">
            <Play className="w-3.5 h-3.5 fill-current" /> 4K Видео Презентация
          </div>
          <h3 className="font-heading text-2xl font-extrabold text-white">
            Интерактивный Тур По Эко-Проектам Узбекистана
          </h3>
          
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/60 border border-white/15 flex flex-col items-center justify-center group">
            <img 
              src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop" 
              alt="Eco Tour Preview" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="relative z-10 w-20 h-20 rounded-full bg-[#00e676] text-black flex items-center justify-center shadow-2xl shadow-[#00e676]/50 cursor-pointer hover:scale-110 transition-transform">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <span className="relative z-10 text-xs font-body font-semibold text-white/90 mt-4 tracking-wider uppercase bg-black/50 px-4 py-1.5 rounded-full backdrop-blur-md">
              Смотреть фильм «Зеленый Узбекистан 2030» (4:12 min)
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2 text-center text-xs font-body">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[#00e676] font-bold mb-1">01. Yashil Makon</div>
              <div className="text-white/70">Озеленение городов</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[#00e676] font-bold mb-1">02. Приаралье</div>
              <div className="text-white/70">Саксауловый лес</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[#00e676] font-bold mb-1">03. ФЭС Навои</div>
              <div className="text-white/70">Солнечная энергия</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
