import React, { useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Leaf, Info, Loader2 } from 'lucide-react';
import Modal from './Modal';
import * as api from '../../lib/api';
import { useLanguage } from '../../context/LanguageContext';

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>
);

export default function AuthModal({ onClose, onShowToast }) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);

  const google = async () => {
    setBusy(true);
    try {
      await api.signInWithGoogle(); // уходит на страницу Google и возвращается обратно
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
      setBusy(false);
    }
  };

  const googleLocal = async ({ credential }) => {
    try {
      await api.signInGoogleLocal(credential);
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
    }
  };

  // Вход по имени нужен только для проверки: на опубликованном сайте с Google он скрыт
  const showNameForm = import.meta.env.DEV || !api.googleClientId;

  const demo = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await api.signInDemo(name.trim());
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast('❌ ' + t('error_generic'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal onClose={onClose}>
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-leaf flex items-center justify-center mx-auto">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-heading text-2xl font-semibold text-ink">{t('auth_title')}</h3>
          <p className="font-body text-sm text-ink/75">{t('auth_desc')}</p>
        </div>

        {api.isDemo && api.googleClientId && (
          <div className="flex justify-center min-h-[44px]">
            <GoogleOAuthProvider clientId={api.googleClientId}>
              <GoogleLogin
                key={lang}
                onSuccess={googleLocal}
                onError={() => onShowToast('❌ ' + t('error_generic'))}
                text="signin_with"
                shape="pill"
                size="large"
                locale={lang}
                width="280"
              />
            </GoogleOAuthProvider>
          </div>
        )}

        {api.isDemo ? showNameForm && (
          <form onSubmit={demo} className="space-y-4">
            <div>
              <label htmlFor="demo-name" className="block font-body text-xs font-semibold text-ink/80 mb-1.5">{t('auth_demo_label')}</label>
              <input
                id="demo-name"
                autoFocus
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('auth_demo_ph')}
                className="field"
              />
            </div>
            <button type="submit" disabled={busy} className="btn-primary w-full justify-center py-3 text-sm">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{t('auth_demo_btn')}</span>
            </button>
            <p className="flex gap-2 text-[11px] text-amber-800 bg-sun-light border border-sun/50 rounded-xl p-3">
              <Info className="w-4 h-4 shrink-0" />
              <span>{t('auth_demo_note')}</span>
            </p>
          </form>
        ) : (
          <button onClick={google} disabled={busy} className="w-full flex items-center justify-center gap-3 bg-white text-[#1f1f1f] border border-[#dadce0] font-body font-semibold text-sm rounded-full py-3.5 hover:bg-[#f7f7f7] transition-colors disabled:opacity-60">
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <GoogleIcon />}
            <span>{t('auth_google')}</span>
          </button>
        )}
      </div>
    </Modal>
  );
}
