import React, { useState } from 'react';
import { Leaf, ChevronDown, Menu, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Avatar } from './ui';

const LANGUAGES = [
  { code: 'ru', label: 'Русский' },
  { code: 'uz', label: "O'zbekcha" },
  { code: 'en', label: 'English' },
];

export default function Navbar({ route }) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, openAuthModal } = useAuth();
  const { lang, changeLanguage, t } = useLanguage();

  const links = [
    { href: '#/challenges', label: t('nav_challenges'), active: route === 'challenges' },
    { href: '#/leaderboard', label: t('nav_leaderboard'), active: route === 'leaderboard' },
    { href: '#how', label: t('nav_how') },
    { href: '#faq', label: t('nav_faq') },
  ];
  if (user?.is_admin) links.push({ href: '#/admin', label: t('nav_admin'), active: route === 'admin', admin: true });

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-[#ddd2bd]">
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-full bg-leaf flex items-center justify-center">
            <Leaf className="w-[18px] h-[18px] text-white" />
          </span>
          <span className="font-display text-[15px] sm:text-lg font-semibold text-ink">
            EcoTeam<span className="text-clay">.uz</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3.5 py-2 rounded-full font-body text-[15px] font-medium transition-colors inline-flex items-center gap-1.5 ${
                l.active ? 'bg-leaf-light text-leaf-dark' : 'text-ink/80 hover:text-ink hover:bg-sand'
              }`}
            >
              {l.admin && <ShieldCheck className="w-4 h-4" />}
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              aria-label="Language"
              aria-expanded={isLangOpen}
              className="flex items-center gap-1 px-2.5 py-2 rounded-full font-body text-sm font-semibold text-ink/80 hover:bg-sand uppercase"
            >
              {lang}
              <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>
            {isLangOpen && (
              <div className="absolute right-0 top-full mt-1 w-40 card p-1.5 shadow-lg animate-modalFadeIn">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { changeLanguage(l.code); setIsLangOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg font-body text-sm ${
                      lang === l.code ? 'bg-leaf-light text-leaf-dark font-semibold' : 'text-ink/80 hover:bg-sand'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <a
              href="#/profile"
              className={`flex items-center gap-2 rounded-full pl-1 pr-3 py-1 border transition-colors ${
                route === 'profile' ? 'border-leaf bg-leaf-light' : 'border-[#ddd2bd] hover:border-ink/40'
              }`}
            >
              <Avatar name={user.name} url={user.avatar_url} size={30} />
              <span className="hidden sm:inline font-body text-sm font-semibold text-ink max-w-[120px] truncate">
                {user.name.split(' ')[0]}
              </span>
            </a>
          ) : (
            <button onClick={openAuthModal} className="btn-primary py-2 px-3 sm:px-4 text-sm">
              {t('nav_login')}
            </button>
          )}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            className="lg:hidden w-10 h-10 rounded-full hover:bg-sand flex items-center justify-center text-ink"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#ddd2bd] bg-paper px-3 py-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-3 py-3 rounded-lg font-body text-base font-medium ${
                l.active ? 'bg-leaf-light text-leaf-dark' : 'text-ink hover:bg-sand'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
