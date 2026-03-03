import { useState, useEffect } from 'react';
import { searchCities, City } from '../../data/cities';
import { useTranslation } from '../../i18n';

interface Props {
  onNext: (place: string, lat: number, lng: number, tz: number) => void;
  onBack: () => void;
}

export function PlacePage({ onNext, onBack }: Props) {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [selected, setSelected] = useState<City | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (input.length >= 2 && !selected) {
      setResults(searchCities(input));
    } else {
      setResults([]);
    }
  }, [input, selected]);

  const handleSelect = (city: City) => {
    setSelected(city);
    setInput(`${city.name}, ${city.country}`);
    setResults([]);
  };

  const handleSubmit = () => {
    if (selected) {
      onNext(input, selected.lat, selected.lng, selected.tz);
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (selected) {
      setSelected(null);
    }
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
        {t.onboarding.place.title}
      </h1>
      <p className="text-[var(--color-text-muted)] mb-12">
        {t.onboarding.place.subtitle}
      </p>

      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={t.onboarding.place.placeholder}
          className="w-full text-xl md:text-2xl pb-3 border-b-2 border-[var(--color-border)] focus:border-[var(--color-accent)] transition-colors bg-transparent"
          autoFocus
        />

        {/* Dropdown results */}
        {results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-lg overflow-hidden z-10 animate-fade-in">
            {results.map((city) => (
              <button
                key={`${city.name}-${city.country}`}
                onClick={() => handleSelect(city)}
                className="w-full px-4 py-3 text-left hover:bg-[var(--color-bg-hover)] transition-colors flex justify-between items-center"
              >
                <span className="text-[var(--color-text)]">{city.name}</span>
                <span className="text-[var(--color-text-muted)] text-sm">{city.country}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 h-8">
        {selected && (
          <p className="text-[var(--color-accent)] text-sm animate-fade-in">
            {selected.lat.toFixed(2)}°N, {selected.lng.toFixed(2)}°E · UTC{selected.tz >= 0 ? '+' : ''}{selected.tz}
          </p>
        )}
      </div>

      {/* Quick picks */}
      <div className="mt-12 space-y-2">
        <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-3">{t.common.quickPicks}</p>
        <div className="flex flex-wrap gap-2">
          {['Mumbai', 'Delhi', 'New York', 'London', 'Tokyo'].map((city) => (
            <button
              key={city}
              onClick={() => handleInputChange(city)}
              className="px-3 py-1.5 text-sm border border-[var(--color-border)] rounded-full text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {selected && (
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