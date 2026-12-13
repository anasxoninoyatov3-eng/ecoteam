import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const STEPS = [
  ['how_1_t', 'how_1_d'],
  ['how_2_t', 'how_2_d'],
  ['how_3_t', 'how_3_d'],
  ['how_4_t', 'how_4_d'],
];

export default function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="how" className="pattern text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <p className="font-body text-sm font-semibold text-sun">{t('how_badge')}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 mb-12 max-w-2xl leading-tight">{t('how_title')}</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map(([title, desc], i) => (
            <li key={title} className="space-y-3 border-t border-white/25 pt-5">
              <span className="font-display text-sm font-semibold text-sun">0{i + 1}</span>
              <h3 className="font-heading text-lg font-semibold">{t(title)}</h3>
              <p className="font-body text-[15px] text-white/80 leading-relaxed">{t(desc)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
