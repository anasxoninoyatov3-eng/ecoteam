import React from 'react';
import { Leaf, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onOpenContact, onOpenSponsor }) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const link = 'hover:text-white transition-colors';

  return (
    <footer className="bg-ink text-white/75">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-leaf flex items-center justify-center">
              <Leaf className="w-[18px] h-[18px] text-white" />
            </span>
            <span className="font-display text-lg font-semibold text-white">EcoTeam<span className="text-sun">.uz</span></span>
          </div>
          <p className="font-body text-sm leading-relaxed max-w-xs">{t('footer_desc')}</p>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold text-white mb-3">{t('footer_nav')}</h4>
          <ul className="font-body space-y-2 text-sm">
            <li><a href="#/challenges" className={link}>{t('nav_challenges')}</a></li>
            <li><a href="#/leaderboard" className={link}>{t('nav_leaderboard')}</a></li>
            <li><a href="#how" className={link}>{t('nav_how')}</a></li>
            <li><a href="#faq" className={link}>{t('nav_faq')}</a></li>
            <li><button onClick={onOpenContact} className={link}>{t('footer_contact')}</button></li>
            <li><button onClick={onOpenSponsor} className={link}>{t('nav_partner')}</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold text-white mb-3">{t('footer_join')}</h4>
          <p className="font-body text-sm mb-4">{t('footer_join_d')}</p>
          <a href="#/challenges" className="btn-primary !bg-sun !border-sun !text-ink hover:!bg-[#d0952a] py-2.5 px-5 text-sm">
            <span>{t('hero_cta')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-6 border-t border-white/10 font-body text-xs text-white/50">
        © {year} EcoTeam Uzbekistan · ecoteam.uz. {t('footer_rights')}
      </div>
    </footer>
  );
}
