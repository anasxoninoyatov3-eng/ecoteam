import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function SolutionModal({ solution, onClose, onOpenContact }) {
  if (!solution) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel p-8 max-w-xl w-full border border-[#00e676]/40 relative shadow-2xl" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-[#00e676]/20 border border-[#00e676]/40">
            {solution.icon}
          </div>
          <div>
            <span className="font-body text-xs font-bold text-[#00e676] uppercase tracking-wider">{solution.category}</span>
            <h3 className="font-heading text-2xl font-bold text-white">{solution.title}</h3>
          </div>
        </div>

        <p className="font-body text-sm text-white/85 leading-relaxed mb-6">
          {solution.details}
        </p>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6">
          <div className="font-body text-xs text-white/60 mb-1">Главный Показатель Эффективности</div>
          <div className="font-body text-base font-bold text-[#00e676] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            {solution.impact}
          </div>
        </div>

        <button 
          onClick={() => {
            onClose();
            onOpenContact();
          }}
          className="btn-primary w-full justify-center"
        >
          <span>Запросить спецификацию</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
