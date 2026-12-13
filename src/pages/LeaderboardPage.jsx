import React from 'react';
import Leaderboard from '../components/Leaderboard';
import { PageShell, SectionHeader } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';

export default function LeaderboardPage({ reloadKey }) {
  const { t } = useLanguage();
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto">
        <SectionHeader badge={t('lb_badge')} title={t('lb_title')} />
        <Leaderboard limit={100} reloadKey={reloadKey} />
      </div>
    </PageShell>
  );
}
