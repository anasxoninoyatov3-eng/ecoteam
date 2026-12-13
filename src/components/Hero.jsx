import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getChallenge, CATEGORIES } from '../data/challenges';
import { ChallengeIcon } from './ui';
import * as api from '../lib/api';

// Три настоящих челленджа как «карточки на столе» справа
const SAMPLE = ['plant-tree', 'cleanup-yard', 'batteries'].map(getChallenge);
const TILT = ['-rotate-2 lg:translate-x-3', 'rotate-1', '-rotate-1 lg:translate-x-5'];

// Подчёркивание «от руки» под ключевым словом
function Underline() {
  return (
    <svg className="absolute left-0 -bottom-2 w-full h-3 text-sun" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 8c40-5 90-7 196-3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero({ reloadKey = 0 }) {
  const { t, pick } = useLanguage();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.platformStats()
      .then((s) => setStats({ participants: Number(s.participants), completed: Number(s.completed), teams: Number(s.teams) }))
      .catch((err) => console.error(err));
  }, [reloadKey]);

  // Счётчики показываем, только когда уже есть что показать: «0 участников» отпугивает
  const showStats = stats && stats.completed > 0;

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-7">
          <p className="font-body text-sm font-semibold text-clay">{t('hero_badge')}</p>

          <h1 className="font-display font-semibold text-ink leading-[1.08] text-[clamp(2.3rem,6vw,4.4rem)]">
            {t('hero_title_1')}{' '}
            <span className="relative inline-block text-leaf">
              {t('hero_title_2')}
              <Underline />
            </span>
          </h1>

          <p className="font-body text-lg text-ink/75 max-w-xl leading-relaxed">{t('hero_desc')}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#/challenges" className="btn-primary py-3.5 px-7 text-base">
              <span>{t('hero_cta')}</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#/leaderboard" className="btn-secondary py-3.5 px-6 text-base">{t('hero_cta2')}</a>
          </div>
          <p className="font-body text-sm text-ink/60">{t('hero_note')}</p>

          {showStats && (
            <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-4 border-t border-[#ddd2bd]">
              {[
                ['participants', 'stat_participants'],
                ['completed', 'stat_completed'],
                ['teams', 'stat_teams'],
              ].map(([key, label]) => (
                <div key={key}>
                  <dt className="font-body text-sm text-ink/65">{t(label)}</dt>
                  <dd className="font-display text-3xl font-semibold text-ink">{stats[key].toLocaleString()}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="lg:col-span-5 relative" aria-hidden="true">
          <p className="font-body text-sm text-ink/60 mb-3 lg:pl-8">{t('hero_card_label')}:</p>
          <div className="space-y-4">
            {SAMPLE.map((c, i) => {
              const color = CATEGORIES[c.category].color;
              return (
                <div key={c.id} className={`card p-5 flex items-center gap-4 shadow-[0_2px_0_#ddd2bd] ${TILT[i]}`}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ color, background: `${color}1a` }}>
                    <ChallengeIcon name={c.icon} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-[15px] font-semibold text-ink leading-snug">{pick(c.title)}</p>
                    <p className="font-body text-xs text-ink/60 mt-0.5">{pick(CATEGORIES[c.category].label)}</p>
                  </div>
                  <span className="font-display font-semibold text-leaf shrink-0">+{c.points}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
