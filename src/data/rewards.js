import { getChallenge } from './challenges';

// Уровни по сумме баллов
export const LEVELS = [
  { min: 0,    name: { ru: 'Эко-новичок',  uz: 'Eko-yangi',     en: 'Eco Newbie' } },
  { min: 50,   name: { ru: 'Эко-активист', uz: 'Eko-faol',      en: 'Eco Activist' } },
  { min: 150,  name: { ru: 'Эко-защитник', uz: 'Eko-himoyachi', en: 'Eco Guardian' } },
  { min: 400,  name: { ru: 'Эко-герой',    uz: 'Eko-qahramon',  en: 'Eco Hero' } },
  { min: 1000, name: { ru: 'Эко-легенда',  uz: 'Eko-afsona',    en: 'Eco Legend' } },
];

export function getLevel(points) {
  let idx = 0;
  LEVELS.forEach((l, i) => { if (points >= l.min) idx = i; });
  const next = LEVELS[idx + 1] || null;
  const progress = next ? (points - LEVELS[idx].min) / (next.min - LEVELS[idx].min) : 1;
  return { index: idx, level: LEVELS[idx], next, progress };
}

// Бейджи. check получает список одобренных отправок и профиль.
export const BADGES = [
  {
    id: 'first-step', emoji: '🌱',
    name: { ru: 'Первый шаг', uz: 'Birinchi qadam', en: 'First Step' },
    hint: { ru: 'Выполни первый челлендж', uz: 'Birinchi chellenjni bajaring', en: 'Complete your first challenge' },
    check: (s) => s.length >= 1,
  },
  {
    id: 'five', emoji: '🖐️',
    name: { ru: 'Пятёрка', uz: 'Beshlik', en: 'High Five' },
    hint: { ru: 'Выполни 5 челленджей', uz: '5 ta chellenjni bajaring', en: 'Complete 5 challenges' },
    check: (s) => s.length >= 5,
  },
  {
    id: 'tree-planter', emoji: '🌳',
    name: { ru: 'Садовник', uz: "Bog'bon", en: 'Tree Planter' },
    hint: { ru: 'Посади 3 дерева', uz: '3 ta daraxt eking', en: 'Plant 3 trees' },
    check: (s) => s.filter((x) => x.challenge_id === 'plant-tree').length >= 3,
  },
  {
    id: 'cleaner', emoji: '🧹',
    name: { ru: 'Чистильщик', uz: 'Tozalovchi', en: 'Cleaner' },
    hint: { ru: '3 уборки территории', uz: '3 marta hududni tozalash', en: '3 clean-ups' },
    check: (s) => s.filter((x) => getChallenge(x.challenge_id)?.category === 'cleanup').length >= 3,
  },
  {
    id: 'all-rounder', emoji: '🌈',
    name: { ru: 'Универсал', uz: 'Universal', en: 'All-Rounder' },
    hint: { ru: 'Челленджи из 4 разных категорий', uz: '4 xil toifadagi chellenjlar', en: 'Challenges in 4 different categories' },
    check: (s) => new Set(s.map((x) => getChallenge(x.challenge_id)?.category).filter(Boolean)).size >= 4,
  },
  {
    id: 'teacher', emoji: '🎓',
    name: { ru: 'Наставник', uz: 'Ustoz', en: 'Mentor' },
    hint: { ru: 'Проведи эко-урок', uz: "Eko-dars o'tkazing", en: 'Run an eco lesson' },
    check: (s) => s.some((x) => x.challenge_id === 'eco-lesson'),
  },
  {
    id: 'team-player', emoji: '🤝',
    name: { ru: 'Командный игрок', uz: "Jamoa o'yinchisi", en: 'Team Player' },
    hint: { ru: 'Вступи в команду', uz: "Jamoaga qo'shiling", en: 'Join a team' },
    check: (s, profile) => Boolean(profile?.team_id),
  },
  {
    id: 'hundred', emoji: '💯',
    name: { ru: '100 баллов', uz: '100 ball', en: '100 Points' },
    hint: { ru: 'Набери 100 баллов', uz: "100 ball to'plang", en: 'Earn 100 points' },
    check: (s) => s.reduce((sum, x) => sum + (x.points || 0), 0) >= 100,
  },
];
