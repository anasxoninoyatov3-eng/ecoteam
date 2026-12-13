import React, { useEffect, useState } from 'react';
import { Download, LogOut, Loader2, Plus, Check, Clock, CheckCircle2, XCircle, LogIn } from 'lucide-react';
import * as api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getChallenge } from '../data/challenges';
import { BADGES, getLevel } from '../data/rewards';
import { downloadCertificate } from '../lib/certificate';
import { Avatar, PageShell, Spinner } from '../components/ui';
import SubmissionPhoto from '../components/SubmissionPhoto';

const KINDS = ['school', 'university', 'company', 'mahalla', 'other'];

function NameForm({ user, onSaved }) {
  const { t } = useLanguage();
  const [name, setName] = useState(user.name);
  const [state, setState] = useState('idle');

  const save = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setState('busy');
    try {
      await api.updateProfile({ name });
      await onSaved();
      setState('saved');
    } catch (err) {
      console.error(err);
      setState('idle');
    }
  };

  return (
    <form onSubmit={save} className="space-y-1.5">
      <label htmlFor="pr-name" className="block font-body text-xs font-semibold text-ink/80">{t('pr_name')}</label>
      <div className="flex gap-2">
        <input id="pr-name" required maxLength={60} value={name} onChange={(e) => { setName(e.target.value); setState('idle'); }} className="field" />
        <button type="submit" disabled={state === 'busy' || name.trim() === user.name} className="btn-secondary px-3 py-2 text-xs shrink-0 disabled:opacity-50">
          {state === 'busy' ? <Loader2 className="w-4 h-4 animate-spin" /> : state === 'saved' ? <Check className="w-4 h-4 text-leaf" /> : null}
          <span>{state === 'saved' ? t('pr_saved') : t('pr_save')}</span>
        </button>
      </div>
    </form>
  );
}

function TeamPicker({ user, onSaved }) {
  const { t } = useLanguage();
  const [teams, setTeams] = useState(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', kind: 'school', city: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.listTeams().then(setTeams).catch((err) => { console.error(err); setTeams([]); });
  }, []);

  const join = async (teamId) => {
    setBusy(true);
    try {
      await api.updateProfile({ team_id: teamId });
      await onSaved();
    } finally {
      setBusy(false);
    }
  };

  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const team = await api.createTeam(form);
      await api.updateProfile({ team_id: team.id });
      setTeams((prev) => [...(prev || []), team].sort((a, b) => a.name.localeCompare(b.name)));
      setCreating(false);
      setForm({ name: '', kind: 'school', city: '' });
      await onSaved();
    } catch (err) {
      console.error(err);
      setError(err.message === 'team-exists' ? t('pr_team_exists') : t('error_generic'));
    } finally {
      setBusy(false);
    }
  };

  if (!teams) return <Spinner />;

  return (
    <div className="space-y-2">
      <label htmlFor="pr-team" className="block font-body text-xs font-semibold text-ink/80">{t('pr_team')}</label>
      <select id="pr-team" disabled={busy} value={user.team_id || ''} onChange={(e) => join(e.target.value || null)} className="field">
        <option value="">{t('pr_no_team')}</option>
        {teams.map((tm) => (
          <option key={tm.id} value={tm.id}>{tm.name}{tm.city ? ` (${tm.city})` : ''}</option>
        ))}
      </select>
      <button type="button" onClick={() => setCreating(!creating)} className="inline-flex items-center gap-1.5 text-xs font-bold text-leaf hover:underline">
        <Plus className="w-3.5 h-3.5" />
        {t('pr_new_team')}
      </button>

      {creating && (
        <form onSubmit={create} className="p-4 rounded-2xl bg-paper border border-[#ddd2bd] space-y-3 mt-2">
          <input required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('pr_team_name')} className="field" />
          <div className="grid grid-cols-2 gap-2">
            <select aria-label={t('pr_team_kind')} value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} className="field">
              {KINDS.map((k) => <option key={k} value={k}>{t(`kind_${k}`)}</option>)}
            </select>
            <input maxLength={60} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder={t('pr_team_city')} className="field" />
          </div>
          {error && <p className="text-xs text-clay">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full justify-center py-2.5 text-xs">
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{t('pr_team_create')}</span>
          </button>
        </form>
      )}
    </div>
  );
}

const STATUS = {
  pending: { Icon: Clock, cls: 'text-amber-800 bg-sun-light', key: 'pr_status_pending' },
  approved: { Icon: CheckCircle2, cls: 'text-leaf bg-leaf-light', key: 'pr_status_approved' },
  rejected: { Icon: XCircle, cls: 'text-clay bg-clay-light', key: 'pr_status_rejected' },
};

export default function ProfilePage({ submissions, onShowToast }) {
  const { user, loading, refresh, logout, openAuthModal } = useAuth();
  const { t, pick, lang } = useLanguage();
  const [certBusy, setCertBusy] = useState(null);

  if (loading) return <PageShell><Spinner label={t('loading')} /></PageShell>;
  if (!user) {
    return (
      <PageShell>
        <div className="card max-w-md mx-auto p-8 text-center space-y-4 border border-[#ddd2bd]">
          <p className="font-body text-ink/80">{t('pr_login_needed')}</p>
          <button onClick={openAuthModal} className="btn-primary py-3 px-6 text-sm mx-auto">
            <LogIn className="w-4 h-4" /><span>{t('nav_login')}</span>
          </button>
        </div>
      </PageShell>
    );
  }

  const approved = submissions.filter((s) => s.status === 'approved');
  const points = approved.reduce((sum, s) => sum + (s.points || 0), 0);
  const { level, next, progress } = getLevel(points);
  const dateFmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang === 'uz' ? 'uz-UZ' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

  const certificate = async (s) => {
    setCertBusy(s.id);
    try {
      await downloadCertificate({
        name: user.name,
        challenge: pick(getChallenge(s.challenge_id)?.title) || s.challenge_id,
        points: s.points,
        date: dateFmt.format(new Date(s.reviewed_at || s.created_at)),
        id: s.id,
        t,
      });
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
    } finally {
      setCertBusy(null);
    }
  };

  return (
    <PageShell>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(320px,1fr)_2fr] gap-6 items-start">
        {/* Левая колонка: профиль */}
        <div className="space-y-6">
          <div className="card p-6 border border-[#ddd2bd] space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={user.name} url={user.avatar_url} size={64} />
              <div className="min-w-0">
                <h1 className="font-heading text-xl font-semibold text-ink truncate">{user.name}</h1>
                {user.email && <p className="font-body text-xs text-ink/65 truncate">{user.email}</p>}
              </div>
            </div>
            <NameForm key={user.name} user={user} onSaved={refresh} />
            <TeamPicker user={user} onSaved={refresh} />
            <button onClick={logout} className="btn-secondary w-full justify-center py-2.5 text-xs text-clay border-clay/40 hover:border-clay hover:bg-clay-light">
              <LogOut className="w-4 h-4" /><span>{t('pr_logout')}</span>
            </button>
          </div>
        </div>

        {/* Правая часть: прогресс, бейджи, история */}
        <div className="space-y-6 min-w-0">
          <div className="card p-6 border border-leaf/40 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-ink/65">{t('pr_points')}</p>
              <p className="font-display text-5xl font-semibold text-leaf leading-none mt-1">{points}</p>
            </div>
            <div className="sm:col-span-2 space-y-2">
              <p className="font-body text-xs uppercase tracking-wider text-ink/65">{t('pr_level')}</p>
              <p className="font-heading text-2xl font-semibold text-ink">{pick(level.name)}</p>
              <div className="h-2.5 rounded-full bg-sand overflow-hidden">
                <div className="h-full bg-leaf rounded-full transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
              <p className="font-body text-xs text-ink/65">
                {next ? t('pr_next', { level: pick(next.name), points: next.min - points }) : t('pr_max')}
              </p>
            </div>
          </div>

          <div className="card p-6 border border-[#ddd2bd]">
            <h2 className="font-heading text-lg font-semibold text-ink mb-4">{t('pr_badges')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BADGES.map((b) => {
                const earned = b.check(approved, user);
                return (
                  <div key={b.id} className={`p-3 rounded-2xl border text-center ${earned ? 'bg-leaf-light border-leaf/40' : 'bg-paper border-[#ddd2bd] opacity-50 grayscale'}`}>
                    <div className="text-3xl">{b.emoji}</div>
                    <div className="font-body text-xs font-bold text-ink mt-1">{pick(b.name)}</div>
                    <div className="font-body text-[10px] text-ink/65 leading-tight mt-0.5">{pick(b.hint)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card p-6 border border-[#ddd2bd]">
            <h2 className="font-heading text-lg font-semibold text-ink mb-4">{t('pr_history')}</h2>
            {submissions.length === 0 ? (
              <p className="font-body text-sm text-ink/65">
                {t('pr_empty')} <a href="#/challenges" className="text-leaf font-bold hover:underline">{t('hero_cta')} →</a>
              </p>
            ) : (
              <ul className="space-y-3">
                {submissions.map((s) => {
                  const ch = getChallenge(s.challenge_id);
                  const st = STATUS[s.status];
                  return (
                    <li key={s.id} className="flex items-center gap-4 p-3 rounded-2xl bg-paper border border-[#ddd2bd]">
                      <SubmissionPhoto path={s.photo_path} className="w-16 h-16 rounded-xl shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-bold text-ink truncate">{pick(ch?.title) || s.challenge_id}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${st.cls}`}>
                            <st.Icon className="w-3 h-3" /> {t(st.key)}
                          </span>
                          {s.status === 'approved' && <span className="text-xs font-bold text-leaf">+{s.points}</span>}
                          <span className="text-[11px] text-ink/65">{dateFmt.format(new Date(s.created_at))}</span>
                        </div>
                      </div>
                      {s.status === 'approved' && (
                        <button onClick={() => certificate(s)} disabled={certBusy === s.id} className="btn-secondary px-3 py-2 text-xs shrink-0">
                          {certBusy === s.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                          <span className="hidden sm:inline">{t('pr_cert')}</span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
