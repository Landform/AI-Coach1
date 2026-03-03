import { useState, type FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTranslation, LanguageSwitcher } from '../../i18n';

export function LoginPage() {
  const { login, register, isLoading, error, clearError } = useAuth();
  const { t } = useTranslation();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!email || !password) {
      setLocalError(t.auth.errors.fillAllFields);
      return;
    }

    if (mode === 'register') {
      if (password.length < 8) {
        setLocalError(t.auth.errors.passwordLength);
        return;
      }
      if (password !== confirmPassword) {
        setLocalError(t.auth.errors.passwordMismatch);
        return;
      }
    }

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch {
      // Error is handled by AuthContext
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setLocalError(null);
    clearError();
    setConfirmPassword('');
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Language switcher */}
      <div className="fixed top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--color-text)] mb-3">
            {t.auth.appName}
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm">
            {mode === 'login' ? t.auth.welcomeBack : t.auth.beginJourney}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm text-[var(--color-text-muted)] mb-2">
              {t.auth.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
              placeholder="you@example.com"
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-[var(--color-text-muted)] mb-2">
              {t.auth.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
              placeholder="********"
              disabled={isLoading}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm text-[var(--color-text-muted)] mb-2">
                {t.auth.confirmPassword}
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
                placeholder="********"
                disabled={isLoading}
              />
            </div>
          )}

          {displayError && (
            <div className="text-red-400 text-sm text-center py-2">
              {displayError}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[var(--color-accent)] text-white rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="inline-flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {mode === 'login' ? t.auth.signingIn : t.auth.creatingAccount}
              </span>
            ) : (
              mode === 'login' ? t.auth.signIn : t.auth.createAccount
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={toggleMode}
            className="text-[var(--color-text-secondary)] text-sm hover:text-[var(--color-text)] transition-colors"
            disabled={isLoading}
          >
            {mode === 'login' ? (
              <>{t.auth.noAccount} <span className="text-[var(--color-accent)]">{t.auth.signUp}</span></>
            ) : (
              <>{t.auth.hasAccount} <span className="text-[var(--color-accent)]">{t.auth.signInLink}</span></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
