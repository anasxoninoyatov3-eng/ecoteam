// Единый слой данных.
// Вход: через Google (VITE_GOOGLE_CLIENT_ID в .env).
// Без Supabase данные лежат в localStorage этого браузера.
// Если в .env заданы VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY, всё хранится в Supabase.
// Модератор — только аккаунт Google с email из ADMIN_EMAILS.

import { createClient } from '@supabase/supabase-js';
import { compressImage, blobToDataUrl } from './image';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;
export const isDemo = !supabase; // локальный режим: без базы, данные в этом браузере

export const ADMIN_EMAILS = ['anasxoninoyatov3@gmail.com'];
const isAdminEmail = (email) => !!email && ADMIN_EMAILS.includes(email.toLowerCase());

// Client ID для кнопки Google без Supabase. С Supabase вход настраивается в его панели.
// Client ID не секрет (он всё равно виден в коде страницы), поэтому есть значение по умолчанию.
const DEFAULT_GOOGLE_CLIENT_ID = '277389050763-mb129s0m11oo5mear2c7tk5rflt5v51v.apps.googleusercontent.com';
const rawGoogleId = import.meta.env.VITE_GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID;
export const googleClientId = rawGoogleId.endsWith('.apps.googleusercontent.com') && !rawGoogleId.startsWith('your_') ? rawGoogleId : '';
export const isConfigured = !isDemo || !!googleClientId;

const BUCKET = 'proofs';

function check({ data, error }) {
  if (error) throw error;
  return data;
}

// ------------------------------------------------------------
// Демо-хранилище
// ------------------------------------------------------------
const DEMO_KEY = 'ecoteam_demo_v1';
const demoListeners = new Set();

function demoLoad() {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* повреждённые данные — начинаем заново */
  }
  return { users: {}, teams: [], submissions: [], messages: [], currentUserId: null };
}

function demoSave(db) {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(db));
  } catch {
    throw new Error('storage-full');
  }
}

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const now = () => new Date().toISOString();

function demoCurrent(db = demoLoad()) {
  const user = db.currentUserId ? db.users[db.currentUserId] : null;
  return user ? { ...user, is_admin: isAdminEmail(user.email) } : null;
}

function demoNotify() {
  const user = demoCurrent();
  demoListeners.forEach((cb) => cb(user));
}

function demoBoards(db) {
  const approved = db.submissions.filter((s) => s.status === 'approved');
  const byUser = {};
  approved.forEach((s) => {
    byUser[s.user_id] ||= { points: 0, completed: 0 };
    byUser[s.user_id].points += s.points;
    byUser[s.user_id].completed += 1;
  });
  const teamName = (id) => db.teams.find((t) => t.id === id)?.name || null;

  const users = Object.entries(byUser)
    .map(([id, v]) => ({ id, name: db.users[id]?.name, avatar_url: db.users[id]?.avatar_url, team_name: teamName(db.users[id]?.team_id), ...v }))
    .sort((a, b) => b.points - a.points || b.completed - a.completed);

  const teams = db.teams
    .map((t) => {
      const members = Object.values(db.users).filter((u) => u.team_id === t.id);
      const points = members.reduce((sum, u) => sum + (byUser[u.id]?.points || 0), 0);
      return { id: t.id, name: t.name, kind: t.kind, city: t.city, members: members.length, points };
    })
    .filter((t) => t.members > 0)
    .sort((a, b) => b.points - a.points || b.members - a.members);

  return { users, teams, participants: Object.keys(byUser).length, completed: approved.length };
}

// ------------------------------------------------------------
// Авторизация и профиль
// ------------------------------------------------------------
async function fetchProfile(userId) {
  return check(await supabase.from('profiles').select('id, name, avatar_url, team_id, is_admin').eq('id', userId).maybeSingle());
}

export async function getUser() {
  if (isDemo) return demoCurrent();
  const { data } = await supabase.auth.getSession();
  const authUser = data.session?.user;
  if (!authUser) return null;
  const profile = await fetchProfile(authUser.id);
  return profile ? { ...profile, email: authUser.email } : null;
}

export function onAuthChange(cb) {
  if (isDemo) {
    demoListeners.add(cb);
    return () => demoListeners.delete(cb);
  }
  const { data } = supabase.auth.onAuthStateChange((event) => {
    if (event === 'INITIAL_SESSION') return;
    // Запросы к Supabase внутри этого колбэка нужно откладывать, иначе возможна блокировка.
    setTimeout(() => getUser().then(cb).catch(() => cb(null)), 0);
  });
  return () => data.subscription.unsubscribe();
}

export async function signInWithGoogle() {
  check(await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + window.location.pathname },
  }));
}

// JWT от Google: берём только имя, почту и фото для профиля в этом браузере.
// Подпись здесь не проверяется — настоящая проверка входа происходит в Supabase.
function decodeJwt(token) {
  const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function signInGoogleLocal(credential) {
  const info = decodeJwt(credential);
  const db = demoLoad();
  const id = `google-${info.sub}`;
  const user = db.users[id] || { id, name: (info.name || info.email).slice(0, 60), team_id: null, created_at: now() };
  user.email = info.email;
  user.avatar_url = info.picture || null;
  db.users[id] = user;
  db.currentUserId = id;
  demoSave(db);
  demoNotify();
  return demoCurrent(db);
}

export async function signOut() {
  if (isDemo) {
    const db = demoLoad();
    db.currentUserId = null;
    demoSave(db);
    demoNotify();
    return;
  }
  await supabase.auth.signOut();
}

export async function updateProfile({ name, team_id }) {
  const patch = {};
  if (name !== undefined) patch.name = name.trim().slice(0, 60);
  if (team_id !== undefined) patch.team_id = team_id || null;

  if (isDemo) {
    const db = demoLoad();
    Object.assign(db.users[db.currentUserId], patch);
    demoSave(db);
    demoNotify();
    return demoCurrent(db);
  }
  const { data } = await supabase.auth.getUser();
  check(await supabase.from('profiles').update(patch).eq('id', data.user.id));
  return getUser();
}

// ------------------------------------------------------------
// Команды
// ------------------------------------------------------------
export async function listTeams() {
  if (isDemo) return [...demoLoad().teams].sort((a, b) => a.name.localeCompare(b.name));
  return check(await supabase.from('teams').select('id, name, kind, city').order('name'));
}

export async function createTeam({ name, kind, city }) {
  const team = { name: name.trim().slice(0, 80), kind, city: city?.trim().slice(0, 60) || null };
  if (isDemo) {
    const db = demoLoad();
    if (db.teams.some((t) => t.name.toLowerCase() === team.name.toLowerCase())) throw new Error('team-exists');
    const created = { id: uid(), ...team, created_by: db.currentUserId, created_at: now() };
    db.teams.push(created);
    demoSave(db);
    return created;
  }
  const { data: auth } = await supabase.auth.getUser();
  const res = await supabase.from('teams').insert({ ...team, created_by: auth.user.id }).select().single();
  if (res.error?.code === '23505') throw new Error('team-exists');
  return check(res);
}

// ------------------------------------------------------------
// Отправки челленджей
// ------------------------------------------------------------
export async function submitChallenge({ challengeId, file, comment }) {
  const blob = await compressImage(file, isDemo ? 800 : 1280, isDemo ? 0.7 : 0.8);
  const text = comment?.trim().slice(0, 500) || null;

  if (isDemo) {
    const db = demoLoad();
    db.submissions.push({
      id: uid(), user_id: db.currentUserId, challenge_id: challengeId,
      photo_path: await blobToDataUrl(blob), comment: text,
      status: 'pending', points: 0, created_at: now(),
    });
    demoSave(db);
    return;
  }

  const { data: auth } = await supabase.auth.getUser();
  const path = `${auth.user.id}/${uid()}.jpg`;
  check(await supabase.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg' }));
  check(await supabase.from('submissions').insert({
    user_id: auth.user.id, challenge_id: challengeId, photo_path: path, comment: text,
  }));
}

export async function mySubmissions() {
  if (isDemo) {
    const db = demoLoad();
    return db.submissions.filter((s) => s.user_id === db.currentUserId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return [];
  return check(await supabase.from('submissions')
    .select('id, challenge_id, photo_path, comment, status, points, created_at, reviewed_at')
    .eq('user_id', auth.user.id)
    .order('created_at', { ascending: false }));
}

// Адрес фото: в демо это сразу data:URL, в Supabase — временная подписанная ссылка.
export async function photoUrl(path) {
  if (isDemo || path.startsWith('data:')) return path;
  const data = check(await supabase.storage.from(BUCKET).createSignedUrl(path, 3600));
  return data.signedUrl;
}

// ------------------------------------------------------------
// Модерация
// ------------------------------------------------------------
export async function pendingSubmissions() {
  if (isDemo) {
    const db = demoLoad();
    return db.submissions
      .filter((s) => s.status === 'pending')
      .map((s) => ({ ...s, author: db.users[s.user_id]?.name || '—' }))
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
  }
  const rows = check(await supabase.from('submissions')
    .select('id, user_id, challenge_id, photo_path, comment, status, created_at, profiles!submissions_user_id_fkey(name)')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
    .limit(100));
  return rows.map((r) => ({ ...r, author: r.profiles?.name || '—' }));
}

export async function reviewSubmission(id, approve, points) {
  const patch = {
    status: approve ? 'approved' : 'rejected',
    points: approve ? points : 0,
    reviewed_at: now(),
  };
  if (isDemo) {
    const db = demoLoad();
    Object.assign(db.submissions.find((s) => s.id === id), patch, { reviewed_by: db.currentUserId });
    demoSave(db);
    return;
  }
  const { data: auth } = await supabase.auth.getUser();
  check(await supabase.from('submissions').update({ ...patch, reviewed_by: auth.user.id }).eq('id', id));
}

// ------------------------------------------------------------
// Рейтинг и статистика
// ------------------------------------------------------------
export async function leaderboardUsers(limit = 50) {
  if (isDemo) return demoBoards(demoLoad()).users.slice(0, limit);
  return check(await supabase.rpc('leaderboard_users', { max_rows: limit }));
}

export async function leaderboardTeams(limit = 50) {
  if (isDemo) return demoBoards(demoLoad()).teams.slice(0, limit);
  return check(await supabase.rpc('leaderboard_teams', { max_rows: limit }));
}

export async function platformStats() {
  if (isDemo) {
    const db = demoLoad();
    const b = demoBoards(db);
    return { participants: b.participants, completed: b.completed, teams: db.teams.length };
  }
  const rows = check(await supabase.rpc('platform_stats'));
  return rows[0] || { participants: 0, completed: 0, teams: 0 };
}

// ------------------------------------------------------------
// Обратная связь / партнёрство
// ------------------------------------------------------------
export async function sendMessage({ name, contact, message, topic = 'general' }) {
  const row = { name: name.trim().slice(0, 100), contact: contact.trim().slice(0, 150), message: message?.trim().slice(0, 2000) || null, topic };
  if (isDemo) {
    const db = demoLoad();
    db.messages.push({ id: uid(), ...row, created_at: now() });
    demoSave(db);
    return;
  }
  check(await supabase.from('messages').insert(row));
}
