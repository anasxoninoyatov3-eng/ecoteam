import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Loader2, Send, ShieldCheck } from 'lucide-react';
import Modal from './Modal';
import * as api from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';
import { ChallengeIcon } from '../ui';

export default function SubmitModal({ challenge, onClose, onDone, onShowToast }) {
  const { t, pick } = useLanguage();
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const choose = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError(t('sub_err_image'));
      return;
    }
    setError('');
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      await api.submitChallenge({ challengeId: challenge.id, file, comment });
      onShowToast('✅ ' + t('sub_ok'));
      onDone();
    } catch (err) {
      console.error(err);
      if (err.message === 'storage-full') setError(t('sub_err_storage'));
      else if (err.message === 'not-image' || err.message === 'bad-image') setError(t('sub_err_image'));
      else setError(t('sub_err'));
      setBusy(false);
    }
  };

  return (
    <Modal onClose={busy ? () => {} : onClose} maxWidth="max-w-lg">
      <form onSubmit={submit} className="space-y-5">
        <div className="flex items-center gap-3 pr-10">
          <div className="w-11 h-11 rounded-2xl bg-leaf-light border border-leaf/50 text-leaf flex items-center justify-center shrink-0">
            <ChallengeIcon name={challenge.icon} className="w-5 h-5" />
          </div>
          <div>
            <p className="font-body text-xs text-leaf font-bold uppercase tracking-wider">{t('sub_title')}</p>
            <h3 className="font-heading text-lg font-semibold text-ink leading-snug">{pick(challenge.title)}</h3>
          </div>
        </div>

        <div>
          <p className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('sub_photo')}</p>
          <p className="font-body text-xs text-ink/65 mb-2">{pick(challenge.proof)}</p>
          <input ref={inputRef} type="file" accept="image/*" onChange={choose} className="hidden" />
          {preview ? (
            <div className="space-y-2">
              <img src={preview} alt="" className="w-full max-h-72 object-contain rounded-2xl bg-sand border border-[#ddd2bd]" />
              <button type="button" onClick={() => inputRef.current?.click()} className="text-xs font-bold text-leaf hover:underline">
                {t('sub_change')}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="w-full h-40 rounded-2xl border-2 border-dashed border-leaf/50 bg-leaf-light hover:bg-leaf-light flex flex-col items-center justify-center gap-2 text-ink/80 transition-colors"
            >
              <ImagePlus className="w-8 h-8 text-leaf" />
              <span className="font-body text-sm">{t('sub_photo_hint')}</span>
            </button>
          )}
        </div>

        <div>
          <label htmlFor="sub-comment" className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('sub_comment')}</label>
          <textarea
            id="sub-comment"
            rows={2}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t('sub_comment_ph')}
            className="field resize-none"
          />
        </div>

        <p className="flex gap-2 text-[11px] text-ink/70 bg-leaf-light border border-leaf/30 rounded-xl p-3">
          <ShieldCheck className="w-4 h-4 shrink-0 text-leaf" />
          <span>{t('sub_rules')}</span>
        </p>

        {error && <p className="text-sm text-clay">{error}</p>}

        <button type="submit" disabled={!file || busy} className="btn-primary w-full justify-center py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{busy ? t('sub_sending') : t('sub_send')}</span>
        </button>
      </form>
    </Modal>
  );
}
