import { useState, useEffect } from 'react';
import { BirthData, PersonalityProfile } from '../../types';
import { calculateBirthChart } from '../../utils/astrology';
import { generateProfile } from '../../utils/profile';
import { CreatureReveal } from './CreatureReveal';
import { useTranslation } from '../../i18n';

interface Props {
  birthData: BirthData;
  onComplete: () => void;
  onBack: () => void;
}

export function RevealPage({ birthData, onComplete, onBack }: Props) {
  const [profile, setProfile] = useState<PersonalityProfile | null>(null);
  const [stage, setStage] = useState<'calculating' | 'reveal' | 'description'>('calculating');
  const { t } = useTranslation();

  useEffect(() => {
    // Simulate calculation time for dramatic effect
    const timer = setTimeout(() => {
      const chart = calculateBirthChart(birthData);
      if (chart) {
        const p = generateProfile(chart);
        setProfile(p);
        setStage('reveal');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [birthData]);

  if (stage === 'calculating') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mb-8" />
        <p className="font-serif text-xl text-[var(--color-text-secondary)] animate-pulse">
          {t.onboarding.reveal.calculating}
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center">
        <p className="text-[var(--color-text-muted)]">{t.onboarding.reveal.error}</p>
        <button onClick={onBack} className="mt-4 text-[var(--color-accent)]">{t.onboarding.reveal.goBack}</button>
      </div>
    );
  }

  return (
    <CreatureReveal
      profile={profile}
      stage={stage}
      onAdvance={() => setStage('description')}
      onComplete={onComplete}
    />
  );
}