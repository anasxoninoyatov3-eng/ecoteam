import React, { useState } from 'react';
import { Send, Handshake, Loader2 } from 'lucide-react';
import Modal from './Modal';
import * as api from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactModal({ topic = 'general', onClose, onShowToast }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [busy, setBusy] = useState(false);
  const isSponsor = topic === 'sponsor';

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.sendMessage({ ...form, topic });
      onShowToast('✅ ' + t('ct_ok'));
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
      setBusy(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <Modal onClose={onClose} maxWidth="max-w-lg">
      <div className="mb-6 space-y-2 pr-10">
        <div className="chip">
          {isSponsor ? <Handshake className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
          EcoTeam
        </div>
        <h3 className="font-heading text-2xl font-semibold text-ink">{isSponsor ? t('ct_title_sponsor') : t('ct_title_general')}</h3>
        <p className="font-body text-sm text-ink/75">{isSponsor ? t('ct_desc_sponsor') : t('ct_desc_general')}</p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="ct-name" className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('ct_name')}</label>
          <input id="ct-name" required maxLength={100} value={form.name} onChange={set('name')} className="field" />
        </div>
        <div>
          <label htmlFor="ct-contact" className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('ct_contact')}</label>
          <input id="ct-contact" required minLength={3} maxLength={150} value={form.contact} onChange={set('contact')} className="field" />
        </div>
        <div>
          <label htmlFor="ct-message" className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('ct_message')}</label>
          <textarea id="ct-message" rows={4} maxLength={2000} value={form.message} onChange={set('message')} className="field resize-none" />
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full justify-center py-3 text-sm mt-2">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{t('ct_send')}</span>
        </button>
      </form>
    </Modal>
  );
}
