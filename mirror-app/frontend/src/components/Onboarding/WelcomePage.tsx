import { useState } from 'react';
import { useTranslation } from '../../i18n';

interface Props {
  onNext: () => void;
}

export function WelcomePage({ onNext }: Props) {
  const [show, setShow] = useState(0);
  const { t } = useTranslation();

  const handleClick = () => {
    if (show < 2) {
      setShow(show + 1);
    } else {
      onNext();
    }
  };

  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center text-center cursor-pointer select-none"
      onClick={handleClick}
    >
      <div className="space-y-12">
        <p
          className={`font-serif text-2xl md:text-3xl text-[var(--color-text)] leading-relaxed transition-opacity duration-700 ${show >= 0 ? 'opacity-100' : 'opacity-0'}`}
        >
          {t.onboarding.welcome.line1}
        </p>

        {show >= 1 && (
          <p
            className="font-serif text-xl md:text-2xl text-[var(--color-text-secondary)] leading-relaxed animate-fade-in"
          >
            {t.onboarding.welcome.line2}
          </p>
        )}

        {show >= 2 && (
          <p
            className="font-serif text-lg text-[var(--color-text-muted)] leading-relaxed animate-fade-in"
          >
            {t.onboarding.welcome.line3}
          </p>
        )}
      </div>

      <div className="mt-16 text-[var(--color-text-muted)] text-sm animate-pulse">
        {show < 2 ? t.common.tapToContinue : t.common.tapToBegin}
      </div>
    </div>
  );
}