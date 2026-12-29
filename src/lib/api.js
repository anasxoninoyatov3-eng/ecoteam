// Единый слой данных: всё хранится в Supabase (база, вход через Google, фото).
// Нужны VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в .env (см. SETUP.md).

import { createClient } from '@supabase/supabase-js';
import { compressImage } from './image';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;
export const isConfigured = !!supabase;

const BUCKET = 'proofs';

function check({ data, error }) {
  if (error) throw error;
  return data;
}

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
const now = () => new Date().toISOString();

// ------------------------------------------------------------
// Авторизация и профиль
// ------------------------------------------------------------
async function fetchProfile(userId) {
  return check(await supabase.from('profiles').select('id, name, avatar_url, team_id, is_admin').eq('id', userId).maybeSingle());
}

export async function getUser() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  const authUser = data.session?.user;
  if (!authUser) return null;
  const profile = await fetchProfile(authUser.id);
  return profile ? { ...profile, email: authUser.email } : null;
}

export function onAuthChange(cb) {
  if (!supabase) return () => {};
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

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
}

export async function updateProfile({ name, team_id }) {
  const patch = {};
  if (name !== undefined) patch.name = name.trim().slice(0, 60);
  if (team_id !== undefined) patch.team_id = team_id || null;

  const { data } = await supabase.auth.getUser();
  check(await supabase.from('profiles').update(patch).eq('id', data.user.id));
  return getUser();
}

// ------------------------------------------------------------
// Команды
// ------------------------------------------------------------
export async function listTeams() {
  return check(await supabase.from('teams').select('id, name, kind, city').order('name'));
}

export async function createTeam({ name, kind, city }) {
  const team = { name: name.trim().slice(0, 80), kind, city: city?.trim().slice(0, 60) || null };
  const { data: auth } = await supabase.auth.getUser();
  const res = await supabase.from('teams').insert({ ...team, created_by: auth.user.id }).select().single();
  if (res.error?.code === '23505') throw new Error('team-exists');
  return check(res);
}

// ------------------------------------------------------------
// Отправки челленджей
// ------------------------------------------------------------
export async function submitChallenge({ challengeId, file, comment }) {
  const blob = await compressImage(file, 1280, 0.8);
  const text = comment?.trim().slice(0, 500) || null;

  const { data: auth } = await supabase.auth.getUser();
  const path = `${auth.user.id}/${uid()}.jpg`;
  check(await supabase.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg' }));
  check(await supabase.from('submissions').insert({
    user_id: auth.user.id, challenge_id: challengeId, photo_path: path, comment: text,
  }));
}

export async function mySubmissions() {
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return [];
  return check(await supabase.from('submissions')
    .select('id, challenge_id, photo_path, comment, status, points, created_at, reviewed_at')
    .eq('user_id', auth.user.id)
    .order('created_at', { ascending: false }));
}

// Адрес фото: временная подписанная ссылка Supabase.
export async function photoUrl(path) {
  if (path.startsWith('data:')) return path;
  const data = check(await supabase.storage.from(BUCKET).createSignedUrl(path, 3600));
  return data.signedUrl;
}

// ------------------------------------------------------------
// Модерация
// ------------------------------------------------------------
export async function pendingSubmissions() {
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
  const { data: auth } = await supabase.auth.getUser();
  check(await supabase.from('submissions').update({ ...patch, reviewed_by: auth.user.id }).eq('id', id));
}

// ------------------------------------------------------------
// Рейтинг и статистика
// ------------------------------------------------------------
export async function leaderboardUsers(limit = 50) {
  return check(await supabase.rpc('leaderboard_users', { max_rows: limit }));
}

export async function leaderboardTeams(limit = 50) {
  return check(await supabase.rpc('leaderboard_teams', { max_rows: limit }));
}

export async function platformStats() {
  const rows = check(await supabase.rpc('platform_stats'));
  return rows[0] || { participants: 0, completed: 0, teams: 0 };
}

// ------------------------------------------------------------
// Обратная связь / партнёрство
// ------------------------------------------------------------
export async function sendMessage({ name, contact, message, topic = 'general' }) {
  const row = { name: name.trim().slice(0, 100), contact: contact.trim().slice(0, 150), message: message?.trim().slice(0, 2000) || null, topic };
  check(await supabase.from('messages').insert(row));
}
