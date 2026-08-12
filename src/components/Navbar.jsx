import React, { useState, useEffect } from 'react';
import { Leaf, ArrowRight, Sparkles, Globe2, UserCheck, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenContact, onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { user } = useAuth();
  const { lang, changeLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = [
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'uz', label: "O'zbekcha", flag: '🇺🇿' },
    { code: 'en', label: 'English', flag: '🇬🇧' }
  ];

  const currentLangObj = languages.find(l => l.code === lang) || languages[0];

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 max-w-7xl mx-auto transition-all duration-300">
      <nav className={`w-full py-3.5 px-6 rounded-full flex items-center justify-between transition-all duration-300 ${
        scrolled 
          ? 'floating-navbar' 
          : 'bg-[#091f13]/70 backdrop-blur-xl border border-white/20 shadow-xl'
      }`}>
        
        {/* Brand Logo with Glow Pill */}
        <a href="#home" className="flex items-center gap-3 group text-decoration-none">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00ff87] via-[#00e676] to-[#00a843] flex items-center justify-center shadow-lg shadow-[#00e676]/40 group-hover:scale-110 transition-transform duration-300">
            <Leaf className="w-5 h-5 text-[#031408]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-extrabold tracking-tight text-white flex items-center gap-1">
              Eco<span className="text-[#00e676]">Tec</span>
            </span>
            <span className="text-[9px] font-body font-bold text-[#00e676] tracking-widest uppercase -mt-1 flex items-center gap-1">
              <span>Uzbekistan</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e676] animate-ping" />
            </span>
          </div>
        </a>

        {/* Center Pill Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/10">
          <a href="#home" className="px-5 py-2 rounded-full font-body text-xs font-bold text-white hover:bg-white/10 hover:text-[#00e676] transition-all">
            {t('nav_home')}
          </a>
          <a href="#uzbekistan" className="px-5 py-2 rounded-full font-body text-xs font-bold text-white/90 hover:bg-[#00e676]/20 hover:text-[#00e676] transition-all flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#00e676]" />
            <span>{t('nav_uzb_eco')}</span>
          </a>
          <a href="#solutions" className="px-5 py-2 rounded-full font-body text-xs font-bold text-white/90 hover:bg-white/10 hover:text-[#00e676] transition-all">
            {t('nav_solutions')}
          </a>
          <a href="#calculator" className="px-5 py-2 rounded-full font-body text-xs font-bold text-white/90 hover:bg-white/10 hover:text-[#00e676] transition-all">
            {t('nav_calculator')}
          </a>
          <a href="#faq" className="px-5 py-2 rounded-full font-body text-xs font-bold text-white/90 hover:bg-white/10 hover:text-[#00e676] transition-all">
            {t('nav_faq')}
          </a>
        </div>

        {/* Right Action Buttons & Language Switcher & Google Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Interactive Language Selector Pill */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 glass-pill px-3 py-1.5 text-xs font-body font-semibold text-white/90 border border-white/20 hover:border-[#00e676] transition-all"
            >
              <span>{currentLangObj.flag}</span>
              <span className="uppercase font-bold">{currentLangObj.code}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[#00e676] transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 glass-panel p-1.5 border border-[#00e676]/40 shadow-2xl z-50 animate-modalFadeIn">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      changeLanguage(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-body font-bold transition-all ${
                      lang === l.code
                        ? 'bg-[#00e676]/20 text-[#00e676] border border-[#00e676]/40'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Google Auth Button or Profile Badge */}
          {user ? (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2.5 glass-pill px-3.5 py-1.5 border border-[#00e676]/50 hover:bg-[#00e676]/20 transition-all group"
            >
              <img
                src={user.picture}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover border border-[#00e676]"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop';
                }}
              />
              <span className="font-body text-xs font-bold text-white group-hover:text-[#00e676]">
                {user.givenName || user.name.split(' ')[0]}
              </span>
              <UserCheck className="w-3.5 h-3.5 text-[#00e676]" />
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-secondary py-2 px-3 sm:px-4 text-xs font-bold gap-2 border-white/30 hover:border-[#00e676]"
            >
              {/* Google G Icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span className="hidden sm:inline">{t('nav_login')}</span>
            </button>
          )}

          <button 
            onClick={onOpenContact}
            className="btn-primary py-2.5 px-5 text-xs sm:text-sm hidden sm:inline-flex"
          >
            <span>{t('nav_contact')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </nav>
    </header>
  );
}
