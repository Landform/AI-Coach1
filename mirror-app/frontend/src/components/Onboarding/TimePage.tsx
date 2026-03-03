import { useState, useEffect } from 'react';
import { parseTime } from '../../utils/parser';
import { useLanguage } from '../../i18n';

interface Props {
  value: string | null | undefined;
  onNext: (time: string | null, isApproximate: boolean) => void;
  onBack: () => void;
}

export function TimePage({ value, onNext, onBack }: Props) {
  const [input, setInput] = useState('');
  const [parsed, setParsed] = useState<{ time: string | null; isApproximate: boolean }>({ time: value || null, isApproximate: false });
  const { t, language } = useLanguage();

  useEffect(() => {
    if (input.length > 1) {
      setParsed(parseTime(input, language));
    } else {
      setParsed({ time: null, isApproximate: false });
    }
  }, [input, language]);

  const handleSubmit = () => {
    if (parsed.time) {
      onNext(parsed.time, parsed.isApproximate);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && parsed.time) {
      handleSubmit();
    }
  };

  const formatTime = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    if (language === 'ja') {
      const period = h < 12 ? '午前' : '午後';
      const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
      return `${period}${hour}時${m.toString().padStart(2, '0')}分`;
    }
    const ampm = h >= 12 ? 'pm' : 'am';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="animate-fade-up">
      <button
        onClick={onBack}
        className="text-[var(--color-text-muted)] text-sm mb-12 hover:text-[var(--color-text-secondary)] transition-colors"
      >
        {t.common.back}
      </button>

      <h1 className="font-serif text-2xl md:text-3xl text-[var(--color-text)] mb-4 leading-relaxed">
        {t.onboarding.time.title}
      </h1>
      <p className="text-[var(--color-text-muted)] mb-12">
        {t.onboarding.time.subtitle}
      </p>

      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.onboarding.time.placeholder}
          className="w-full text-xl md:text-2xl pb-3 border-b-2 border-[var(--color-border)] focus:border-[var(--color-accent)] transition-colors bg-transparent"
          autoFocus
        />
      </div>

      <div className="mt-6 h-16">
        {parsed.time && (
          <p className="text-[var(--color-accent)] animate-fade-in">
            {formatTime(parsed.time)}
            {parsed.isApproximate && <span className="text-[var(--color-text-muted)] ml-2">{t.onboarding.time.approximate}</span>}
          </p>
        )}
      </div>

      <div className="mt-12 space-y-2">
        <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-3">{t.common.examples}</p>
        <div className="flex flex-wrap gap-2">
          {t.onboarding.time.examples.map((example) => (
            <button
              key={example}
              onClick={() => setInput(example)}
              className="px-3 py-1.5 text-sm border border-[var(--color-border)] rounded-full text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {parsed.time && (
        <button
          onClick={handleSubmit}
          className="mt-12 w-full py-4 border border-[var(--color-accent)] text-[var(--color-accent)] rounded-lg hover:bg-[var(--color-accent-dim)] transition-colors animate-fade-in"
        >
          {t.common.continue}
        </button>
      )}
    </div>
  );
}