import React, { useState, useEffect } from 'react';
import { Cookie, Check, X, Shield, Settings2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CookieBanner({ onShowToast }) {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const [preferences, setPreferences] = useState({
    necessary: true, // Always true
    analytics: true,
    functional: true
  });

  useEffect(() => {
    // Check if user has already accepted cookies
    try {
      const savedConsent = localStorage.getItem('ecoteam_cookie_consent');
      const cookieConsent = document.cookie.match(/(?:^|; )ecoteam_cookie_consent=([^;]*)/);
      if (!savedConsent && !cookieConsent) {
        // Show banner after 1.5 seconds delay for smooth entry
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      console.error('Cookie banner check error:', e);
    }
  }, []);

  const saveConsent = (consentData, msgKey = 'cookie_saved_toast') => {
    try {
      const dataStr = JSON.stringify(consentData);
      localStorage.setItem('ecoteam_cookie_consent', dataStr);
      // Save cookie with 1 year expiration
      document.cookie = `ecoteam_cookie_consent=${encodeURIComponent(dataStr)}; path=/; max-age=31536000; SameSite=Lax`;
      
      setIsVisible(false);
      if (onShowToast) {
        onShowToast(`🍪 ${t(msgKey)}`);
      }
    } catch (e) {
      console.error('Failed to save cookie consent:', e);
    }
  };

  const handleAcceptAll = () => {
    const fullConsent = { necessary: true, analytics: true, functional: true, timestamp: new Date().toISOString() };
    saveConsent(fullConsent);
  };

  const handleAcceptEssential = () => {
    const essentialConsent = { necessary: true, analytics: false, functional: false, timestamp: new Date().toISOString() };
    saveConsent(essentialConsent);
  };

  const handleSavePreferences = () => {
    saveConsent({ ...preferences, timestamp: new Date().toISOString() });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-[9990] animate-bounceIn">
      <div className="glass-panel p-6 border border-[#00e676]/40 shadow-2xl relative overflow-hidden backdrop-blur-2xl bg-[#061c10]/95">
        
        {/* Top glossy specular arc */}
        <div className="capsule-specular" />

        {/* Close Button */}
        <button
          onClick={handleAcceptEssential}
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all z-20"
          title="Закрыть"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative z-10 space-y-4">
          
          {/* Header Badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00e676]/20 border border-[#00e676] flex items-center justify-center text-[#00e676] shrink-0 shadow-[0_0_15px_rgba(0,230,118,0.4)]">
              <Cookie className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-heading text-base font-extrabold text-white flex items-center gap-2">
                <span>{t('cookie_title')}</span>
              </h4>
              <span className="text-[10px] font-body text-[#00e676] font-bold uppercase tracking-wider">
                EcoTec Privacy & Cookies
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-xs text-white/85 leading-relaxed">
            {t('cookie_desc')}
          </p>

          {/* Detailed Preferences Accordion */}
          {showDetails && (
            <div className="p-3.5 rounded-2xl bg-black/50 border border-white/15 space-y-2.5 text-xs animate-modalFadeIn">
              
              {/* Necessary */}
              <div className="flex items-center justify-between py-1 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-[#00e676]" />
                  <span className="font-bold text-white">{t('cookie_necessary')}</span>
                </div>
                <span className="text-[10px] font-bold text-[#00e676] bg-[#00e676]/20 px-2 py-0.5 rounded-full border border-[#00e676]/40">
                  Всегда активны
                </span>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between py-1 border-b border-white/10">
                <span className="font-medium text-white/90">{t('cookie_analytics')}</span>
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                  className="w-4 h-4 accent-[#00e676] rounded cursor-pointer"
                />
              </div>

              {/* Functional */}
              <div className="flex items-center justify-between py-1">
                <span className="font-medium text-white/90">{t('cookie_functional')}</span>
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                  className="w-4 h-4 accent-[#00e676] rounded cursor-pointer"
                />
              </div>

              <button
                onClick={handleSavePreferences}
                className="w-full btn-primary py-2 text-xs justify-center font-bold mt-1"
              >
                Сохранить предпочтения
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={handleAcceptAll}
              className="btn-primary py-2 px-4 text-xs font-bold flex-1 justify-center shadow-lg"
            >
              <Check className="w-4 h-4" />
              <span>{t('cookie_accept_all')}</span>
            </button>

            <button
              onClick={handleAcceptEssential}
              className="btn-secondary py-2 px-3 text-xs font-semibold text-white/80 hover:text-white border-white/20"
            >
              <span>{t('cookie_essential')}</span>
            </button>

            <button
              onClick={() => setShowDetails(!showDetails)}
              className="p-2 rounded-full glass-pill border-white/20 hover:border-[#00e676] text-white/80 hover:text-[#00e676] transition-all"
              title={t('cookie_settings')}
            >
              <Settings2 className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
