import React from 'react';
import ChallengesGrid from '../components/ChallengesGrid';
import { PageShell, SectionHeader } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';

export default function ChallengesPage({ submissions, onDo }) {
  const { t } = useLanguage();
  return (
    <PageShell>
      <SectionHeader badge={t('ch_badge')} title={t('ch_title')} align="left" />
      <ChallengesGrid submissions={submissions} onDo={onDo} showFilters />
    </PageShell>
  );
}
