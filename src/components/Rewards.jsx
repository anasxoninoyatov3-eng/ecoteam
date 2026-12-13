import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LEVELS, BADGES } from '../data/rewards';
import { SectionHeader } from './ui';

export default function Rewards({ onSponsor }) {
  const { t, pick } = useLanguage();

  return (
    <section id="rewards" className="max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20 scroll-mt-20">
      <SectionHeader badge={t('rw_badge')} title={t('rw_title')} align="left" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card p-6 space-y-3">
          <h3 className="font-heading text-lg font-semibold text-ink">{t('rw_levels_t')}</h3>
          <p className="font-body text-[15px] text-ink/75 leading-relaxed">{t('rw_levels_d')}</p>
          <ol className="flex flex-wrap gap-2 pt-1">
            {LEVELS.map((l, i) => (
              <li key={l.min} className="font-body text-xs font-semibold px-3 py-1.5 rounded-full bg-paper border border-[#ddd2bd] text-ink/80">
                {i + 1}. {pick(l.name)} <span className="text-ink/50">· {l.min}+</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card p-6 space-y-3">
          <h3 className="font-heading text-lg font-semibold text-ink">{t('rw_badges_t')}</h3>
          <p className="font-body text-[15px] text-ink/75 leading-relaxed">{t('rw_badges_d')}</p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {BADGES.map((b) => (
              <li key={b.id} title={pick(b.hint)} className="font-body text-xs font-semibold px-3 py-1.5 rounded-full bg-paper border border-[#ddd2bd] text-ink/80">
                {b.emoji} {pick(b.name)}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6 space-y-2">
          <h3 className="font-heading text-lg font-semibold text-ink">{t('rw_cert_t')}</h3>
          <p className="font-body text-[15px] text-ink/75 leading-relaxed">{t('rw_cert_d')}</p>
        </div>

        <div className="card p-6 space-y-2">
          <h3 className="font-heading text-lg font-semibold text-ink">{t('rw_hall_t')}</h3>
          <p className="font-body text-[15px] text-ink/75 leading-relaxed">{t('rw_hall_d')}</p>
        </div>
      </div>

      <div className="mt-6 rounded-[20px] bg-clay-light border border-clay/25 p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-5">
        <div className="flex-1 space-y-2">
          <h3 className="font-heading text-xl font-semibold text-ink">{t('rw_sponsor_t')}</h3>
          <p className="font-body text-[15px] text-ink/80 leading-relaxed max-w-3xl">{t('rw_sponsor_d')}</p>
        </div>
        <button onClick={onSponsor} className="btn-primary !bg-clay !border-clay hover:!bg-[#a8442d] hover:!border-[#a8442d] py-3 px-6 text-sm shrink-0 self-start md:self-center">
          <span>{t('nav_partner')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
