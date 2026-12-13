import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useRoute } from './hooks/useRoute';
import * as api from './lib/api';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ChallengesGrid from './components/ChallengesGrid';
import Leaderboard from './components/Leaderboard';
import Rewards from './components/Rewards';
import WhyItMatters from './components/WhyItMatters';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Toast from './components/Toast';
import CookieBanner from './components/CookieBanner';
import { SectionHeader } from './components/ui';

import AuthModal from './components/Modals/AuthModal';
import SubmitModal from './components/Modals/SubmitModal';
import ContactModal from './components/Modals/ContactModal';

import ChallengesPage from './pages/ChallengesPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

function Landing({ submissions, onDo, onSponsor, reloadKey }) {
  const { t } = useLanguage();
  return (
    <>
      <HowItWorks />

      <section id="challenges" className="max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <p className="font-body text-sm font-semibold text-clay">{t('ch_badge')}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">{t('ch_title')}</h2>
          </div>
          <a href="#/challenges" className="btn-secondary py-2.5 px-5 text-sm">
            <span>{t('ch_all')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <ChallengesGrid submissions={submissions} onDo={onDo} limit={6} />
      </section>

      <WhyItMatters />

      <section id="leaderboard" className="max-w-3xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
        <SectionHeader badge={t('lb_badge')} title={t('lb_title')} align="left" />
        <Leaderboard limit={5} reloadKey={reloadKey} />
        <a href="#/leaderboard" className="inline-flex items-center gap-1.5 mt-5 font-body text-sm font-semibold text-leaf hover:underline">
          {t('lb_full')} <ArrowRight className="w-4 h-4" />
        </a>
      </section>

      <div className="border-t border-[#ddd2bd]">
        <Rewards onSponsor={onSponsor} />
      </div>

      <div className="border-t border-[#ddd2bd]">
        <Faq />
      </div>
    </>
  );
}

function MainAppContent() {
  const route = useRoute();
  const { t } = useLanguage();
  const { user, isAuthModalOpen, openAuthModal, closeAuthModal } = useAuth();

  const [toastMessage, setToastMessage] = useState('');
  const [contactTopic, setContactTopic] = useState(null); // null | 'general' | 'sponsor'
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [mySubs, setSubmissions] = useState([]);
  const [reloadKey, setReloadKey] = useState(0);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 5000);
  }, []);

  const loadSubmissions = useCallback(() => {
    if (!user) return;
    api.mySubmissions().then(setSubmissions).catch((err) => console.error(err));
  }, [user]);

  useEffect(() => { loadSubmissions(); }, [loadSubmissions]);

  // Отправки показываем только вошедшему пользователю
  const submissions = user ? mySubs : [];

  // Что-то изменилось (отправка, модерация): обновить свои отправки, рейтинг и статистику
  const dataChanged = useCallback(() => {
    loadSubmissions();
    setReloadKey((k) => k + 1);
  }, [loadSubmissions]);

  // Смена страницы: наверх. Переход по якорю (#faq) с другой страницы: к нужному разделу.
  useEffect(() => {
    const hash = window.location.hash;
    if (route === 'home' && hash.length > 1 && !hash.startsWith('#/')) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [route]);

  const startChallenge = (challenge) => {
    if (!user) {
      showToast('🔐 ' + t('auth_required'));
      openAuthModal();
      return;
    }
    setActiveChallenge(challenge);
  };

  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      <CookieBanner />
      <Toast message={toastMessage} />

      {api.isDemo && (
        <div className="bg-sun-light border-b border-sun/40 text-amber-900 text-xs font-body font-medium px-4 py-2 flex items-center justify-center gap-2 text-center">
          <Info className="w-4 h-4 shrink-0" />
          <span>{t('demo_banner')}</span>
        </div>
      )}

      <Navbar route={route} />
      {route === 'home' && <Hero reloadKey={reloadKey} />}

      {route === 'home' && (
        <Landing submissions={submissions} onDo={startChallenge} onSponsor={() => setContactTopic('sponsor')} reloadKey={reloadKey} />
      )}
      {route === 'challenges' && <ChallengesPage submissions={submissions} onDo={startChallenge} />}
      {route === 'leaderboard' && <LeaderboardPage reloadKey={reloadKey} />}
      {route === 'profile' && <ProfilePage submissions={submissions} onShowToast={showToast} />}
      {route === 'admin' && <AdminPage onChanged={dataChanged} onShowToast={showToast} />}

      <Footer onOpenContact={() => setContactTopic('general')} onOpenSponsor={() => setContactTopic('sponsor')} />

      {isAuthModalOpen && !user && <AuthModal onClose={closeAuthModal} onShowToast={showToast} />}
      {activeChallenge && user && (
        <SubmitModal
          challenge={activeChallenge}
          onClose={() => setActiveChallenge(null)}
          onDone={() => { setActiveChallenge(null); dataChanged(); }}
          onShowToast={showToast}
        />
      )}
      {contactTopic && <ContactModal topic={contactTopic} onClose={() => setContactTopic(null)} onShowToast={showToast} />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainAppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
