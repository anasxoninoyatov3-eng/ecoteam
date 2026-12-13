import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from './ui';

const KEYS = [1, 2, 3, 4, 5];

export default function Faq() {
  const { t } = useLanguage();
  const [active, setActive] = useState(null);

  return (
    <section id="faq" className="max-w-3xl mx-auto px-5 sm:px-6 py-16 sm:py-20 scroll-mt-20">
      <SectionHeader badge={t('faq_badge')} title={t('faq_title')} align="left" />
      <div className="divide-y divide-[#ddd2bd] border-y border-[#ddd2bd]">
        {KEYS.map((n) => (
          <div key={n}>
            <button
              onClick={() => setActive(active === n ? null : n)}
              aria-expanded={active === n}
              className="w-full py-5 text-left flex items-center justify-between gap-4 group"
            >
              <span className="font-heading font-semibold text-[17px] text-ink group-hover:text-leaf transition-colors">
                {t(`faq_q${n}`)}
              </span>
              <Plus className={`w-5 h-5 shrink-0 text-leaf transition-transform ${active === n ? 'rotate-45' : ''}`} />
            </button>
            {active === n && (
              <p className="pb-5 -mt-1 font-body text-[15px] text-ink/75 leading-relaxed">{t(`faq_a${n}`)}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
