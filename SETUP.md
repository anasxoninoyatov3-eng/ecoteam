# EcoTeam: запуск и подключение базы данных

Сайт эко-челленджей: участники выполняют эко-задания, загружают фото, модератор проверяет,
участник получает баллы, бейджи и PDF-сертификаты, а команды (школы, классы) соревнуются в рейтинге.

## Запуск на компьютере

```powershell
npm install
npm run dev
```

Вход только через Google: в `.env` нужен `VITE_GOOGLE_CLIENT_ID`, а в Google Cloud Console → **Credentials** →
ваш OAuth Client в **Authorized JavaScript origins** должны быть `http://localhost:5173`, `https://www.ecoteam.uz`
и `https://ecoteam.uz`.

Без Supabase данные (отправки, команды, рейтинг) хранятся только в браузере пользователя:
участники не видят друг друга, а модератор видит только отправки, сделанные в его браузере.
Чтобы данные были общими, подключите Supabase (ниже).

Модератор: аккаунт Google `anasxoninoyatov3@gmail.com` (список `ADMIN_EMAILS` в `src/lib/api.js`
и `admin_emails()` в `supabase/schema.sql`).

## Подключение Supabase (необязательно, ≈15 минут)

### 1. Проект
1. Зарегистрируйтесь на https://supabase.com и создайте проект (регион ближе к Узбекистану, например Frankfurt).
2. Откройте **SQL Editor → New query**, вставьте весь файл `supabase/schema.sql` и нажмите **Run**.
   Будут созданы таблицы, правила доступа и хранилище фото `proofs`.

### 2. Ключи для сайта
**Project Settings → API** → скопируйте `Project URL` и ключ `anon public` в файл `.env`:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

Ключ `anon` можно держать в браузере: доступ ограничен правилами из `schema.sql`.
**Никогда** не кладите в `.env` сайта ключ `service_role` и Google Client Secret:
всё, что начинается с `VITE_`, попадает в открытый код страницы.

### 3. Вход через Google

1. В Google Cloud Console → **APIs & Services → Credentials** откройте ваш OAuth Client (или создайте: тип *Web application*).
2. В **Authorized redirect URIs** добавьте адрес из Supabase:
   **Authentication → Sign In / Providers → Google** (вида `https://xxxx.supabase.co/auth/v1/callback`).
3. Там же в Supabase включите Google и вставьте **Client ID** и **Client Secret**.
4. **Authentication → URL Configuration**:
   - Site URL: `https://www.ecoteam.uz`
   - Redirect URLs: `https://www.ecoteam.uz`, `https://ecoteam.uz`, `http://localhost:5173`

Из `.env` удалите `VITE_GOOGLE_CLIENT_SECRET`, `VITE_GOOGLE_API_KEY` и `VITE_GOOGLE_REDIRECT_URI`: сайт их не использует.
Client Secret храните только в Supabase.

### 4. Модераторы
Модератор сайта: `anasxoninoyatov3@gmail.com`. Список email-ов хранится в функции `admin_emails()` в `supabase/schema.sql`:
кто входит через Google с таким email, сразу получает раздел «Модерация». Чтобы добавить ещё одного,
допишите email в список и снова запустите `schema.sql` в SQL Editor.

## Публикация
```powershell
npm run build
```
Папку `dist` можно залить на любой статический хостинг (Vercel, Netlify, Cloudflare Pages)
и привязать домен ecoteam.uz. На хостинге добавьте те же переменные `VITE_SUPABASE_URL` и
`VITE_SUPABASE_ANON_KEY`.

## Где что лежит
- `src/data/challenges.js`: список челленджей (тексты на ru/uz/en, баллы). Новые добавляйте в конец; `id` существующих не меняйте.
- `src/data/rewards.js`: уровни и бейджи.
- `src/translations/app.js`: тексты интерфейса.
- `src/lib/api.js`: работа с Supabase и локальное хранение в браузере.
- `src/lib/certificate.js`: PDF-сертификат.
- Сообщения с формы «Связаться / Стать партнёром» приходят в таблицу `messages` (Supabase → Table Editor).
