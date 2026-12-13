import React from 'react';
import { Waves, Wind, TreePine, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './ui';

const ITEMS = [
  { Icon: Waves, color: '#2b6a8c', key: 'why_1' },
  { Icon: Wind, color: '#a8731a', key: 'why_2' },
  { Icon: TreePine, color: '#1f6f43', key: 'why_3' },
  { Icon: Trash2, color: '#c4553b', key: 'why_4' },
];

export default function WhyItMatters() {
  const { t } = useLanguage();
  return (
    <section id="why" className="bg-sand pattern-light scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <SectionHeader badge={t('why_badge')} title={t('why_title')} align="left" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ITEMS.map(({ Icon, color, key }) => (
            <article key={key} className="card p-6 flex gap-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ color, background: `${color}1a` }}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-heading text-lg font-semibold text-ink">{t(`${key}_t`)}</h3>
                <p className="font-body text-[15px] text-ink/75 leading-relaxed">{t(`${key}_d`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
