// Список челленджей. id не менять после запуска: по нему хранятся отправки в базе.
// repeatable: можно ли выполнять повторно (каждый раз с новым фото).

export const CATEGORIES = {
  cleanup:   { color: '#1f6f43', label: { ru: 'Чистота',     uz: 'Tozalik',     en: 'Cleanup' } },
  nature:    { color: '#4a7c2a', label: { ru: 'Природа',     uz: 'Tabiat',      en: 'Nature' } },
  recycling: { color: '#2b6a8c', label: { ru: 'Переработка', uz: 'Qayta ishlash', en: 'Recycling' } },
  lifestyle: { color: '#a8731a', label: { ru: 'Привычки',    uz: 'Odatlar',     en: 'Habits' } },
  water:     { color: '#1f7f9a', label: { ru: 'Вода',        uz: 'Suv',         en: 'Water' } },
  energy:    { color: '#b5651d', label: { ru: 'Энергия',     uz: 'Energiya',    en: 'Energy' } },
  education: { color: '#c4553b', label: { ru: 'Просвещение', uz: "Ma'rifat",    en: 'Education' } },
};

export const CHALLENGES = [
  {
    id: 'cleanup-yard',
    icon: 'Trash2',
    category: 'cleanup',
    points: 30,
    difficulty: 2,
    repeatable: true,
    title: {
      ru: 'Убери мусор во дворе или парке',
      uz: "Hovli yoki bog'dagi chiqindilarni yig'ing",
      en: 'Clean up your yard or a park',
    },
    desc: {
      ru: 'Выбери загрязнённое место рядом с домом, школой или в парке и убери его. Можно с друзьями.',
      uz: "Uyingiz, maktabingiz yaqinidagi yoki bog'dagi ifloslangan joyni tanlang va tozalang. Do'stlar bilan ham bo'ladi.",
      en: 'Pick a littered spot near your home, school or in a park and clean it up. Friends are welcome.',
    },
    proof: {
      ru: 'Фото «до» и «после» (можно коллажем) и мешки с мусором.',
      uz: '"Oldin" va "keyin" rasmlari (kollaj bo\'lishi mumkin) va chiqindi qoplari.',
      en: 'A "before" and "after" photo (a collage is fine) with the trash bags.',
    },
  },
  {
    id: 'plant-tree',
    icon: 'TreePine',
    category: 'nature',
    points: 50,
    difficulty: 2,
    repeatable: true,
    title: {
      ru: 'Посади дерево',
      uz: "Daraxt eking",
      en: 'Plant a tree',
    },
    desc: {
      ru: 'Посади саженец во дворе, у школы или на акции «Yashil Makon» и обещай поливать его первое лето.',
      uz: "Hovlida, maktab yonida yoki «Yashil Makon» aksiyasida ko'chat eking va birinchi yozda sug'orishni va'da qiling.",
      en: 'Plant a sapling in your yard, at school or at a "Yashil Makon" event, and water it through its first summer.',
    },
    proof: {
      ru: 'Фото тебя рядом с посаженным деревом.',
      uz: 'Ekilgan daraxt yonida tushgan rasmingiz.',
      en: 'A photo of you next to the planted tree.',
    },
  },
  {
    id: 'no-plastic-bags',
    icon: 'ShoppingBag',
    category: 'lifestyle',
    points: 20,
    difficulty: 1,
    repeatable: false,
    title: {
      ru: 'Неделя без пластиковых пакетов',
      uz: "Plastik paketlarsiz bir hafta",
      en: 'A week without plastic bags',
    },
    desc: {
      ru: 'Семь дней ходи в магазин только с многоразовой сумкой или шопером. Ни одного нового пакета.',
      uz: "Yetti kun do'konga faqat ko'p martalik sumka bilan boring. Bitta ham yangi paket olmang.",
      en: 'For seven days, shop only with a reusable bag. Not a single new plastic bag.',
    },
    proof: {
      ru: 'Фото покупок в многоразовой сумке.',
      uz: "Ko'p martalik sumkadagi xaridlar rasmi.",
      en: 'A photo of your shopping in a reusable bag.',
    },
  },
  {
    id: 'batteries',
    icon: 'BatteryCharging',
    category: 'recycling',
    points: 25,
    difficulty: 1,
    repeatable: true,
    title: {
      ru: 'Собери использованные батарейки',
      uz: "Ishlatilgan batareyalarni yig'ing",
      en: 'Collect used batteries',
    },
    desc: {
      ru: 'Одна батарейка в мусоре загрязняет до 20 м² земли. Собери хотя бы 10 штук дома и у соседей и сдай на переработку.',
      uz: "Axlatdagi bitta batareya 20 m² gacha yerni ifloslaydi. Uyda va qo'shnilardan kamida 10 ta yig'ing va qayta ishlashga topshiring.",
      en: 'One battery in the trash can pollute up to 20 m² of soil. Collect at least 10 at home and from neighbours and hand them in for recycling.',
    },
    proof: {
      ru: 'Фото собранных батареек (видно количество).',
      uz: "Yig'ilgan batareyalar rasmi (soni ko'rinsin).",
      en: 'A photo of the collected batteries (count visible).',
    },
  },
  {
    id: 'waste-paper',
    icon: 'Newspaper',
    category: 'recycling',
    points: 25,
    difficulty: 1,
    repeatable: true,
    title: {
      ru: 'Сдай 5+ кг макулатуры',
      uz: "5+ kg makulatura topshiring",
      en: 'Recycle 5+ kg of paper',
    },
    desc: {
      ru: 'Старые тетради, газеты, коробки. 60 кг макулатуры спасают одно дерево.',
      uz: "Eski daftarlar, gazetalar, qutilar. 60 kg makulatura bitta daraxtni saqlab qoladi.",
      en: 'Old notebooks, newspapers, boxes. 60 kg of paper saves one tree.',
    },
    proof: {
      ru: 'Фото связанной макулатуры или чек приёма.',
      uz: "Bog'langan makulatura rasmi yoki qabul cheki.",
      en: 'A photo of the bundled paper or the collection receipt.',
    },
  },
  {
    id: 'sort-waste',
    icon: 'Recycle',
    category: 'recycling',
    points: 20,
    difficulty: 1,
    repeatable: false,
    title: {
      ru: 'Начни сортировать мусор дома',
      uz: "Uyda chiqindilarni saralashni boshlang",
      en: 'Start sorting waste at home',
    },
    desc: {
      ru: 'Поставь дома отдельные ёмкости для пластика, бумаги и остального мусора и подпиши их.',
      uz: "Uyda plastik, qog'oz va boshqa chiqindilar uchun alohida idishlar qo'ying va ularga yozib qo'ying.",
      en: 'Set up separate bins at home for plastic, paper and everything else, and label them.',
    },
    proof: {
      ru: 'Фото подписанных ёмкостей для сортировки.',
      uz: "Yozuvli saralash idishlari rasmi.",
      en: 'A photo of your labelled sorting bins.',
    },
  },
  {
    id: 'reusable-bottle',
    icon: 'GlassWater',
    category: 'lifestyle',
    points: 15,
    difficulty: 1,
    repeatable: false,
    title: {
      ru: 'Многоразовая бутылка вместо пластика',
      uz: "Plastik o'rniga ko'p martalik shisha",
      en: 'A reusable bottle instead of plastic',
    },
    desc: {
      ru: 'Неделю пей воду только из своей многоразовой бутылки, без покупки пластиковых.',
      uz: "Bir hafta suvni faqat o'zingizning ko'p martalik shishangizdan iching, plastik sotib olmang.",
      en: 'For a week, drink only from your own reusable bottle and buy no plastic bottles.',
    },
    proof: {
      ru: 'Фото с твоей бутылкой в школе, на учёбе или на работе.',
      uz: "Maktabda, o'qishda yoki ishda shishangiz bilan rasm.",
      en: 'A photo with your bottle at school, university or work.',
    },
  },
  {
    id: 'save-water',
    icon: 'Droplets',
    category: 'water',
    points: 15,
    difficulty: 1,
    repeatable: false,
    title: {
      ru: 'Спаси воду дома',
      uz: "Uyda suvni tejang",
      en: 'Save water at home',
    },
    desc: {
      ru: 'Почини капающий кран, поставь аэратор или собирай воду после мытья овощей для полива растений.',
      uz: "Tomayotgan jo'mrakni tuzating, aerator o'rnating yoki sabzavot yuvgan suvni o'simliklarni sug'orish uchun yig'ing.",
      en: 'Fix a dripping tap, fit an aerator, or reuse water from washing vegetables to water plants.',
    },
    proof: {
      ru: 'Фото того, что ты сделал(а).',
      uz: 'Qilgan ishingiz rasmi.',
      en: 'A photo of what you did.',
    },
  },
  {
    id: 'bird-feeder',
    icon: 'Bird',
    category: 'nature',
    points: 20,
    difficulty: 2,
    repeatable: false,
    title: {
      ru: 'Кормушка или поилка для птиц из вторсырья',
      uz: "Ikkilamchi xomashyodan qushlar uchun oxur",
      en: 'A bird feeder or water bowl from waste',
    },
    desc: {
      ru: 'Сделай кормушку или поилку из пластиковой бутылки, коробки или банки и повесь её на дерево.',
      uz: "Plastik shisha, quti yoki bankadan oxur yoki suv idishi yasang va uni daraxtga osing.",
      en: 'Make a feeder or water bowl from a plastic bottle, box or jar and hang it on a tree.',
    },
    proof: {
      ru: 'Фото кормушки на дереве.',
      uz: 'Daraxtdagi oxur rasmi.',
      en: 'A photo of the feeder on the tree.',
    },
  },
  {
    id: 'save-energy',
    icon: 'Lightbulb',
    category: 'energy',
    points: 15,
    difficulty: 1,
    repeatable: false,
    title: {
      ru: 'Замени лампы на LED',
      uz: "Lampalarni LED ga almashtiring",
      en: 'Switch to LED bulbs',
    },
    desc: {
      ru: 'Замени дома хотя бы 3 обычные лампы на светодиодные: они тратят до 80% меньше электричества.',
      uz: "Uyda kamida 3 ta oddiy lampani LED ga almashtiring: ular 80% gacha kam elektr sarflaydi.",
      en: 'Replace at least 3 ordinary bulbs at home with LEDs: they use up to 80% less electricity.',
    },
    proof: {
      ru: 'Фото новых LED-ламп (или упаковок).',
      uz: 'Yangi LED lampalar (yoki qutilari) rasmi.',
      en: 'A photo of the new LED bulbs (or their boxes).',
    },
  },
  {
    id: 'eco-lesson',
    icon: 'Presentation',
    category: 'education',
    points: 40,
    difficulty: 3,
    repeatable: true,
    title: {
      ru: 'Проведи эко-урок',
      uz: "Eko-dars o'tkazing",
      en: 'Run an eco lesson',
    },
    desc: {
      ru: 'Расскажи классу, друзьям или семье об Аральском море, мусоре или экономии воды. 10–15 минут хватит.',
      uz: "Sinfingizga, do'stlaringizga yoki oilangizga Orol dengizi, chiqindilar yoki suvni tejash haqida gapirib bering. 10–15 daqiqa yetarli.",
      en: 'Tell your class, friends or family about the Aral Sea, waste or saving water. 10–15 minutes is enough.',
    },
    proof: {
      ru: 'Фото с урока (слушатели и ты).',
      uz: 'Darsdan rasm (tinglovchilar va siz).',
      en: 'A photo from the lesson (you and your audience).',
    },
  },
  {
    id: 'cleanup-team',
    icon: 'Users',
    category: 'cleanup',
    points: 80,
    difficulty: 3,
    repeatable: true,
    title: {
      ru: 'Организуй субботник',
      uz: "Hashar uyushtiring",
      en: 'Organise a community clean-up',
    },
    desc: {
      ru: 'Собери 5+ человек и уберите вместе улицу, берег арыка или школьный двор.',
      uz: "5+ kishini yig'ing va birgalikda ko'cha, ariq bo'yi yoki maktab hovlisini tozalang.",
      en: 'Gather 5+ people and clean a street, a canal bank or a schoolyard together.',
    },
    proof: {
      ru: 'Общее фото участников с собранным мусором.',
      uz: "Ishtirokchilarning yig'ilgan chiqindilar bilan umumiy rasmi.",
      en: 'A group photo of the participants with the collected trash.',
    },
  },
];

export const getChallenge = (id) => CHALLENGES.find((c) => c.id === id);

// Сводка по отправкам пользователя для одного челленджа
export function challengeState(challenge, submissions = []) {
  const mine = submissions.filter((s) => s.challenge_id === challenge.id);
  const approved = mine.filter((s) => s.status === 'approved').length;
  const pending = mine.filter((s) => s.status === 'pending').length;
  const canSubmit = pending === 0 && (challenge.repeatable || approved === 0);
  return { approved, pending, canSubmit };
}
