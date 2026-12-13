import { useEffect, useState } from 'react';

// Простой роутинг на хэше: #/challenges, #/leaderboard, #/profile, #/admin.
// Обычные якоря (#faq, #how) остаются на главной странице.
const PAGES = ['challenges', 'leaderboard', 'profile', 'admin'];

function parse() {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return 'home';
  const page = hash.slice(2).split(/[/?]/)[0];
  return PAGES.includes(page) ? page : 'home';
}

export function useRoute() {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
