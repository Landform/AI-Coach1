import { useLanguage } from './LanguageContext';

interface Props {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: Props) {
  const { language, setLanguage } = useLanguage();

  const toggle = () => {
    setLanguage(language === 'en' ? 'ja' : 'en');
  };

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors ${className}`}
      aria-label={`Switch to ${language === 'en' ? 'Japanese' : 'English'}`}
    >
      <span className={language === 'en' ? 'font-medium text-[var(--color-text)]' : ''}>
        EN
      </span>
      <span>/</span>
      <span className={language === 'ja' ? 'font-medium text-[var(--color-text)]' : ''}>
        JP
      </span>
    </button>
  );
}
