import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Loader2, ShieldCheck } from 'lucide-react';
import * as api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getChallenge } from '../data/challenges';
import { PageShell, Spinner, ChallengeIcon } from '../components/ui';
import SubmissionPhoto from '../components/SubmissionPhoto';

function ReviewCard({ item, onReviewed, onShowToast }) {
  const { t, pick, lang } = useLanguage();
  const ch = getChallenge(item.challenge_id);
  const [points, setPoints] = useState(ch?.points ?? 10);
  const [busy, setBusy] = useState(null);

  const review = async (approve) => {
    setBusy(approve ? 'approve' : 'reject');
    try {
      await api.reviewSubmission(item.id, approve, Math.max(0, Math.min(1000, Number(points) || 0)));
      onReviewed(item.id);
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
      setBusy(null);
    }
  };

  return (
    <article className="card border border-[#ddd2bd] overflow-hidden flex flex-col">
      <SubmissionPhoto path={item.photo_path} className="w-full h-64" />
      <div className="p-5 space-y-3 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-leaf">
          <ChallengeIcon name={ch?.icon} className="w-4 h-4" />
          <span className="font-heading font-bold text-ink">{pick(ch?.title) || item.challenge_id}</span>
        </div>
        <p className="font-body text-xs text-ink/65">
          <span className="font-bold text-ink/80">{item.author}</span> · {new Date(item.created_at).toLocaleString(lang === 'en' ? 'en-GB' : 'ru-RU')}
        </p>
        {ch && <p className="font-body text-xs text-ink/65"><span className="font-bold">{t('ch_proof')}:</span> {pick(ch.proof)}</p>}
        {item.comment && <p className="font-body text-sm text-ink/85 bg-paper rounded-xl p-3">«{item.comment}»</p>}

        <div className="flex items-center gap-2 pt-2 mt-auto">
          <label className="flex items-center gap-1.5 text-xs text-ink/70">
            {t('ad_points')}
            <input type="number" min={0} max={1000} value={points} onChange={(e) => setPoints(e.target.value)} className="field w-20 py-2 px-2 text-center" />
          </label>
          <button onClick={() => review(false)} disabled={!!busy} className="btn-secondary px-3 py-2 text-xs ml-auto text-clay border-clay/40 hover:border-clay hover:bg-clay-light">
            {busy === 'reject' ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
            <span>{t('ad_reject')}</span>
          </button>
          <button onClick={() => review(true)} disabled={!!busy} className="btn-primary px-3 py-2 text-xs">
            {busy === 'approve' ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{t('ad_approve')}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function AdminPage({ onChanged, onShowToast }) {
  const { user, loading } = useAuth();
  const { t } = useLanguage();
  const [items, setItems] = useState(null);

  const load = useCallback(() => {
    api.pendingSubmissions().then(setItems).catch((err) => { console.error(err); setItems([]); });
  }, []);

  useEffect(() => {
    if (user?.is_admin) load();
  }, [user?.is_admin, load]);

  if (loading) return <PageShell><Spinner label={t('loading')} /></PageShell>;
  if (!user?.is_admin) {
    return <PageShell><p className="text-center text-ink/70 py-20">{t('ad_denied')}</p></PageShell>;
  }

  const reviewed = (id) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
    onChanged();
  };

  return (
    <PageShell>
      <div className="mb-8 space-y-2">
        <h1 className="font-display text-3xl font-semibold text-ink flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-leaf" /> {t('ad_title')}
          {items?.length > 0 && <span className="text-base font-body bg-leaf text-white rounded-full px-3 py-0.5">{items.length}</span>}
        </h1>
        <p className="font-body text-sm text-ink/70">{t('ad_desc')}</p>
      </div>
      {!items && <Spinner label={t('loading')} />}
      {items?.length === 0 && <p className="card p-10 text-center text-ink/80 border border-[#ddd2bd]">{t('ad_empty')}</p>}
      {items?.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {items.map((item) => (
            <ReviewCard key={item.id} item={item} onReviewed={reviewed} onShowToast={onShowToast} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
