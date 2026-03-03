import { useState } from 'react';
import { BirthData } from '../../types';
import { WelcomePage } from './WelcomePage';
import { DatePage } from './DatePage';
import { TimePage } from './TimePage';
import { PlacePage } from './PlacePage';
import { RevealPage } from './RevealPage';

interface Props {
  onComplete: (birthData: BirthData) => void;
}

export type OnboardingStep = 'welcome' | 'date' | 'time' | 'place' | 'reveal';

export function OnboardingFlow({ onComplete }: Props) {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [birthData, setBirthData] = useState<Partial<BirthData>>({
    date: null,
    time: null,
    timeIsApproximate: false,
    place: '',
    latitude: 0,
    longitude: 0,
    timezone: 0,
  });

  const updateBirthData = (updates: Partial<BirthData>) => {
    setBirthData(prev => ({ ...prev, ...updates }));
  };

  const handleComplete = () => {
    onComplete(birthData as BirthData);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {step === 'welcome' && (
          <WelcomePage onNext={() => setStep('date')} />
        )}
        {step === 'date' && (
          <DatePage
            value={birthData.date}
            onNext={(date) => {
              updateBirthData({ date });
              setStep('time');
            }}
            onBack={() => setStep('welcome')}
          />
        )}
        {step === 'time' && (
          <TimePage
            value={birthData.time}
            onNext={(time, isApproximate) => {
              updateBirthData({ time, timeIsApproximate: isApproximate });
              setStep('place');
            }}
            onBack={() => setStep('date')}
          />
        )}
        {step === 'place' && (
          <PlacePage
            onNext={(place, lat, lng, tz) => {
              updateBirthData({ place, latitude: lat, longitude: lng, timezone: tz });
              setStep('reveal');
            }}
            onBack={() => setStep('time')}
          />
        )}
        {step === 'reveal' && (
          <RevealPage
            birthData={birthData as BirthData}
            onComplete={handleComplete}
            onBack={() => setStep('place')}
          />
        )}
      </div>
    </div>
  );
}