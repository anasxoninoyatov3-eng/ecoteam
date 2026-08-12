import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, onSuccess }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess('Rahmat! Ваша заявка принята. Наш эко-эксперт свяжется с вами в ближайшее время.');
    onClose();
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel p-8 max-w-lg w-full border border-[#00e676]/50 relative shadow-2xl" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 glass-pill px-3 py-1 text-xs font-body text-[#00e676]">
            <Send className="w-3.5 h-3.5" /> Обратная связь
          </div>
          <h3 className="font-heading text-2xl font-extrabold text-white">Связаться с EcoTec UZ</h3>
          <p className="font-body text-xs text-white/75">
            Заполните форму для участия в проекте Yashil Makon или интеграции эко-технологий.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-body text-xs font-semibold text-white/80 mb-1.5">Ваше Имя</label>
            <input 
              type="text" 
              required
              placeholder="Фарход Каримов"
              value={formState.name}
              onChange={e => setFormState({...formState, name: e.target.value})}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-body text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00e676]"
            />
          </div>

          <div>
            <label className="block font-body text-xs font-semibold text-white/80 mb-1.5">Электронная почта</label>
            <input 
              type="email" 
              required
              placeholder="farhod@company.uz"
              value={formState.email}
              onChange={e => setFormState({...formState, email: e.target.value})}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-body text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00e676]"
            />
          </div>

          <div>
            <label className="block font-body text-xs font-semibold text-white/80 mb-1.5">Сообщение или Инициатива</label>
            <textarea 
              rows="3"
              placeholder="Расскажите о вашей задаче или эко-инициативе..."
              value={formState.message}
              onChange={e => setFormState({...formState, message: e.target.value})}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-body text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00e676] resize-none"
            />
          </div>

          <button type="submit" className="btn-primary w-full justify-center py-3 text-sm mt-2">
            <span>Отправить заявку</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
