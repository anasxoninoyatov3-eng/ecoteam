import React, { useEffect, useState } from 'react';
import { Trophy, Users, User } from 'lucide-react';
import * as api from '../lib/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Avatar, Spinner } from './ui';

const MEDALS = ['🥇', '🥈', '🥉'];

export default function Leaderboard({ limit = 50, reloadKey = 0 }) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [tab, setTab] = useState('users');
  const key = `${tab}:${limit}:${reloadKey}`;
  const [result, setResult] = useState({ key: null, rows: null, error: false });

  useEffect(() => {
    let active = true;
    const load = tab === 'users' ? api.leaderboardUsers(limit) : api.leaderboardTeams(limit);
    load
      .then((data) => active && setResult({ key, rows: data, error: false }))
      .catch((err) => {
        console.error(err);
        if (active) setResult({ key, rows: null, error: true });
      });
    return () => { active = false; };
  }, [key, tab, limit]);

  // Пока грузятся данные для новой вкладки, показываем спиннер, а не старый список
  const fresh = result.key === key;
  const rows = fresh ? result.rows : null;
  const error = fresh && result.error;

  return (
    <div className="card border border-[#ddd2bd] p-4 sm:p-6">
      <div className="flex gap-2 mb-5 bg-paper p-1.5 rounded-full w-fit border border-[#ddd2bd]">
        {[
          { key: 'users', label: t('lb_users'), Icon: User },
          { key: 'teams', label: t('lb_teams'), Icon: Users },
        ].map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-full text-xs font-body font-bold inline-flex items-center gap-1.5 transition-all ${
              tab === key ? 'bg-leaf text-white' : 'text-ink/80 hover:text-ink'
            }`}
          >
            <Icon className="w-3.5 h-3.5" /> {label}
          </button>
        ))}
      </div>

      {error && <p className="text-center text-sm text-clay py-8">{t('error_generic')}</p>}
      {!error && !rows && <Spinner label={t('loading')} />}
      {rows && rows.length === 0 && (
        <div className="text-center py-10 space-y-3">
          <Trophy className="w-10 h-10 mx-auto text-leaf/60" />
          <p className="font-body text-sm text-ink/70 max-w-sm mx-auto">{t('lb_empty')}</p>
        </div>
      )}

      {rows && rows.length > 0 && (
        <ol className="space-y-2">
          {rows.map((row, i) => {
            const isMe = tab === 'users' ? row.id === user?.id : row.id === user?.team_id;
            return (
              <li
                key={row.id}
                className={`flex items-center gap-3 sm:gap-4 p-3 rounded-2xl border ${
                  isMe ? 'bg-leaf-light border-leaf/50' : 'bg-paper border-[#ddd2bd]'
                }`}
              >
                <span className="w-8 text-center font-display font-semibold text-ink/70 shrink-0">
                  {MEDALS[i] || i + 1}
                </span>
                {tab === 'users' ? (
                  <Avatar name={row.name} url={row.avatar_url} size={36} />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-sand flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4 text-tile" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="font-heading font-bold text-ink truncate">
                    {row.name}
                    {isMe && <span className="ml-2 text-[10px] uppercase text-leaf">({t('lb_you')})</span>}
                  </div>
                  <div className="font-body text-xs text-ink/65 truncate">
                    {tab === 'users'
                      ? [row.team_name, `${row.completed} ${t('lb_completed')}`].filter(Boolean).join(' · ')
                      : [t(`kind_${row.kind}`), row.city, `${row.members} ${t('lb_members')}`].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display text-xl font-semibold text-leaf leading-none">{Number(row.points)}</div>
                  <div className="font-body text-[10px] uppercase text-ink/65">{t('lb_points')}</div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
