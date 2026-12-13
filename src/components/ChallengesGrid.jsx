import React, { useState } from 'react';
import { ArrowRight, Camera, CheckCircle2, Clock, Repeat } from 'lucide-react';
import { CHALLENGES, CATEGORIES, challengeState } from '../data/challenges';
import { useLanguage } from '../context/LanguageContext';
import { ChallengeIcon } from './ui';

function ChallengeCard({ challenge, submissions, onDo }) {
  const { t, pick } = useLanguage();
  const cat = CATEGORIES[challenge.category];
  const { approved, pending, canSubmit } = challengeState(challenge, submissions);

  return (
    <article className="card p-6 border border-[#ddd2bd] flex flex-col gap-4 hover:border-leaf/60 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
          style={{ color: cat.color, background: `${cat.color}22`, borderColor: `${cat.color}66` }}
        >
          <ChallengeIcon name={challenge.icon} />
        </div>
        <div className="text-right">
          <div className="font-display text-2xl font-semibold text-leaf leading-none">+{challenge.points}</div>
          <div className="font-body text-[10px] uppercase tracking-wider text-ink/65 mt-1">{t('lb_points')}</div>
        </div>
      </div>

      <div className="space-y-2 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-body font-bold">
          <span className="px-2 py-0.5 rounded-full" style={{ color: cat.color, background: `${cat.color}1f` }}>
            {pick(cat.label)}
          </span>
          <span className="text-ink/65" title={t('ch_difficulty')}>
            {'●'.repeat(challenge.difficulty)}<span className="text-ink/65">{'●'.repeat(3 - challenge.difficulty)}</span>
          </span>
          <span className="text-ink/65 inline-flex items-center gap-1">
            {challenge.repeatable && <Repeat className="w-3 h-3" />}
            {challenge.repeatable ? t('ch_repeatable') : t('ch_once')}
          </span>
        </div>
        <h3 className="font-heading text-lg font-semibold text-ink leading-snug">{pick(challenge.title)}</h3>
        <p className="font-body text-sm text-ink/75 leading-relaxed">{pick(challenge.desc)}</p>
        <p className="font-body text-xs text-ink/65 flex gap-1.5 pt-1">
          <Camera className="w-3.5 h-3.5 shrink-0 mt-0.5 text-leaf" />
          <span><span className="font-bold text-ink/75">{t('ch_proof')}:</span> {pick(challenge.proof)}</span>
        </p>
      </div>

      <div className="flex items-center gap-2 pt-1">
        {approved > 0 && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-leaf">
            <CheckCircle2 className="w-4 h-4" /> {t('ch_done')}{approved > 1 ? ` ×${approved}` : ''}
          </span>
        )}
        {pending > 0 && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800">
            <Clock className="w-4 h-4" /> {t('ch_pending')}
          </span>
        )}
        {canSubmit && (
          <button onClick={() => onDo(challenge)} className="btn-primary py-2.5 px-5 text-sm ml-auto">
            <span>{t('ch_do')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </article>
  );
}

export default function ChallengesGrid({ submissions, onDo, limit, showFilters = false }) {
  const { t, pick } = useLanguage();
  const [category, setCategory] = useState('all');

  let list = category === 'all' ? CHALLENGES : CHALLENGES.filter((c) => c.category === category);
  if (limit) list = list.slice(0, limit);

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', ...Object.keys(CATEGORIES)].map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`px-4 py-2 rounded-full text-xs font-body font-bold border transition-all ${
                category === key
                  ? 'bg-leaf text-white border-leaf'
                  : 'bg-paper text-ink/80 border-[#ddd2bd] hover:border-leaf/60'
              }`}
            >
              {key === 'all' ? t('ch_filter_all') : pick(CATEGORIES[key].label)}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map((c) => (
          <ChallengeCard key={c.id} challenge={c} submissions={submissions} onDo={onDo} />
        ))}
      </div>
    </div>
  );
}
