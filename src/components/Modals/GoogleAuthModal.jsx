import React from 'react';
import { X, CheckCircle2, ShieldCheck, LogOut, AlertCircle } from 'lucide-react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';

export default function GoogleAuthModal({ isOpen, onClose, onShowToast }) {
  const { user, loginWithGoogleToken, logout } = useAuth();

  if (!isOpen) return null;

  const rawClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const isRealClientId = rawClientId && !rawClientId.includes('your_google_client_id_here');

  return (
    <div className="modal-overlay">
      <div className="glass-panel max-w-md w-full p-8 border border-[#00e676]/40 relative shadow-2xl animate-modalFadeIn">
        
        {/* Top specular shine */}
        <div className="capsule-specular" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          /* User Profile View */
          <div className="relative z-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/40">
              <ShieldCheck className="w-4 h-4 text-[#00e676]" />
              <span>Авторизован через Google</span>
            </div>

            <div className="relative inline-block">
              <img
                src={user.picture}
                alt={user.name}
                className="w-24 h-24 rounded-full mx-auto border-2 border-[#00e676] shadow-lg shadow-[#00e676]/30 object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop';
                }}
              />
              <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#00e676] flex items-center justify-center text-black shadow-md">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h3 className="font-heading text-2xl font-extrabold text-white">{user.name}</h3>
              <p className="font-body text-sm text-white/75 mt-0.5">{user.email}</p>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-left space-y-2 text-xs">
              <div className="flex justify-between text-white/70">
                <span>Способ входа:</span>
                <span className="text-[#00e676] font-bold">{user.authMethod}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Статус аккаунта:</span>
                <span className="text-[#69f0ae] font-bold">Подтвержден UZ 🇺🇿</span>
              </div>
            </div>

            <button
              onClick={() => {
                logout(onShowToast);
                onClose();
              }}
              className="w-full btn-secondary justify-center py-3 text-red-400 border-red-500/30 hover:border-red-500 hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="w-4 h-4" />
              <span>Выйти из аккаунта</span>
            </button>
          </div>
        ) : (
          /* Real Google OAuth 2.0 Sign In Modal */
          <div className="relative z-10 space-y-6">
            
            {/* Heading */}
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto shadow-lg shadow-[#00e676]/20">
                {/* Official Google 'G' Logo SVG */}
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-white">
                Регистрация через <span className="green-accent-text">Google</span>
              </h3>
              <p className="font-body text-xs text-white/75">
                Быстрый и безопасный вход с вашим Google аккаунтом для доступа к эко-инициативам Узбекистана.
              </p>
            </div>

            {/* Real Google OAuth 2.0 Button */}
            {isRealClientId ? (
              <div className="flex justify-center py-4">
                <GoogleOAuthProvider clientId={rawClientId}>
                  <GoogleLogin
                    onSuccess={(response) => {
                      loginWithGoogleToken(response, onShowToast);
                      onClose();
                    }}
                    onError={() => {
                      onShowToast('❌ Ошибка подключения Google OAuth. Проверьте Client ID в .env.');
                    }}
                    useOneTap
                    shape="pill"
                    theme="filled_black"
                    text="signup_with"
                    locale="ru"
                    width="280"
                  />
                </GoogleOAuthProvider>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2 text-center">
                <AlertCircle className="w-6 h-6 text-amber-400 mx-auto" />
                <p className="font-semibold">Укажите свой Google Client ID в `.env`:</p>
                <code className="block bg-black/50 p-2 rounded text-[11px] text-[#00e676] font-mono break-all">
                  VITE_GOOGLE_CLIENT_ID=your_id.apps.googleusercontent.com
                </code>
              </div>
            )}

            {/* Security Note */}
            <div className="p-3 rounded-xl bg-[#00e676]/10 border border-[#00e676]/30 flex items-start gap-2.5 text-[11px] text-white/80">
              <ShieldCheck className="w-4 h-4 text-[#00e676] shrink-0 mt-0.5" />
              <span>
                Авторизация выполняется напрямую через серверы Google OAuth 2.0.
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
