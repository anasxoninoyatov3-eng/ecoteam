# EcoTeam: запуск и подключение базы данных

Сайт эко-челленджей: участники выполняют эко-задания, загружают фото, модератор проверяет,
участник получает баллы, бейджи и PDF-сертификаты, а команды (школы, классы) соревнуются в рейтинге.

## Запуск на компьютере

```powershell
npm install
npm run dev
```

Без настроек сайт работает в **демо-режиме**: данные хранятся только в вашем браузере, вход
по имени без пароля, и вошедший сразу становится модератором. Так можно всё проверить, но для
настоящих пользователей нужен Supabase (бесплатный тариф).

## Подключение Supabase (≈15 минут)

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

**Без Supabase** кнопка Google уже работает по `VITE_GOOGLE_CLIENT_ID` из `.env`, но данные остаются
только в браузере. В Google Cloud Console → **Credentials** → ваш OAuth Client в
**Authorized JavaScript origins** должны быть `http://localhost:5173`, `https://www.ecoteam.uz`
и `https://ecoteam.uz`.

**С Supabase** (для настоящих пользователей):

1. В Google Cloud Console → **APIs & Services → Credentials** откройте ваш OAuth Client (или создайте: тип *Web application*).
2. В **Authorized redirect URIs** добавьте адрес из Supabase:
   **Authentication → Sign In / Providers → Google** (вида `https://xxxx.supabase.co/auth/v1/callback`).
3. Там же в Supabase включите Google и вставьте **Client ID** и **Client Secret**.
4. **Authentication → URL Configuration**:
   - Site URL: `https://www.ecoteam.uz`
   - Redirect URLs: `https://www.ecoteam.uz`, `https://ecoteam.uz`, `http://localhost:5173`

Из `.env` удалите `VITE_GOOGLE_CLIENT_SECRET`, `VITE_GOOGLE_API_KEY` и `VITE_GOOGLE_REDIRECT_URI`: сайт их не использует.
Client Secret храните только в Supabase.

### 4. Сделать себя модератором
Войдите на сайт один раз через Google, затем выполните в SQL Editor:

```sql
update public.profiles set is_admin = true
where id = (select id from auth.users where email = 'ВАШ_EMAIL');
```

Обновите страницу: в меню появится «Модерация».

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
- `src/lib/api.js`: работа с Supabase и демо-режим.
- `src/lib/certificate.js`: PDF-сертификат.
- Сообщения с формы «Связаться / Стать партнёром» приходят в таблицу `messages` (Supabase → Table Editor).
