import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Короткое честное уведомление: аналитики и рекламных cookie на сайте нет,
// в браузере хранятся только язык и данные входа.
const KEY = 'ecoteam_notice_ok';

function alreadySeen() {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return true;
  }
}

export default function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(() => !alreadySeen());

  if (!visible) return null;

  const close = () => {
    try {
      localStorage.setItem(KEY, '1');
    } catch {
      /* приватный режим: просто скрываем */
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-[900] card shadow-lg p-4 flex items-center gap-4 animate-modalFadeIn">
      <p className="font-body text-sm text-ink/80 leading-snug">{t('notice_text')}</p>
      <button onClick={close} className="btn-secondary py-2 px-4 text-sm shrink-0">{t('notice_ok')}</button>
    </div>
  );
}
