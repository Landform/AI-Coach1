import { useState, useEffect } from 'react';
import { parseDate } from '../../utils/parser';
import { useLanguage } from '../../i18n';

interface Props {
  value: Date | null | undefined;
  onNext: (date: Date) => void;
  onBack: () => void;
}

export function DatePage({ value, onNext, onBack }: Props) {
  const [input, setInput] = useState('');
  const [parsedDate, setParsedDate] = useState<Date | null>(value || null);
  const [error, setError] = useState(false);
  const { t, language, formatDate } = useLanguage();

  useEffect(() => {
    if (input.length > 3) {
      const date = parseDate(input, language);
      setParsedDate(date);
      setError(input.length > 8 && !date);
    } else {
      setParsedDate(null);
      setError(false);
    }
  }, [input, language]);

  const handleSubmit = () => {
    if (parsedDate) {
      onNext(parsedDate);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && parsedDate) {
      handleSubmit();
    }
  };

  const formatDisplayDate = (date: Date) => {
    return formatDate(date, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="animate-fade-up">
      {/* Back button */}
      <button
        onClick={onBack}
        className="text-[var(--color-text-muted)] text-sm mb-12 hover:text-[var(--color-text-secondary)] transition-colors"
      >
        {t.common.back}
      </button>

      {/* Question */}
      <h1 className="font-serif text-2xl md:text-3xl text-[var(--color-text)] mb-4 leading-relaxed">
        {t.onboarding.date.title}
      </h1>
      <p className="text-[var(--color-text-muted)] mb-12">
        {t.onboarding.date.subtitle}
      </p>

      {/* Input */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.onboarding.date.placeholder}
          className="w-full text-xl md:text-2xl pb-3 border-b-2 border-[var(--color-border)] focus:border-[var(--color-accent)] transition-colors bg-transparent"
          autoFocus
        />
      </div>

      {/* Parsed feedback */}
      <div className="mt-6 h-16">
        {parsedDate && (
          <p className="text-[var(--color-accent)] animate-fade-in">
            {formatDisplayDate(parsedDate)}
          </p>
        )}
        {error && (
          <p className="text-[var(--color-text-muted)] animate-fade-in">
            {t.onboarding.date.errorHint}
          </p>
        )}
      </div>

      {/* Examples */}
      <div className="mt-12 space-y-2">
        <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-3">{t.common.examples}</p>
        <div className="flex flex-wrap gap-2">
          {t.onboarding.date.exampleFormats.map((example) => (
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

      {/* Continue button */}
      {parsedDate && (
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